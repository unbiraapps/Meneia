/**
 * Copia en la nube, opcional. Solo se sube el sobre cifrado en el celular (ver crypt.ts).
 * Ingreso con Google (Android y iPhone) o Apple (iPhone), sin email ni contraseña de cuenta. Supabase guarda el sobre.
 * Sin las variables de entorno la función queda apagada y la app sigue funcionando igual.
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import { deriveKey, newSalt, open, parseEnvelope, randomNonce, seal, sha256Hex, ITERATIONS, type Envelope } from './crypt';
import { exportBackup, getSetting, parseBackup, restoreBackup, setSetting, type Backup } from './db';
import { isNative } from './notify';
import { isIOS } from './platform';

const env = import.meta.env;
/** Proyecto de Supabase de Meneia (cuenta propia, 2026-12-01). La clave "anon" es pública: va dentro de la app y solo ve lo que permiten las reglas (RLS). */
const URL_ = (env.VITE_SUPABASE_URL as string | undefined) || 'https://fqxuanuezsqfmphtgcon.supabase.co';
const ANON = (env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxeHVhbnVlenNxZm1waHRnY29uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMjc0NTIsImV4cCI6MjExMTcwMzQ1Mn0.hd0j-wfni94Yq09cJe7DeEZgFc5u_IovRePtsK1GlRI';
const GOOGLE = (env.VITE_GOOGLE_WEB_CLIENT_ID as string | undefined) || '564661569637-3ihegfafcqspb68gvmgjjpov4mj59ocf.apps.googleusercontent.com';
/** Cliente de Google para iPhone (bundle com.unbiraapps.meneia, creado por Codex el 2026-12-02). Su esquema invertido está en ios/App/App/Info.plist. */
const GOOGLE_IOS = (env.VITE_GOOGLE_IOS_CLIENT_ID as string | undefined) || '564661569637-e64ka8hvvnh5qbf12g0d6i3ke2a61i2g.apps.googleusercontent.com';
const TABLE = 'copias';

/** Estado local. La clave derivada queda solo en este celular (protegido con PIN) para subir sin pedir la contraseña cada vez. */
export interface CloudState { email: string; key: string; salt: string; iter: number; lastUpload: string; lastHash: string }

export const cloudConfigured = () => !!(URL_ && ANON);
export const cloudAvailable = () => cloudConfigured() && isNative();
/** Entrar con Google: en Android con el cliente web; en iPhone además con su cliente propio. */
export const googleAvailable = () => cloudAvailable() && !!GOOGLE && (!isIOS() || !!GOOGLE_IOS);
/** Entrar con Apple (solo iPhone). */
export const appleAvailable = () => cloudAvailable() && isIOS();
/** Bundle ID de la app de iPhone: es el "client_id" de Apple que Supabase tiene que aceptar. */
const APPLE_CLIENT_ID = 'com.unbiraapps.meneia';

let client: SupabaseClient | null = null;
async function sb(): Promise<SupabaseClient> {
  if (!client) {
    const { createClient } = await import('@supabase/supabase-js');
    client = createClient(URL_!, ANON!, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });
  }
  return client;
}

export const getCloud = () => getSetting<CloudState | null>('cloud', null);
const setCloud = (c: CloudState | null) => setSetting('cloud', c);

/** Email de la sesión abierta, o null. */
export async function currentUser(): Promise<string | null> {
  if (!cloudConfigured()) return null;
  const { data } = await (await sb()).auth.getSession();
  return data.session?.user.email ?? (data.session ? '' : null);
}

const googleConfig = () => (isIOS() ? { iOSClientId: GOOGLE_IOS!, iOSServerClientId: GOOGLE! } : { webClientId: GOOGLE! });

export async function signInWithGoogle(): Promise<string> {
  const { SocialLogin } = await import('@capgo/capacitor-social-login');
  await SocialLogin.initialize({ google: googleConfig() });
  const raw = randomNonce();
  const res = await SocialLogin.login({ provider: 'google', options: { nonce: await sha256Hex(raw) } });
  const token = (res.result as { idToken?: string | null }).idToken;
  if (!token) throw new Error('Google no devolvió el ingreso.');
  const { data, error } = await (await sb()).auth.signInWithIdToken({ provider: 'google', token, nonce: raw });
  if (error) throw error;
  return data.user?.email ?? '';
}

/** Iniciar sesión con Apple (iPhone). Apple recibe el nonce cifrado; Supabase, el original, para comprobarlo. */
export async function signInWithApple(): Promise<string> {
  const { SignInWithApple } = await import('@capacitor-community/apple-sign-in');
  const raw = randomNonce();
  const r = await SignInWithApple.authorize({ clientId: APPLE_CLIENT_ID, redirectURI: 'https://meneia.unbiraapps.com/', scopes: 'email', nonce: await sha256Hex(raw) });
  const token = r.response?.identityToken;
  if (!token) throw new Error('Apple no devolvió el ingreso.');
  const { data, error } = await (await sb()).auth.signInWithIdToken({ provider: 'apple', token, nonce: raw });
  if (error) throw error;
  return data.user?.email ?? r.response.email ?? '';
}

/** Trae el sobre guardado, o null si todavía no hay copia. */
export async function fetchEnvelope(): Promise<Envelope | null> {
  const { data, error } = await (await sb()).from(TABLE).select('data').maybeSingle();
  if (error) throw error;
  return data ? parseEnvelope(data.data as string) : null;
}

async function uploadWith(c: CloudState, force = false): Promise<CloudState> {
  const text = JSON.stringify(await exportBackup());
  const hash = await sha256Hex(text);
  if (!force && hash === c.lastHash) return c;
  const envl = await seal(text, c.key, c.salt, c.iter);
  const s = await sb();
  const { data: u } = await s.auth.getUser();
  if (!u.user) throw new Error('Tenés que volver a entrar con Google.');
  const { error } = await s.from(TABLE).upsert({ user_id: u.user.id, data: JSON.stringify(envl), updated_at: new Date().toISOString() });
  if (error) throw error;
  const next = { ...c, lastUpload: new Date().toISOString(), lastHash: hash };
  await setCloud(next);
  return next;
}

/** Primera vez: elige la contraseña de copia y sube la primera copia. */
export async function activate(password: string, email: string): Promise<CloudState> {
  const salt = newSalt();
  const key = await deriveKey(password, salt);
  return uploadWith({ email, key, salt, iter: ITERATIONS, lastUpload: '', lastHash: '' }, true);
}

/** Celular nuevo o reinstalado: abre la copia existente con la contraseña. Devuelve la copia lista para restaurar, o null si la contraseña no corresponde. */
export async function unlockExisting(envl: Envelope, password: string, email: string): Promise<Backup | null> {
  const key = await deriveKey(password, envl.salt, envl.iter);
  const text = await open(envl, key);
  if (text == null) return null;
  const r = parseBackup(text);
  if (!r.ok) throw new Error(r.error);
  await setCloud({ email, key, salt: envl.salt, iter: envl.iter, lastUpload: '', lastHash: '' });
  return r.data;
}

/** Restaurar desde la nube con la clave ya guardada en el celular. */
export async function restoreFromCloud(): Promise<boolean> {
  const c = await getCloud();
  const envl = await fetchEnvelope();
  if (!c || !envl) return false;
  const text = await open(envl, c.key);
  if (text == null) return false;
  const r = parseBackup(text);
  if (!r.ok) return false;
  await restoreBackup(r.data);
  return true;
}

export async function uploadNow(): Promise<CloudState | null> {
  const c = await getCloud();
  return c ? uploadWith(c, true) : null;
}

let busy = false;
/** Sube en silencio si algo cambió desde la última copia. Se llama al salir de la app. */
export async function syncIfChanged(): Promise<void> {
  if (busy || !cloudAvailable()) return;
  busy = true;
  try { const c = await getCloud(); if (c) await uploadWith(c); } catch { /* sin conexión: se reintenta la próxima vez */ } finally { busy = false; }
}

/** Cierra la sesión en este celular. La copia queda guardada en la nube. */
export async function signOut(): Promise<void> {
  await setCloud(null);
  try { await (await sb()).auth.signOut(); } catch { /* nada */ }
  if (googleAvailable()) try { const { SocialLogin } = await import('@capgo/capacitor-social-login'); await SocialLogin.initialize({ google: googleConfig() }); await SocialLogin.logout({ provider: 'google' }); } catch { /* entró con Apple o ya había salido */ }
}

/** Borra la copia y la cuenta del servidor. Los datos de este celular no se tocan. */
export async function deleteAccount(): Promise<void> {
  const { error } = await (await sb()).rpc('borrar_mi_cuenta');
  if (error) throw error;
  await signOut();
}

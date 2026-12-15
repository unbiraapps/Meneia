# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# If your project uses WebView with JS, uncomment the following
# and specify the fully qualified class name to the JavaScript interface
# class:
#-keepclassmembers class fqcn.of.javascript.interface.for.webview {
#   public *;
#}

# Uncomment this to preserve the line number information for
# debugging stack traces.
#-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
#-renamesourcefileattribute SourceFile

# --- Meneia: R8 en release (aviso de Play "optimización DEX", dic. 2026) ---
# Capacitor y los plugins se llaman por reflexión desde la WebView: se conservan enteros.
-keep class com.getcapacitor.** { *; }
-keep class com.capacitorjs.plugins.** { *; }
-keep class ee.forgr.** { *; }
-keep class app.meneia.** { *; }
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
# social-login comprueba por nombre (Class.forName) que estén las librerías de Google.
-keep class com.google.android.gms.common.api.ApiException { *; }
-keep class com.google.android.gms.auth.api.identity.** { *; }
-keep class com.google.android.libraries.identity.googleid.** { *; }
-keep class androidx.credentials.** { *; }
-keep class androidx.browser.customtabs.** { *; }
# Notificaciones locales: clases que el sistema instancia por nombre (receptores, workers).
-keep class * extends android.content.BroadcastReceiver
-keep class * extends androidx.work.ListenableWorker { <init>(...); }
# Facebook no se usa: que R8 no falle si faltan sus clases.
-dontwarn com.facebook.**
# Para leer errores de producción con el mapping de Play.
-keepattributes SourceFile,LineNumberTable,*Annotation*,Signature,InnerClasses,EnclosingMethod
-renamesourcefileattribute SourceFile

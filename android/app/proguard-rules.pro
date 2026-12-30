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
-keepattributes SourceFile,LineNumberTable

# If you keep the line number information, uncomment this to
# hide the original source file name.
-renamesourcefileattribute SourceFile

# @capacitor-firebase/authentication ships a Facebook sign-in handler; its SDK is not
# linked and the handler never runs, so R8 may ignore the missing classes.
-dontwarn com.facebook.**

# Capacitor's keep rules (plugins, @PluginMethod, Cordova) ship with
# capacitor-android as consumer rules, so nothing extra is needed for them.

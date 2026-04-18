# Keep JS bridge methods — required for WebView @JavascriptInterface
-keepclassmembers class com.jiomart.mitrasmart.MitraSmartWidget$JsBridge {
    public *;
}
-keepattributes JavascriptInterface
-keep public class com.jiomart.mitrasmart.MitraSmartSDK { public *; }
-keep public class com.jiomart.mitrasmart.MitraSmartWidget { public *; }
-keep public class com.jiomart.mitrasmart.MitraSmartConfig { *; }
-keep public class com.jiomart.mitrasmart.MitraSmartUser { *; }
-keep public enum com.jiomart.mitrasmart.MitraSmartScreen { *; }

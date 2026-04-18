package com.jiomart.mitrasmart

import android.content.Context

object MitraSmartSDK {

    private var appContext: Context? = null
    var debugMode: Boolean = false
        private set

    /**
     * Initialise the SDK. Call this once from `Application.onCreate()`.
     *
     * @param context  Application context.
     * @param debug    Enable WebView remote debugging via Chrome DevTools and verbose logging.
     */
    fun init(context: Context, debug: Boolean = false) {
        appContext = context.applicationContext
        debugMode = debug
    }

    val isInitialized: Boolean get() = appContext != null

    internal fun requireContext(): Context =
        appContext ?: error("Call MitraSmartSDK.init(context) before using the SDK")
}

package com.jiomart.mitrasmart

import android.annotation.SuppressLint
import android.content.Context
import android.util.AttributeSet
import android.webkit.*
import android.widget.FrameLayout
import androidx.webkit.WebViewAssetLoader
import androidx.webkit.WebViewAssetLoader.AssetsPathHandler
import com.google.gson.Gson

/**
 * Drop-in WebView widget that renders the full Mitra Smart experience.
 *
 * Usage:
 * ```xml
 * <com.jiomart.mitrasmart.MitraSmartWidget
 *     android:id="@+id/mitraWidget"
 *     android:layout_width="match_parent"
 *     android:layout_height="wrap_content" />
 * ```
 * ```kotlin
 * mitraWidget.load(MitraSmartConfig(userId = "U1", onCtaClick = { ... }))
 * ```
 */
class MitraSmartWidget @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : FrameLayout(context, attrs, defStyleAttr) {

    private val webView: WebView
    private val gson = Gson()
    private var config: MitraSmartConfig? = null

    // Serves assets via https://appassets.androidplatform.net — avoids
    // cross-origin restrictions that break file:// asset loading on API 30+.
    private val assetLoader: WebViewAssetLoader = WebViewAssetLoader.Builder()
        .setDomain(ASSET_HOST)
        .addPathHandler("/assets/", AssetsPathHandler(context))
        .build()

    companion object {
        private const val ASSET_HOST = "appassets.androidplatform.net"
        private const val BASE_URL = "https://$ASSET_HOST/assets/mitrasmart/"
    }

    init {
        webView = WebView(context).apply {
            layoutParams = LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT)
            configure()
        }
        addView(webView)
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun WebView.configure() {
        settings.apply {
            javaScriptEnabled = true
            domStorageEnabled = true
            loadWithOverviewMode = true
            useWideViewPort = true
            setSupportZoom(false)
            builtInZoomControls = false
            displayZoomControls = false
        }

        addJavascriptInterface(JsBridge(), "AndroidBridge")

        webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ): WebResourceResponse? = assetLoader.shouldInterceptRequest(request.url)

            override fun onPageFinished(view: WebView, url: String) {
                injectLiveUserIfNeeded()
            }

            @Deprecated("Kept for API < 23 compatibility")
            override fun shouldOverrideUrlLoading(view: WebView, url: String): Boolean =
                handleNavigation(url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean =
                handleNavigation(request.url.toString())
        }

        if (MitraSmartSDK.debugMode) {
            WebView.setWebContentsDebuggingEnabled(true)
        }
    }

    // ── Public API ────────────────────────────────────────────────────────────

    /**
     * Load a screen with the given configuration. Call once after the view is attached.
     */
    fun load(config: MitraSmartConfig) {
        this.config = config
        webView.loadUrl(urlFor(config.initialScreen, config.effectiveUserId))
    }

    /**
     * Switch to a different Mitra Smart screen without changing the active user.
     */
    fun switchScreen(screen: MitraSmartScreen) {
        val cfg = config ?: return
        webView.loadUrl(urlFor(screen, cfg.effectiveUserId))
    }

    /**
     * Switch to a different built-in user (U1–U7) on the current screen.
     */
    fun switchUser(userId: String) {
        val cfg = config ?: return
        config = cfg.copy(userId = userId, user = null)
        webView.loadUrl(urlFor(cfg.initialScreen, userId))
    }

    /**
     * Release WebView resources. Call from `Activity.onDestroy()`.
     */
    fun destroy() {
        webView.removeJavascriptInterface("AndroidBridge")
        webView.destroy()
    }

    // ── Internal helpers ──────────────────────────────────────────────────────

    private fun urlFor(screen: MitraSmartScreen, userId: String) =
        "$BASE_URL${screen.assetPath}?user=$userId"

    /**
     * If a live [MitraSmartUser] was provided, inject it into the in-page DB
     * and trigger a re-render. This runs after every page load.
     */
    private fun injectLiveUserIfNeeded() {
        val user = config?.user ?: return
        val json = gson.toJson(user)
        webView.evaluateJavascript("""
            (function() {
                if (!window.MITRA_DB) return;
                var data = $json;
                var idx = window.MITRA_DB.users.findIndex(function(u) { return u.id === data.id; });
                if (idx >= 0) {
                    window.MITRA_DB.users[idx] = Object.assign({}, window.MITRA_DB.users[idx], data);
                } else {
                    window.MITRA_DB.users.push(data);
                }
                if (typeof currentUser !== 'undefined') currentUser = data.id;
                if (typeof render === 'function') render();
            })();
        """.trimIndent(), null)
    }

    private fun handleNavigation(url: String): Boolean {
        val cfg = config ?: return false
        // Intercept same-host asset navigations triggered by in-page CTAs
        if (url.startsWith("https://$ASSET_HOST")) {
            val screenFile = url.substringAfterLast("/").substringBefore("?")
            val screen = MitraSmartScreen.values().find { it.assetPath == screenFile }
            if (screen != null) {
                val userId = url.substringAfter("user=").substringBefore("&").ifEmpty { cfg.effectiveUserId }
                val handled = cfg.onNavigate?.invoke(screen, userId) ?: false
                if (!handled) {
                    // Default: navigate internally
                    webView.loadUrl(url)
                }
                return true
            }
        }
        return false
    }

    // ── JavaScript → Kotlin bridge ────────────────────────────────────────────

    private inner class JsBridge {

        /** Called when the user taps the primary CTA button inside the widget. */
        @JavascriptInterface
        fun onCtaClick(userId: String) {
            post { config?.onCtaClick?.invoke(userId) }
        }

        /**
         * Called when the widget wants to navigate to another screen.
         * The host app can intercept via [MitraSmartConfig.onNavigate].
         */
        @JavascriptInterface
        fun navigate(screenName: String, userId: String) {
            post {
                val screen = MitraSmartScreen.fromName(screenName) ?: return@post
                val cfg = config ?: return@post
                val handled = cfg.onNavigate?.invoke(screen, userId) ?: false
                if (!handled) switchScreen(screen)
            }
        }

        /** Called whenever the rendered Mitra Score value changes. */
        @JavascriptInterface
        fun onScoreChange(score: Int) {
            post { config?.onScoreChange?.invoke(score) }
        }
    }
}

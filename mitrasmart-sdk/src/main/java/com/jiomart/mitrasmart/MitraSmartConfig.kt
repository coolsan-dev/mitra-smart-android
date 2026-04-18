package com.jiomart.mitrasmart

/**
 * Configuration for a [MitraSmartWidget] instance.
 *
 * Supply either [userId] (uses built-in U1–U7 data) or a full [user] object
 * (overrides the built-in entry with live data from JioMart backend).
 */
data class MitraSmartConfig(
    val initialScreen: MitraSmartScreen = MitraSmartScreen.WIDGET,

    /** Built-in user ID from internal database (U1–U7). */
    val userId: String? = null,

    /** Live user data from JioMart backend — overrides the internal DB entry. */
    val user: MitraSmartUser? = null,

    /** Called on the main thread when the primary CTA is tapped. */
    val onCtaClick: ((userId: String) -> Unit)? = null,

    /**
     * Called when in-widget navigation is triggered (e.g. CTA → Setup screen).
     * Return true to let the SDK handle the navigation internally, false to
     * take over in the host app.
     */
    val onNavigate: ((screen: MitraSmartScreen, userId: String) -> Boolean)? = null,

    /** Called when the Mitra Score value is updated on a given screen. */
    val onScoreChange: ((score: Int) -> Unit)? = null
) {
    init {
        require(userId != null || user != null) {
            "MitraSmartConfig: provide either userId or a MitraSmartUser object"
        }
    }

    internal val effectiveUserId: String get() = user?.id ?: userId!!
}

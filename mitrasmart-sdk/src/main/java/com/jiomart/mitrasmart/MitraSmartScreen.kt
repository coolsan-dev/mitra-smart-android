package com.jiomart.mitrasmart

enum class MitraSmartScreen(val assetPath: String, val displayName: String) {
    WIDGET("widget.html", "Widget"),
    ORDER("screen_order.html", "Order Confirmation"),
    SETUP("screen_setup.html", "Setup"),
    NUDGE_D3("screen_d3.html", "D+3 Nudge"),
    NUDGE_D7("screen_d7.html", "D+7 Nudge");

    companion object {
        fun fromName(name: String): MitraSmartScreen? =
            values().find { it.name.equals(name, ignoreCase = true) }
    }
}

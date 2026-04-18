package com.jiomart.mitrasmart

import com.google.gson.annotations.SerializedName

/**
 * Represents a JioMart user for personalised Mitra Smart experience.
 *
 * To use a built-in synthetic user (U1–U7), pass only [id] and the SDK
 * resolves the rest from its internal db.js database.
 *
 * To inject a live user from JioMart backend, populate all fields and pass
 * this object to [MitraSmartConfig]; the SDK will override the local DB entry.
 */
data class MitraSmartUser(
    @SerializedName("id")           val id: String,
    @SerializedName("name")         val name: String,
    @SerializedName("basketType")   val basketType: String,     // "Staples" | "Occasion" | "Exploratory" | "Utility"
    @SerializedName("mitraScore")   val mitraScore: Int,
    @SerializedName("daysSinceOrder") val daysSinceOrder: Int,
    @SerializedName("basketItems")  val basketItems: List<String>,
    @SerializedName("orderNo")      val orderNo: String = "",
    @SerializedName("payment")      val payment: String = "UPI",
    @SerializedName("promoUsed")    val promoUsed: Boolean = false,
    @SerializedName("orderDay")     val orderDay: String = "Sunday",
    @SerializedName("orderTime")    val orderTime: String = "8:15 PM",
    @SerializedName("addressType")  val addressType: String = "Home",
    @SerializedName("address")      val address: String = "",
    @SerializedName("orderAmount")  val orderAmount: Int = 0
)

package com.jiomart.sample

import android.app.Application
import com.jiomart.mitrasmart.MitraSmartSDK

class SampleApp : Application() {
    override fun onCreate() {
        super.onCreate()
        MitraSmartSDK.init(this, debug = BuildConfig.DEBUG)
    }
}

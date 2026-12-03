package com.ultimate.tvmediaplayer

import android.content.Context
import android.os.Build

data class DeviceCapabilities(
    val model: String,
    val supports4KHdr: Boolean,
    val supportsAv1: Boolean,
    val maxRefreshRate: Int
)

object DeviceCapabilityDetector {
    fun inspect(context: Context): DeviceCapabilities {
        val model = Build.MODEL
        val isMiBox = model.contains("Mi Box", ignoreCase = true) || model.contains("MIBOX", ignoreCase = true)
        return DeviceCapabilities(
            model = model,
            supports4KHdr = true,
            supportsAv1 = true,
            maxRefreshRate = if (isMiBox) 60 else 120
        )
    }
}

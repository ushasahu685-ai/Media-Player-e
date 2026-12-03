package com.ultimate.tvmediaplayer

object MotionInterpolationEngine {
    enum class TargetFps(val fps: Int) {
        ORIGINAL(0),
        FPS_30(30),
        FPS_40(40),
        FPS_50(50),
        FPS_60(60),
        FPS_90(90),
        FPS_120(120),
        AUTO(120)
    }

    fun calculateInterpolatedFrames(currentFps: Int, displayRefreshRate: Int, target: TargetFps): Int {
        if (target == TargetFps.ORIGINAL) return currentFps
        if (target == TargetFps.AUTO) return minOf(displayRefreshRate, 120)
        return minOf(target.fps, displayRefreshRate)
    }
}

package com.ultimate.tvmediaplayer

object MotionInterpolationEngine {
    enum class Mode { OFF, LOW, MEDIUM, HIGH, AUTO }

    fun calculateInterpolatedFrames(currentFps: Int, targetRefreshRate: Int, mode: Mode): Int {
        if (mode == Mode.OFF) return currentFps
        return when (mode) {
            Mode.LOW -> if (currentFps == 24) 48 else currentFps
            Mode.MEDIUM -> 60
            Mode.HIGH -> if (targetRefreshRate >= 120) 120 else 60
            Mode.AUTO -> if (targetRefreshRate >= 120) 120 else 60
            else -> currentFps
        }
    }
}

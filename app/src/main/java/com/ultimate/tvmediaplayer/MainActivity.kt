package com.ultimate.tvmediaplayer

import android.content.Intent
import android.os.Bundle
import android.view.KeyEvent
import android.widget.Toast
import androidx.fragment.app.FragmentActivity
import com.ultimate.tvmediaplayer.databinding.ActivityMainBinding

class MainActivity : FragmentActivity() {
    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        val capabilities = DeviceCapabilityDetector.inspect(this)
        Toast.makeText(this, "Mi Box: \${capabilities.model} (4K HDR: \${capabilities.supports4KHdr})", Toast.LENGTH_LONG).show()

        binding.btnPlaySample.setOnClickListener {
            val intent = Intent(this, VideoPlayerActivity::class.java).apply {
                putExtra("VIDEO_URL", "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4")
                putExtra("TITLE", "Big Buck Bunny 4K HDR")
            }
            startActivity(intent)
        }
    }
}

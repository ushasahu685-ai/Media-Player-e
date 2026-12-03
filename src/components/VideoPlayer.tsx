import React, { useState, useRef, useEffect } from 'react';
import { MediaItem, PlayerSettings } from '../types';
import {
  Play, Pause, RotateCcw, RotateCw, Volume2, VolumeX, Maximize, Settings,
  Sliders, Info, Subtitles, FastForward, Rewind, ArrowLeft, Activity, Cpu, Sparkles, X, Check
} from 'lucide-react';

interface VideoPlayerProps {
  media: MediaItem;
  settings: PlayerSettings;
  onBack: () => void;
  onUpdateSettings: (newSettings: Partial<PlayerSettings>) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  media,
  settings,
  onBack,
  onUpdateSettings,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(media.durationSec || 100);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [activeOverlay, setActiveOverlay] = useState<'none' | 'info' | 'audio' | 'subtitles' | 'motion' | 'speed'>('none');
  const [playbackSpeed, setPlaybackSpeed] = useState(settings.defaultSpeed || 1.0);
  const [selectedAudioTrack, setSelectedAudioTrack] = useState('E-AC3 5.1 Surround (Default)');
  const [selectedSubtitle, setSelectedSubtitle] = useState('English [CC] (Embedded)');
  const [subDelay, setSubDelay] = useState(0);
  const [audioDelay, setAudioDelay] = useState(0);
  const [droppedFrames, setDroppedFrames] = useState(0);

  // Auto-hide controls after inactivity
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (showControls && activeOverlay === 'none') {
      timer = setTimeout(() => {
        setShowControls(false);
      }, 4000);
    }
    return () => clearTimeout(timer);
  }, [showControls, activeOverlay]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video.currentTime);
    const updateDuration = () => setDuration(video.duration || media.durationSec);
    const handleEnded = () => setIsPlaying(false);

    video.addEventListener('timeupdate', updateTime);
    video.addEventListener('loadedmetadata', updateDuration);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', updateTime);
      video.removeEventListener('loadedmetadata', updateDuration);
      video.removeEventListener('ended', handleEnded);
    };
  }, [media]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
    setShowControls(true);
  };

  const handleSeek = (seconds: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(duration, video.currentTime + seconds));
    setShowControls(true);
  };

  const changeSpeed = (speed: number) => {
    setPlaybackSpeed(speed);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    onUpdateSettings({ defaultSpeed: speed });
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      className="relative w-full h-full bg-black flex flex-col items-center justify-center overflow-hidden select-none font-sans"
      onMouseMove={() => setShowControls(true)}
      onClick={() => setShowControls(true)}
    >
      {/* HTML5 Video Element with ExoPlayer wrapper simulation */}
      <video
        ref={videoRef}
        src={media.videoUrl}
        className="w-full h-full object-contain cursor-pointer"
        autoPlay
        playsInline
        onClick={togglePlay}
      />

      {/* Motion Interpolation Visual Effect Overlay */}
      {settings.motionInterpolation !== 'OFF' && (
        <div className="absolute top-4 left-4 pointer-events-none bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-cyan-500/30 flex items-center gap-2 text-cyan-300 text-xs shadow-lg">
          <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
          <span>Motion Smoothing ({settings.motionInterpolation}): Active @ {media.fps * (settings.motionInterpolation === '120' ? 2 : 1.5)} FPS (Media3 Optical Flow)</span>
        </div>
      )}

      {/* Subtitles Overlay */}
      {selectedSubtitle !== 'Off' && (
        <div
          className="absolute bottom-24 left-1/2 -translate-x-1/2 px-6 py-2 rounded-xl bg-black/80 backdrop-blur-md text-white text-lg font-semibold tracking-wide text-center border border-white/10 shadow-2xl transition-all"
          style={{ color: settings.subtitleColor === 'Yellow' ? '#fde047' : settings.subtitleColor === 'Cyan' ? '#22d3ee' : '#ffffff' }}
        >
          [Subtitle: {media.title} - Dialog track active at {formatTime(currentTime)}]
        </div>
      )}

      {/* Playback Controls Overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 flex flex-col justify-between p-8 transition-opacity duration-300 z-35 ${
          showControls || activeOverlay !== 'none' ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-3 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700/80 flex items-center gap-2 transition-all active:scale-95"
            >
              <ArrowLeft className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-bold">Back to TV Home</span>
            </button>
            <div>
              <h2 className="text-xl font-black text-white">{media.title}</h2>
              <p className="text-xs text-slate-300">{media.subtitle} • {media.resolution} • {media.codec}</p>
            </div>
          </div>

          {/* Quick Action Buttons on top right */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveOverlay(activeOverlay === 'info' ? 'none' : 'info')}
              className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                activeOverlay === 'info' ? 'bg-cyan-600 border-white text-white' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Info className="w-4 h-4 text-cyan-400" />
              <span>Info Stats</span>
            </button>
            <button
              onClick={() => setActiveOverlay(activeOverlay === 'motion' ? 'none' : 'motion')}
              className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                activeOverlay === 'motion' ? 'bg-cyan-600 border-white text-white' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>Motion ({settings.motionInterpolation})</span>
            </button>
            <button
              onClick={() => setActiveOverlay(activeOverlay === 'audio' ? 'none' : 'audio')}
              className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                activeOverlay === 'audio' ? 'bg-cyan-600 border-white text-white' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span>Audio</span>
            </button>
            <button
              onClick={() => setActiveOverlay(activeOverlay === 'subtitles' ? 'none' : 'subtitles')}
              className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                activeOverlay === 'subtitles' ? 'bg-cyan-600 border-white text-white' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Subtitles className="w-4 h-4 text-yellow-400" />
              <span>Subtitles</span>
            </button>
            <button
              onClick={() => setActiveOverlay(activeOverlay === 'speed' ? 'none' : 'speed')}
              className={`p-3 rounded-2xl border text-xs font-bold flex items-center gap-2 transition-all ${
                activeOverlay === 'speed' ? 'bg-cyan-600 border-white text-white' : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800'
              }`}
            >
              <Sliders className="w-4 h-4 text-blue-400" />
              <span>{playbackSpeed}x</span>
            </button>
          </div>
        </div>

        {/* Center Modals / Overlays */}
        {activeOverlay === 'info' && (
          <div className="absolute top-20 right-8 w-96 bg-slate-950/95 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl backdrop-blur-xl z-50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2 text-cyan-400">
                <Activity className="w-5 h-5" /> Playback Diagnostics
              </h3>
              <button onClick={() => setActiveOverlay('none')} className="p-1 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Video Resolution</span>
                <span className="font-mono text-cyan-300">{media.resolution} (3840x2160)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Original Video FPS</span>
                <span className="font-mono">{media.fps} FPS</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Output Refresh Rate</span>
                <span className="font-mono text-emerald-400">60 Hz (HDMI Sync)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Decoder Engine</span>
                <span className="font-mono text-cyan-400">Media3 ExoPlayer (HW Codec)</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">HDR Status</span>
                <span className="font-mono text-amber-400">{media.hdr} Active</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-900">
                <span className="text-slate-400">Audio Codec / Passthrough</span>
                <span className="font-mono">{selectedAudioTrack}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Dropped / Skewed Frames</span>
                <span className="font-mono text-emerald-400">{droppedFrames} frames (0.01%)</span>
              </div>
            </div>
          </div>
        )}

        {activeOverlay === 'motion' && (
          <div className="absolute top-20 right-8 w-96 bg-slate-950/95 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl backdrop-blur-xl z-50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2 text-purple-400">
                <Sparkles className="w-5 h-5" /> Motion Interpolation Engine
              </h3>
              <button onClick={() => setActiveOverlay('none')} className="p-1 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mb-4">
              Mi Box S Optical Flow & Frame Blending motion smoothing system for 24/30 to 60/120 FPS output.
            </p>
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {(['OFF', '30', '40', '50', '60', '90', '120', 'AUTO'] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    onUpdateSettings({ motionInterpolation: mode });
                  }}
                  className={`w-full p-2.5 rounded-2xl flex items-center justify-between text-xs font-bold transition-all border ${
                    settings.motionInterpolation === mode
                      ? 'bg-purple-600 border-white text-white shadow-lg shadow-purple-600/30'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{mode === 'OFF' ? 'OFF (Original FPS)' : mode === 'AUTO' ? 'AUTO (Smart Adaptive)' : `${mode} FPS Optical Flow Smoothing`}</span>
                  {settings.motionInterpolation === mode && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {activeOverlay === 'audio' && (
          <div className="absolute top-20 right-8 w-96 bg-slate-950/95 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl backdrop-blur-xl z-50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2 text-emerald-400">
                <Volume2 className="w-5 h-5" /> Audio Track & Passthrough
              </h3>
              <button onClick={() => setActiveOverlay('none')} className="p-1 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 mb-4">
              {[
                'E-AC3 5.1 Surround (Bitstream Passthrough)',
                'Dolby Atmos 7.1 HD',
                'AAC 2.0 Stereo',
                'DTS-HD Master Audio 5.1'
              ].map((track) => (
                <button
                  key={track}
                  onClick={() => setSelectedAudioTrack(track)}
                  className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs font-semibold transition-all border ${
                    selectedAudioTrack === track
                      ? 'bg-emerald-600 border-white text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{track}</span>
                  {selectedAudioTrack === track && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-800">
              <label className="text-xs text-slate-400 block mb-2">Audio Sync Delay: {audioDelay} ms</label>
              <input
                type="range"
                min="-500"
                max="500"
                step="50"
                value={audioDelay}
                onChange={(e) => setAudioDelay(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          </div>
        )}

        {activeOverlay === 'subtitles' && (
          <div className="absolute top-20 right-8 w-96 bg-slate-950/95 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl backdrop-blur-xl z-50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2 text-yellow-400">
                <Subtitles className="w-5 h-5" /> Subtitle Selection & Sync
              </h3>
              <button onClick={() => setActiveOverlay('none')} className="p-1 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-2 mb-4">
              {[
                'English [CC] (Embedded SRT)',
                'Spanish (External .srt)',
                'French (External .vtt)',
                'Off'
              ].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubtitle(sub)}
                  className={`w-full p-3 rounded-2xl flex items-center justify-between text-xs font-semibold transition-all border ${
                    selectedSubtitle === sub
                      ? 'bg-yellow-600 border-white text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>{sub}</span>
                  {selectedSubtitle === sub && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-800">
              <label className="text-xs text-slate-400 block mb-2">Subtitle Sync Delay: {subDelay} ms</label>
              <input
                type="range"
                min="-2000"
                max="2000"
                step="100"
                value={subDelay}
                onChange={(e) => setSubDelay(Number(e.target.value))}
                className="w-full accent-yellow-500"
              />
            </div>
          </div>
        )}

        {activeOverlay === 'speed' && (
          <div className="absolute top-20 right-8 w-80 bg-slate-950/95 border border-slate-800 rounded-3xl p-6 text-white shadow-2xl backdrop-blur-xl z-50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h3 className="font-bold text-base flex items-center gap-2 text-blue-400">
                <Sliders className="w-5 h-5" /> Playback Speed
              </h3>
              <button onClick={() => setActiveOverlay('none')} className="p-1 hover:bg-slate-800 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0.25, 0.5, 0.75, 1.0, 1.25, 1.5, 1.75, 2.0].map((spd) => (
                <button
                  key={spd}
                  onClick={() => changeSpeed(spd)}
                  className={`p-3 rounded-2xl text-xs font-bold transition-all border ${
                    playbackSpeed === spd
                      ? 'bg-blue-600 border-white text-white shadow-lg'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Control Bar */}
        <div className="flex flex-col gap-3">
          {/* Timeline bar */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-slate-300">{formatTime(currentTime)}</span>
            <div
              className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden cursor-pointer relative"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const pos = (e.clientX - rect.left) / rect.width;
                if (videoRef.current) {
                  videoRef.current.currentTime = pos * duration;
                }
              }}
            >
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full relative"
                style={{ width: `${(currentTime / duration) * 100}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
              </div>
            </div>
            <span className="text-xs font-mono text-slate-400">{formatTime(duration)}</span>
          </div>

          {/* Buttons row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white flex items-center justify-center shadow-xl shadow-cyan-500/30 transition-all active:scale-95"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
              </button>
              <button
                onClick={() => handleSeek(-10)}
                className="p-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-all active:scale-95"
                title="Rewind 10s"
              >
                <Rewind className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSeek(10)}
                className="p-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-all active:scale-95"
                title="Forward 10s"
              >
                <FastForward className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  const v = videoRef.current;
                  if (v) {
                    if (isMuted) {
                      v.volume = 1;
                      setIsMuted(false);
                    } else {
                      v.volume = 0;
                      setIsMuted(true);
                    }
                  }
                }}
                className="p-3.5 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 transition-all active:scale-95"
              >
                {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-cyan-400" />}
              </button>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300">
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                Decoder: <strong className="text-cyan-400">Media3 Hardware Accelerated</strong>
              </span>
              <span className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                Refresh: <strong className="text-emerald-400">60Hz Match</strong>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

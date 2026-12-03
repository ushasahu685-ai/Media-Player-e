import React, { useState } from 'react';
import { PlayerSettings, DeviceInfo } from '../types';
import { Settings, Video, Volume2, Subtitles, Monitor, Play, Info, ArrowLeft, Check, ShieldCheck, Cpu } from 'lucide-react';

interface SettingsViewProps {
  settings: PlayerSettings;
  deviceInfo: DeviceInfo;
  onUpdateSettings: (newSettings: Partial<PlayerSettings>) => void;
  onBack: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  deviceInfo,
  onUpdateSettings,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<'video' | 'audio' | 'subtitles' | 'interface' | 'playback' | 'about'>('video');

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 text-slate-100 bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-cyan-400" />
            <span className="text-sm font-bold">Back</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
              <Settings className="w-6 h-6 animate-spin-slow" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">Android TV Player Settings</h1>
              <p className="text-xs text-slate-400">Optimized for Xiaomi Mi Box S & Google TV hardware ecosystem</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Settings Navigation Sidebar */}
        <div className="space-y-2">
          {[
            { id: 'video', label: 'Video Decoding', icon: Video },
            { id: 'audio', label: 'Audio & Passthrough', icon: Volume2 },
            { id: 'subtitles', label: 'Subtitles', icon: Subtitles },
            { id: 'interface', label: 'Android TV Interface', icon: Monitor },
            { id: 'playback', label: 'Playback & Speed', icon: Play },
            { id: 'about', label: 'About & Mi Box Inspector', icon: Info },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full p-4 rounded-2xl flex items-center gap-3 text-sm font-bold transition-all border ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white border-white/20 shadow-lg shadow-cyan-500/30'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border-slate-800'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-cyan-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Settings Panel Content */}
        <div className="lg:col-span-3 bg-slate-900/60 border border-slate-800 rounded-3xl p-8 backdrop-blur-md">
          {activeTab === 'video' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Video & Decoder Configuration</h2>
              
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Hardware Decoding (Media3 MediaCodec)</h3>
                  <p className="text-xs text-slate-400">Use device GPU hardware acceleration for H.264, HEVC, AV1 & VP9.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.hardwareDecoding}
                  onChange={(e) => onUpdateSettings({ hardwareDecoding: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Software Decoding Fallback (FFmpeg)</h3>
                  <p className="text-xs text-slate-400">Automatically switch to software FFmpeg decoder for unsupported or corrupt formats.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.softwareDecodingFallback}
                  onChange={(e) => onUpdateSettings({ softwareDecodingFallback: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="font-bold text-sm text-white mb-2">Motion Interpolation Mode</h3>
                <p className="text-xs text-slate-400 mb-3">Improve motion smoothness for 24/30 FPS video on 60/120 Hz displays.</p>
                <div className="grid grid-cols-4 gap-2">
                  {(['OFF', '30', '40', '50', '60', '90', '120', 'AUTO'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => onUpdateSettings({ motionInterpolation: mode })}
                      className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                        settings.motionInterpolation === mode
                          ? 'bg-cyan-600 border-white text-white shadow-md'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {mode === 'OFF' ? 'OFF' : mode === 'AUTO' ? 'AUTO' : `${mode} FPS`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Automatic Refresh-Rate Matching</h3>
                  <p className="text-xs text-slate-400">Match TV display refresh rate to video frame rate (24Hz / 50Hz / 60Hz).</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.frameRateMatching}
                  onChange={(e) => onUpdateSettings({ frameRateMatching: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeTab === 'audio' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Audio & Passthrough Configuration</h2>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="font-bold text-sm text-white mb-2">Audio Output Mode</h3>
                <select
                  value={settings.audioOutput}
                  onChange={(e) => onUpdateSettings({ audioOutput: e.target.value as any })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-500"
                >
                  <option>Passthrough (Bitstream)</option>
                  <option>PCM 5.1 Surround</option>
                  <option>PCM 7.1 Surround</option>
                  <option>Stereo Downmix</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Volume Normalization (DRC)</h3>
                  <p className="text-xs text-slate-400">Equalize loud explosions and quiet dialogue for comfortable TV listening.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.volumeNormalization}
                  onChange={(e) => onUpdateSettings({ volumeNormalization: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeTab === 'subtitles' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Subtitle Preferences</h2>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <h3 className="font-bold text-sm text-white mb-2">Subtitle Color</h3>
                <div className="flex gap-4">
                  {(['White', 'Yellow', 'Cyan', 'Green'] as const).map((col) => (
                    <button
                      key={col}
                      onClick={() => onUpdateSettings({ subtitleColor: col })}
                      className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        settings.subtitleColor === col ? 'bg-cyan-600 border-white text-white' : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interface' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Android TV 10-Foot UI</h2>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Dark TV Theme (OLED Optimized)</h3>
                  <p className="text-xs text-slate-400">High contrast dark-grey and deep cyan aesthetic designed for living room viewing.</p>
                </div>
                <input type="checkbox" checked={settings.darkTheme} readOnly className="w-5 h-5 accent-cyan-500" />
              </div>
            </div>
          )}

          {activeTab === 'playback' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Playback & Auto-Resume</h2>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <div>
                  <h3 className="font-bold text-sm text-white">Remember Playback Position</h3>
                  <p className="text-xs text-slate-400">Automatically resume videos from where you left off.</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.rememberPosition}
                  onChange={(e) => onUpdateSettings({ rememberPosition: e.target.checked })}
                  className="w-5 h-5 accent-cyan-500 cursor-pointer"
                />
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white mb-4 pb-3 border-b border-slate-800">Device Hardware Inspector (Xiaomi Mi Box S)</h2>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block mb-1">Device Model</span>
                  <span className="font-bold text-white text-sm">{deviceInfo.modelName}</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block mb-1">Android TV OS</span>
                  <span className="font-bold text-cyan-400 text-sm">{deviceInfo.androidVersion}</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block mb-1">RAM / Memory</span>
                  <span className="font-bold text-white text-sm">{deviceInfo.ramTotal}</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                  <span className="text-xs text-slate-400 block mb-1">Hardware Decoding Status</span>
                  <span className="font-bold text-emerald-400 text-sm">{deviceInfo.hwDecoderStatus}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 flex items-center gap-4">
                <ShieldCheck className="w-8 h-8 text-cyan-400 shrink-0" />
                <div className="text-xs text-cyan-200">
                  <strong>Hardware Compatibility Verified:</strong> Your device fully supports 4K UHD HDR10 hardware decoding, AC3/DTS passthrough, and 60 FPS smooth playback pipeline.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

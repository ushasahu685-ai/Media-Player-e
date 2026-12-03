import React, { useState, useEffect } from 'react';
import { MediaItem } from '../types';
import { Play, Film, HardDrive, Network, Settings, Star, ShieldCheck, Cpu, Clapperboard, Sparkles, ChevronRight, Check } from 'lucide-react';

interface TvHomeProps {
  mediaItems: MediaItem[];
  onSelectMedia: (item: MediaItem) => void;
  onNavigateScreen: (screen: string) => void;
  focusedIndex: number;
  setFocusedIndex: React.Dispatch<React.SetStateAction<number>>;
}

export const TvHome: React.FC<TvHomeProps> = ({
  mediaItems,
  onSelectMedia,
  onNavigateScreen,
  focusedIndex,
  setFocusedIndex,
}) => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);

  const categories = ['Continue Watching', 'Movies', 'Demos', 'USB Storage'];
  const currentCategoryMedia = mediaItems.filter(
    (m) => m.category === categories[selectedCategoryIndex] || (selectedCategoryIndex === 0 && m.progress)
  );

  const heroItem = mediaItems[0];

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 text-slate-100 bg-gradient-to-br from-slate-950 via-slate-900 to-zinc-950 select-none">
      {/* Top TV Bar */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
            <Clapperboard className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-wider bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
              ULTIMATE ANDROID TV PLAYER
            </h1>
            <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Xiaomi Mi Box S • Media3 ExoPlayer Engine • 4K HDR • Motion Smoothing 120 FPS
            </p>
          </div>
        </div>

        {/* Quick Shortcut Pills */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateScreen('usb')}
            className={`px-4 py-2.5 rounded-2xl flex items-center gap-2 text-sm font-semibold transition-all border ${
              focusedIndex === 99
                ? 'bg-cyan-600 border-white text-white ring-4 ring-cyan-400/50 scale-105'
                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span>USB Drive (3)</span>
          </button>
          <button
            onClick={() => onNavigateScreen('network')}
            className={`px-4 py-2.5 rounded-2xl flex items-center gap-2 text-sm font-semibold transition-all border ${
              focusedIndex === 98
                ? 'bg-cyan-600 border-white text-white ring-4 ring-cyan-400/50 scale-105'
                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Network className="w-4 h-4 text-blue-400" />
            <span>SMB Network</span>
          </button>
          <button
            onClick={() => onNavigateScreen('settings')}
            className={`px-4 py-2.5 rounded-2xl flex items-center gap-2 text-sm font-semibold transition-all border ${
              focusedIndex === 97
                ? 'bg-cyan-600 border-white text-white ring-4 ring-cyan-400/50 scale-105'
                : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <Settings className="w-4 h-4 text-purple-400" />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Featured Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden mb-10 border border-slate-800 shadow-2xl group">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent z-10" />
        <img
          src={heroItem.thumbnail}
          alt={heroItem.title}
          className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60"
        />
        <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end max-w-2xl">
          <div className="flex items-center gap-3 mb-2">
            <span className="px-2.5 py-1 rounded-lg bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-xs font-bold uppercase tracking-wider">
              {heroItem.resolution} • {heroItem.hdr}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold">
              {heroItem.fps} FPS Motion Interpolation
            </span>
            <span className="text-xs text-slate-400">{heroItem.duration}</span>
          </div>
          <h2 className="text-3xl font-black text-white mb-2 tracking-wide">{heroItem.title}</h2>
          <p className="text-sm text-slate-300 mb-6 line-clamp-2">{heroItem.subtitle} - Optimized hardware decoding with Media3 ExoPlayer and FFmpeg backend.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onSelectMedia(heroItem)}
              className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-2xl font-bold flex items-center gap-3 shadow-lg shadow-cyan-500/40 ring-4 ring-cyan-500/20 transition-all active:scale-95"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Play Now</span>
            </button>
            <button
              onClick={() => onNavigateScreen('apk')}
              className="px-6 py-3.5 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-2xl font-semibold flex items-center gap-2 border border-slate-700 transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>View Android APK Studio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-3 mb-6">
        {categories.map((cat, idx) => (
          <button
            key={cat}
            onClick={() => setSelectedCategoryIndex(idx)}
            className={`px-5 py-2.5 rounded-2xl text-sm font-bold transition-all ${
              selectedCategoryIndex === idx
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Media Carousel Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-12">
        {mediaItems.map((item, index) => {
          const isFocused = focusedIndex === index;
          return (
            <div
              key={item.id}
              onClick={() => onSelectMedia(item)}
              onMouseEnter={() => setFocusedIndex(index)}
              className={`group relative rounded-2xl overflow-hidden bg-slate-900 border transition-all duration-300 cursor-pointer flex flex-col ${
                isFocused
                  ? 'border-cyan-400 ring-4 ring-cyan-400/40 scale-105 shadow-2xl shadow-cyan-500/20 z-10'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-cyan-500/30">
                    {item.resolution}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-md text-[10px] font-bold text-amber-300 border border-amber-500/30">
                    {item.hdr}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-semibold text-slate-300">
                  {item.duration}
                </div>
                {item.progress && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800">
                    <div className="h-full bg-cyan-400" style={{ width: `${item.progress}%` }} />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/40 backdrop-blur-[2px]">
                  <div className="w-12 h-12 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-xl">
                    <Play className="w-6 h-6 fill-current ml-0.5" />
                  </div>
                </div>
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between bg-slate-900/90">
                <div>
                  <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-1">{item.subtitle}</p>
                </div>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400">
                  <span>{item.codec}</span>
                  <span className="text-cyan-400 font-semibold">{item.audioCodec}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

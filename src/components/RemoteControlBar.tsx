import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, CornerDownLeft, RotateCcw, Home, Play, Pause, Settings, Tv, Code2, HardDrive, Network } from 'lucide-react';

interface RemoteControlBarProps {
  onDpad: (direction: 'up' | 'down' | 'left' | 'right' | 'select' | 'back' | 'home') => void;
  currentScreen: string;
  setScreen: (screen: string) => void;
}

export const RemoteControlBar: React.FC<RemoteControlBarProps> = ({ onDpad, currentScreen, setScreen }) => {
  return (
    <div className="bg-slate-950/90 border-t border-slate-800 backdrop-blur-md px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-white shadow-2xl z-50">
      <div className="flex items-center gap-3">
        <div className="bg-cyan-500/20 text-cyan-400 p-2 rounded-xl border border-cyan-500/30 flex items-center gap-2">
          <Tv className="w-5 h-5 animate-pulse" />
          <span className="font-bold text-sm tracking-wider uppercase">Xiaomi Mi Box / Android TV Remote</span>
        </div>
        <span className="text-xs text-slate-400 hidden md:inline">Use D-pad buttons below or keyboard Arrow Keys / Enter / Esc to navigate.</span>
      </div>

      {/* Virtual D-Pad */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-inner">
          <button
            onClick={() => onDpad('up')}
            className="p-2.5 bg-slate-800 hover:bg-cyan-600 rounded-xl text-slate-200 hover:text-white transition-all active:scale-95 focus:ring-2 focus:ring-cyan-400"
            title="D-Pad Up (Arrow Up)"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => onDpad('left')}
              className="p-2.5 bg-slate-800 hover:bg-cyan-600 rounded-xl text-slate-200 hover:text-white transition-all active:scale-95 focus:ring-2 focus:ring-cyan-400"
              title="D-Pad Left (Arrow Left)"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={() => onDpad('select')}
            className="px-4 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-xl font-bold text-xs shadow-lg shadow-cyan-500/30 transition-all active:scale-95 focus:ring-2 focus:ring-white"
            title="OK / Select (Enter)"
          >
            OK
          </button>
          <div className="flex flex-col gap-1">
            <button
              onClick={() => onDpad('right')}
              className="p-2.5 bg-slate-800 hover:bg-cyan-600 rounded-xl text-slate-200 hover:text-white transition-all active:scale-95 focus:ring-2 focus:ring-cyan-400"
              title="D-Pad Right (Arrow Right)"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={() => onDpad('down')}
            className="p-2.5 bg-slate-800 hover:bg-cyan-600 rounded-xl text-slate-200 hover:text-white transition-all active:scale-95 focus:ring-2 focus:ring-cyan-400"
            title="D-Pad Down (Arrow Down)"
          >
            <ArrowDown className="w-5 h-5" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => onDpad('back')}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-medium flex items-center gap-1 transition-all active:scale-95"
            title="Back Button (Esc)"
          >
            <RotateCcw className="w-4 h-4 text-orange-400" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <button
            onClick={() => onDpad('home')}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all active:scale-95 ${currentScreen === 'home' ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
            title="Home Screen"
          >
            <Home className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline">Home</span>
          </button>
          <button
            onClick={() => setScreen('usb')}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all active:scale-95 ${currentScreen === 'usb' ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
          >
            <HardDrive className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">USB</span>
          </button>
          <button
            onClick={() => setScreen('network')}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all active:scale-95 ${currentScreen === 'network' ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
          >
            <Network className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Network</span>
          </button>
          <button
            onClick={() => setScreen('settings')}
            className={`px-3 py-2 rounded-xl text-xs font-medium flex items-center gap-1 transition-all active:scale-95 ${currentScreen === 'settings' ? 'bg-cyan-600 text-white shadow-md' : 'bg-slate-800 hover:bg-slate-700 text-slate-300'}`}
          >
            <Settings className="w-4 h-4 text-purple-400" />
            <span className="hidden sm:inline">Settings</span>
          </button>
          <button
            onClick={() => setScreen('apk')}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all active:scale-95 bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-md hover:from-amber-500 hover:to-orange-500`}
            title="Android Studio APK Project & Exporter"
          >
            <Code2 className="w-4 h-4 text-yellow-200" />
            <span>APK / Code</span>
          </button>
        </div>
      </div>
    </div>
  );
};

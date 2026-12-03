import React, { useState } from 'react';
import { MediaItem } from '../types';
import { HardDrive, FileVideo, ArrowLeft, Play, Search, Folder, RefreshCw } from 'lucide-react';

interface UsbStorageViewProps {
  mediaItems: MediaItem[];
  onSelectMedia: (item: MediaItem) => void;
  onBack: () => void;
}

export const UsbStorageView: React.FC<UsbStorageViewProps> = ({ mediaItems, onSelectMedia, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const usbItems = mediaItems.filter(m => m.category === 'USB Storage' || m.fileType === 'mkv' || m.fileType === 'avi');

  const filtered = usbItems.filter(i => i.title.toLowerCase().includes(searchQuery.toLowerCase()));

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
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <HardDrive className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">USB Drive & External Storage Explorer</h1>
              <p className="text-xs text-slate-400">OTG / USB Flash Drive detected on Xiaomi Mi Box S (FAT32 / exFAT / NTFS)</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-500 w-64"
            />
          </div>
          <button
            onClick={() => alert('Scanning USB Storage for new media files...')}
            className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 flex items-center gap-2 text-sm font-semibold transition-all"
          >
            <RefreshCw className="w-4 h-4 text-cyan-400" />
            <span>Rescan USB</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 mb-8 flex items-center justify-between backdrop-blur-md">
        <div className="flex items-center gap-4">
          <HardDrive className="w-10 h-10 text-emerald-400" />
          <div>
            <h3 className="font-bold text-white">USB_DRIVE_EXT_1 (Samsung FIT Plus 128GB)</h3>
            <p className="text-xs text-slate-400">Used: 42.4 GB of 119.5 GB • exFAT Filesystem • Read/Write Active</p>
          </div>
        </div>
        <div className="text-right">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
            Healthy & Mounted
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectMedia(item)}
            className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all flex items-center gap-4 group"
          >
            <div className="w-14 h-14 rounded-xl bg-slate-950 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform shrink-0">
              <FileVideo className="w-7 h-7" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-white text-sm truncate group-hover:text-cyan-300">{item.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{item.size} • {item.resolution} • {item.fileType.toUpperCase()}</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

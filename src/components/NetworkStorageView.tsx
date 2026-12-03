import React, { useState } from 'react';
import { MediaItem } from '../types';
import { Network, Server, ArrowLeft, Plus, Folder, Lock, CheckCircle2 } from 'lucide-react';

interface NetworkStorageViewProps {
  mediaItems: MediaItem[];
  onSelectMedia: (item: MediaItem) => void;
  onBack: () => void;
}

export const NetworkStorageView: React.FC<NetworkStorageViewProps> = ({ mediaItems, onSelectMedia, onBack }) => {
  const [serverIp, setServerIp] = useState('192.168.1.150 (NAS_MEDIA_SERVER)');
  const [isConnected, setIsConnected] = useState(true);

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
            <div className="w-12 h-12 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-white">SMB / Network Share Streaming</h1>
              <p className="text-xs text-slate-400">Connect to NAS, Plex, DLNA, or Windows Network Shares on Android TV</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            setIsConnected(!isConnected);
            alert(isConnected ? 'Disconnected from NAS' : 'Successfully connected to SMB Share!');
          }}
          className={`px-5 py-2.5 rounded-2xl text-sm font-bold flex items-center gap-2 shadow-lg transition-all ${
            isConnected ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30' : 'bg-blue-600 hover:bg-blue-500 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isConnected ? 'Connected to NAS' : 'Add New Server'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Server className="w-8 h-8 text-blue-400" />
            <div>
              <h3 className="font-bold text-white text-sm">Home NAS (Synology DS220+)</h3>
              <p className="text-xs text-slate-400">smb://192.168.1.150/media</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800">
            <span>Protocol: SMBv3</span>
            <span className="text-emerald-400 font-semibold">Online (1 Gbps)</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Folder className="w-8 h-8 text-cyan-400" />
            <div>
              <h3 className="font-bold text-white text-sm">Plex Media Server</h3>
              <p className="text-xs text-slate-400">http://192.168.1.100:32400</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400 pt-3 border-t border-slate-800">
            <span>Direct Play</span>
            <span className="text-emerald-400 font-semibold">Ready</span>
          </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 border-dashed border-slate-700 flex flex-col items-center justify-center cursor-pointer hover:border-cyan-500 transition-colors">
          <Plus className="w-8 h-8 text-slate-400 mb-2" />
          <span className="font-bold text-sm text-slate-300">Add FTP / WebDAV / NFS</span>
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-4">Available Network Media Shared Folders</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mediaItems.slice(0, 3).map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectMedia(item)}
            className="p-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/50 cursor-pointer transition-all flex items-center gap-4 group"
          >
            <div className="w-14 h-14 rounded-xl bg-slate-950 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform shrink-0">
              <Folder className="w-7 h-7" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-white text-sm truncate group-hover:text-blue-300">{item.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5">SMB Stream • {item.resolution} • {item.duration}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

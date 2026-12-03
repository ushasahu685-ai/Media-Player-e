import React, { useState, useEffect } from 'react';
import { INITIAL_MEDIA_ITEMS, DEFAULT_SETTINGS, MI_BOX_DEVICE_INFO } from './data/mockMedia';
import { MediaItem, PlayerSettings, DeviceInfo } from './types';
import { TvHome } from './components/TvHome';
import { VideoPlayer } from './components/VideoPlayer';
import { UsbStorageView } from './components/UsbStorageView';
import { NetworkStorageView } from './components/NetworkStorageView';
import { SettingsView } from './components/SettingsView';
import { AndroidStudioProjectModal } from './components/AndroidStudioProjectModal';
import { RemoteControlBar } from './components/RemoteControlBar';

export default function App() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>(INITIAL_MEDIA_ITEMS);
  const [settings, setSettings] = useState<PlayerSettings>(DEFAULT_SETTINGS);
  const [deviceInfo] = useState<DeviceInfo>(MI_BOX_DEVICE_INFO);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'player' | 'usb' | 'network' | 'settings' | 'apk'>('home');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);

  // Handle D-pad remote navigation via keyboard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (currentScreen === 'player') return; // Don't intercept when player controls are active

      if (e.key === 'ArrowRight') {
        setFocusedIndex((prev) => (prev < mediaItems.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : mediaItems.length - 1));
      } else if (e.key === 'ArrowUp') {
        if (focusedIndex >= 4) setFocusedIndex((prev) => prev - 4);
      } else if (e.key === 'ArrowDown') {
        if (focusedIndex + 4 < mediaItems.length) setFocusedIndex((prev) => prev + 4);
      } else if (e.key === 'Enter') {
        if (currentScreen === 'home' && mediaItems[focusedIndex]) {
          handleSelectMedia(mediaItems[focusedIndex]);
        }
      } else if (e.key === 'Escape') {
        setCurrentScreen('home');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedIndex, currentScreen, mediaItems]);

  const handleSelectMedia = (item: MediaItem) => {
    setSelectedMedia(item);
    setCurrentScreen('player');
  };

  const handleUpdateSettings = (newSettings: Partial<PlayerSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const handleDpadAction = (direction: 'up' | 'down' | 'left' | 'right' | 'select' | 'back' | 'home') => {
    if (direction === 'home') {
      setCurrentScreen('home');
      setSelectedMedia(null);
    } else if (direction === 'back') {
      if (currentScreen !== 'home') {
        setCurrentScreen('home');
        setSelectedMedia(null);
      }
    } else if (direction === 'right') {
      setFocusedIndex((prev) => (prev < mediaItems.length - 1 ? prev + 1 : 0));
    } else if (direction === 'left') {
      setFocusedIndex((prev) => (prev > 0 ? prev - 1 : mediaItems.length - 1));
    } else if (direction === 'select') {
      if (currentScreen === 'home' && mediaItems[focusedIndex]) {
        handleSelectMedia(mediaItems[focusedIndex]);
      }
    }
  };

  const navigateTo = (screen: string) => {
    setCurrentScreen(screen as any);
  };

  return (
    <div className="w-screen h-screen flex flex-col bg-slate-950 overflow-hidden font-sans select-none">
      {/* Main Screen Content */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {currentScreen === 'home' && (
          <TvHome
            mediaItems={mediaItems}
            onSelectMedia={handleSelectMedia}
            onNavigateScreen={navigateTo}
            focusedIndex={focusedIndex}
            setFocusedIndex={setFocusedIndex}
          />
        )}

        {currentScreen === 'player' && selectedMedia && (
          <VideoPlayer
            media={selectedMedia}
            settings={settings}
            onBack={() => {
              setCurrentScreen('home');
              setSelectedMedia(null);
            }}
            onUpdateSettings={handleUpdateSettings}
          />
        )}

        {currentScreen === 'usb' && (
          <UsbStorageView
            mediaItems={mediaItems}
            onSelectMedia={handleSelectMedia}
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'network' && (
          <NetworkStorageView
            mediaItems={mediaItems}
            onSelectMedia={handleSelectMedia}
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'settings' && (
          <SettingsView
            settings={settings}
            deviceInfo={deviceInfo}
            onUpdateSettings={handleUpdateSettings}
            onBack={() => setCurrentScreen('home')}
          />
        )}

        {currentScreen === 'apk' && (
          <AndroidStudioProjectModal
            onBack={() => setCurrentScreen('home')}
          />
        )}
      </div>

      {/* Android TV Remote Control Bar at bottom */}
      <RemoteControlBar
        onDpad={handleDpadAction}
        currentScreen={currentScreen}
        setScreen={navigateTo}
      />
    </div>
  );
}

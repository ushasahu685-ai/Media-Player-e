export interface MediaItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  durationSec: number;
  thumbnail: string;
  videoUrl: string;
  resolution: '4K UHD' | '1080p FHD' | '720p HD' | '8K HDR';
  fps: number;
  hdr: 'HDR10' | 'HDR10+' | 'Dolby Vision' | 'SDR';
  codec: string;
  audioCodec: string;
  category: 'Continue Watching' | 'Recently Played' | 'Movies' | 'Series' | 'Demos' | 'USB Storage';
  progress?: number; // percentage
  size?: string;
  fileType: string;
}

export interface PlayerSettings {
  hardwareDecoding: boolean;
  softwareDecodingFallback: boolean;
  autoDecoder: boolean;
  motionInterpolation: 'OFF' | '30' | '40' | '50' | '60' | '90' | '120' | 'AUTO';
  frameRateMatching: boolean;
  aspectRatio: 'Fit' | 'Fill' | 'Original' | 'Stretch';
  hdrPreferences: 'Auto' | 'Force HDR' | 'SDR Tone Map';
  audioOutput: 'Passthrough (Bitstream)' | 'PCM 5.1' | 'PCM 7.1' | 'Stereo';
  passthroughEnabled: boolean;
  audioDelayMs: number;
  volumeNormalization: boolean;
  subtitleSize: 'Small' | 'Medium' | 'Large' | 'Extra Large';
  subtitleColor: 'White' | 'Yellow' | 'Cyan' | 'Green';
  subtitlePosition: number; // percentage from bottom
  subtitleDelayMs: number;
  darkTheme: boolean;
  startupScreen: string;
  defaultSpeed: number;
  autoNextVideo: boolean;
  rememberPosition: boolean;
}

export interface DeviceInfo {
  modelName: string;
  manufacturer: string;
  androidVersion: string;
  apiLevel: number;
  ramTotal: string;
  storageTotal: string;
  supports4K: boolean;
  supportsHdr10: boolean;
  supportsDolbyVision: boolean;
  supportsAv1: boolean;
  maxRefreshRate: number;
  hwDecoderStatus: 'Fully Accelerated (Media3 Codec)' | 'Hybrid Accelerated' | 'Software Fallback';
}

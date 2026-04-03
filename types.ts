import React from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  plan: 'free' | 'pro' | 'enterprise';
}

export enum ToolId {
  MotionVideo = 'motion-video',
  VFX = 'vfx',
  LipSync = 'lip-sync',
  MotionBulk = 'motion-bulk',
  LUT = 'lut-generator'
}

export enum OutputFormat {
  MP4 = 'mp4',
  MOV = 'mov',
  CUBE = 'cube' // for LUTs
}

export enum CloudProvider {
  GoogleDrive = 'Google Drive',
  Dropbox = 'Dropbox',
  OneDrive = 'OneDrive',
  AWS = 'AWS S3'
}

export interface HistoryItem {
  id: string;
  toolId: ToolId;
  timestamp: number;
  thumbnailUrl: string;
  outputFormat: OutputFormat;
  details: string; // Brief description, e.g., "VFX: Cyberpunk City"
  downloadUrl?: string; // Mock URL
  syncedTo?: CloudProvider[]; // Array of providers this item was synced to
  syncingTo?: CloudProvider[]; // Array of providers currently uploading to
}

export interface CloudConnection {
  provider: CloudProvider;
  isConnected: boolean;
  email?: string;
  usagePercent: number;
  lastSynced?: number;
}

export interface AppState {
  history: HistoryItem[];
  cloudConnections: CloudConnection[];
}

export type LayoutProps = {
  children: React.ReactNode;
};

export interface ToolConfig {
  id: ToolId;
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  path: string;
  color: string;
}

// Global window augmentation for AI Studio
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
    google?: any;
  }
}

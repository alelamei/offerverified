
export interface AdContent {
  companyName: string;
  offerTitle: string;
  services: string[];
  oldPrice: string;
  newPrice: string;
  renewalPrice: string;
  benefits: string[];
}

export enum AppMode {
  PREVIEW = 'PREVIEW',
  GENERATOR = 'GENERATOR'
}

export interface VideoGenerationState {
  status: 'idle' | 'generating' | 'completed' | 'error';
  videoUrl?: string;
  message?: string;
}

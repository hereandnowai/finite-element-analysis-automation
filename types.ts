
export interface UploadedFile {
  name: string;
  size: number;
  type: string;
  preview?: string;
  base64Data?: string;
}

export type SimulationStep = 'Upload' | 'Mesh' | 'Solve' | 'Post-Process' | 'Report';

export type ModelViewState = 'default' | 'meshed' | 'heatmap';

export interface Material {
  name: string;
  density: string;
  youngsModulus: string;
}

export type SimulationType = 'Static Structural' | 'Thermal' | 'Modal';

export interface AiSuggestion {
  title: string;
  content: string;
  isLoading: boolean;
}

export interface WhiteboardScan {
  id: string;
  title: string;
  originalUri: string;
  processedUri: string;
  createdAt: number;
  enhanced: boolean;
  contrast: number;
  brightness: number;
}
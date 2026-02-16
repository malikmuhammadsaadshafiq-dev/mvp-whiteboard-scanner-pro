import { WhiteboardScan } from '../types';

const API_URL = 'https://api.example.com/api/ai';

export const processWhiteboardImage = async (
  imageUri: string,
  options: { enhanceContrast?: boolean; removeGlare?: boolean; flattenPerspective?: boolean }
): Promise<{ processedUri: string; confidence: number }> => {
  // In production, this uploads to /api/ai endpoint
  // Simulating network delay for demo
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        processedUri: imageUri,
        confidence: 0.95,
      });
    }, 2000);
  });
};

export const analyzeContent = async (imageUri: string): Promise<{ text: string; elements: string[] }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        text: 'Detected text content from whiteboard',
        elements: ['diagram', 'bullet_points', 'arrows'],
      });
    }, 1500);
  });
};
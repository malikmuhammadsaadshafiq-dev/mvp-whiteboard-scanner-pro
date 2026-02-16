import AsyncStorage from '@react-native-async-storage/async-storage';
import { WhiteboardScan } from '../types';

const STORAGE_KEY = '@whiteboard_scans';

export const getScans = async (): Promise<WhiteboardScan[]> => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (e) {
    console.error(e);
    return [];
  }
};

export const saveScan = async (scan: WhiteboardScan): Promise<void> => {
  const scans = await getScans();
  scans.unshift(scan);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(scans));
};

export const updateScan = async (id: string, updates: Partial<WhiteboardScan>): Promise<void> => {
  const scans = await getScans();
  const index = scans.findIndex(s => s.id === id);
  if (index !== -1) {
    scans[index] = { ...scans[index], ...updates };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(scans));
  }
};

export const deleteScan = async (id: string): Promise<void> => {
  const scans = await getScans();
  const filtered = scans.filter(s => s.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const seedData = async (): Promise<void> => {
  const existing = await getScans();
  if (existing.length === 0) {
    const demoScans: WhiteboardScan[] = [
      {
        id: '1',
        title: 'Q4 Product Roadmap',
        originalUri: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
        processedUri: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
        createdAt: Date.now() - 86400000,
        enhanced: true,
        contrast: 1.2,
        brightness: 1.0,
      },
      {
        id: '2',
        title: 'Sprint Planning Notes',
        originalUri: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800',
        processedUri: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800',
        createdAt: Date.now() - 172800000,
        enhanced: true,
        contrast: 1.3,
        brightness: 1.1,
      },
      {
        id: '3',
        title: 'Architecture Diagram',
        originalUri: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=800',
        processedUri: 'https://images.unsplash.com/photo-1542626991-cbc4e32524cc?w=800',
        createdAt: Date.now() - 259200000,
        enhanced: true,
        contrast: 1.1,
        brightness: 0.9,
      },
      {
        id: '4',
        title: 'User Journey Map',
        originalUri: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800',
        processedUri: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800',
        createdAt: Date.now() - 345600000,
        enhanced: true,
        contrast: 1.4,
        brightness: 1.0,
      },
      {
        id: '5',
        title: 'Marketing Strategy',
        originalUri: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        processedUri: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
        createdAt: Date.now() - 432000000,
        enhanced: true,
        contrast: 1.2,
        brightness: 1.2,
      },
      {
        id: '6',
        title: 'Team Retrospective',
        originalUri: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800',
        processedUri: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800',
        createdAt: Date.now() - 518400000,
        enhanced: true,
        contrast: 1.0,
        brightness: 1.0,
      },
      {
        id: '7',
        title: 'Feature Prioritization',
        originalUri: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
        processedUri: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800',
        createdAt: Date.now() - 604800000,
        enhanced: true,
        contrast: 1.3,
        brightness: 1.1,
      },
      {
        id: '8',
        title: 'Client Meeting Notes',
        originalUri: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800',
        processedUri: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=800',
        createdAt: Date.now() - 691200000,
        enhanced: true,
        contrast: 1.2,
        brightness: 1.0,
      },
      {
        id: '9',
        title: 'Tech Stack Decision',
        originalUri: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        processedUri: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
        createdAt: Date.now() - 777600000,
        enhanced: true,
        contrast: 1.1,
        brightness: 1.0,
      },
      {
        id: '10',
        title: 'Budget Planning 2024',
        originalUri: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800',
        processedUri: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800',
        createdAt: Date.now() - 864000000,
        enhanced: true,
        contrast: 1.2,
        brightness: 1.1,
      },
    ];
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(demoScans));
  }
};
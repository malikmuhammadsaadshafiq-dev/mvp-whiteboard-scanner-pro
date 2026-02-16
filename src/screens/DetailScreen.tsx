import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, ScrollView, TouchableOpacity } from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { WhiteboardScan } from '../types';
import { getScans, updateScan, deleteScan } from '../utils/storage';
import { NeonButton } from '../components/NeonButton';
import { COLORS, FONTS } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';

type DetailScreenRouteProp = RouteProp<RootStackParamList, 'Detail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DetailScreen() {
  const route = useRoute<DetailScreenRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const [scan, setScan] = useState<WhiteboardScan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadScan();
  }, [route.params.scanId]);

  const loadScan = async () => {
    const scans = await getScans();
    const found = scans.find(s => s.id === route.params.scanId);
    if (found) {
      setScan(found);
    }
    setLoading(false);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Scan',
      'Are you sure you want to delete this scan?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            await deleteScan(route.params.scanId);
            navigation.goBack();
          }
        },
      ]
    );
  };

  const adjustContrast = async (delta: number) => {
    if (!scan) return;
    const newContrast = Math.max(0.5, Math.min(2.0, scan.contrast + delta));
    await updateScan(scan.id, { contrast: newContrast });
    setScan({ ...scan, contrast: newContrast });
  };

  if (loading || !scan) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Animated.View entering={FadeIn}>
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: scan.processedUri || scan.originalUri }} 
            style={styles.image}
            resizeMode="contain"
          />
          {scan.enhanced && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>AI ENHANCED</Text>
            </View>
          )}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.title}>{scan.title}</Text>
          <Text style={styles.date}>
            {new Date(scan.createdAt).toLocaleString()}
          </Text>
          
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Contrast</Text>
              <Text style={styles.statValue}>{scan.contrast.toFixed(1)}x</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>Brightness</Text>
              <Text style={styles.statValue}>{scan.brightness.toFixed(1)}x</Text>
            </View>
          </View>
        </View>

        <View style={styles.controlsCard}>
          <Text style={styles.sectionTitle}>Adjustments</Text>
          
          <View style={styles.adjustRow}>
            <TouchableOpacity 
              style={styles.adjustButton}
              onPress={() => adjustContrast(-0.1)}
            >
              <Ionicons name="remove" size={24} color={COLORS.accent} />
            </TouchableOpacity>
            <Text style={styles.adjustLabel}>Contrast</Text>
            <TouchableOpacity 
              style={styles.adjustButton}
              onPress={() => adjustContrast(0.1)}
            >
              <Ionicons name="add" size={24} color={COLORS.accent} />
            </TouchableOpacity>
          </View>

          <View style={styles.actionButtons}>
            <NeonButton 
              title="Share" 
              onPress={() => Alert.alert('Share', 'Sharing functionality would open native share sheet')}
              style={styles.actionButton}
            />
            <NeonButton 
              title="Export PDF" 
              onPress={() => Alert.alert('Export', 'Exporting to PDF...')}
              style={styles.actionButton}
            />
          </View>

          <TouchableOpacity 
            style={styles.deleteButton}
            onPress={handleDelete}
          >
            <Ionicons name="trash-outline" size={24} color={COLORS.danger} />
            <Text style={styles.deleteText}>Delete Scan</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  loadingText: {
    fontFamily: FONTS.regular,
    color: COLORS.text,
  },
  imageContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 16,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 400,
    backgroundColor: '#1f2937',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    fontFamily: FONTS.bold,
    fontSize: 12,
    color: '#000',
  },
  infoCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    marginBottom: 16,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.text,
    marginBottom: 4,
  },
  date: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
  },
  stat: {
    flex: 1,
  },
  statLabel: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 4,
  },
  statValue: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.accent,
  },
  controlsCard: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.text,
    marginBottom: 16,
  },
  adjustRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    backgroundColor: 'rgba(6, 182, 212, 0.1)',
    borderRadius: 8,
    padding: 8,
  },
  adjustButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adjustLabel: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.text,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.danger,
    gap: 8,
  },
  deleteText: {
    fontFamily: FONTS.bold,
    fontSize: 16,
    color: COLORS.danger,
  },
});
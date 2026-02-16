import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, ActivityIndicator, ScrollView, TextInput } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { NeonButton } from '../components/NeonButton';
import { COLORS, FONTS } from '../constants/theme';
import { processWhiteboardImage } from '../api/ai';
import { saveScan } from '../utils/storage';
import { WhiteboardScan } from '../types';
import { Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn, FadeInUp } from 'react-native-reanimated';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ScannerScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [title, setTitle] = useState('');
  const navigation = useNavigation<NavigationProp>();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Camera permission is required to take photos');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const processImage = async () => {
    if (!image) return;
    
    setProcessing(true);
    try {
      const result = await processWhiteboardImage(image, {
        enhanceContrast: true,
        removeGlare: true,
        flattenPerspective: true,
      });

      const newScan: WhiteboardScan = {
        id: Date.now().toString(),
        title: title || `Scan ${new Date().toLocaleDateString()}`,
        originalUri: image,
        processedUri: result.processedUri,
        createdAt: Date.now(),
        enhanced: true,
        contrast: 1.2,
        brightness: 1.0,
      };

      await saveScan(newScan);
      Alert.alert('Success', 'Whiteboard processed successfully!');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Failed to process image');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.uploadZone}>
        {!image ? (
          <View style={styles.placeholder}>
            <Ionicons name="image-outline" size={64} color={COLORS.accent} />
            <Text style={styles.placeholderText}>Select or capture whiteboard photo</Text>
            <View style={styles.buttonRow}>
              <NeonButton title="Gallery" onPress={pickImage} style={styles.smallButton} />
              <NeonButton title="Camera" onPress={takePhoto} style={styles.smallButton} />
            </View>
          </View>
        ) : (
          <Animated.View entering={FadeIn}>
            <Image source={{ uri: image }} style={styles.preview} />
            <NeonButton 
              title="Change Photo" 
              onPress={() => setImage(null)} 
              style={styles.changeButton}
            />
          </Animated.View>
        )}
      </View>

      {image && !processing && (
        <Animated.View entering={FadeInUp} style={styles.controls}>
          <Text style={styles.label}>Document Title</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="Enter title..."
              placeholderTextColor={COLORS.textMuted}
              value={title}
              onChangeText={setTitle}
            />
          </View>

          <Text style={styles.sectionTitle}>Enhancement Options</Text>
          <View style={styles.optionsGrid}>
            <View style={styles.optionItem}>
              <Ionicons name="sunny-outline" size={24} color={COLORS.accent} />
              <Text style={styles.optionText}>Remove Glare</Text>
            </View>
            <View style={styles.optionItem}>
              <Ionicons name="crop-outline" size={24} color={COLORS.accent} />
              <Text style={styles.optionText}>Perspective</Text>
            </View>
            <View style={styles.optionItem}>
              <Ionicons name="contrast-outline" size={24} color={COLORS.accent} />
              <Text style={styles.optionText}>Enhance</Text>
            </View>
          </View>

          <NeonButton 
            title="PROCESS WHITEBOARD" 
            onPress={processImage} 
            style={styles.processButton}
          />
        </Animated.View>
      )}

      {processing && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.accent} />
          <Text style={styles.loadingText}>AI Processing...</Text>
          <Text style={styles.loadingSubtext}>Removing glare and correcting perspective</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
  uploadZone: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.cardBorder,
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    minHeight: 300,
    justifyContent: 'center',
  },
  placeholder: {
    alignItems: 'center',
  },
  placeholderText: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textMuted,
    marginVertical: 16,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  smallButton: {
    minWidth: 120,
  },
  preview: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 12,
  },
  changeButton: {
    backgroundColor: 'transparent',
  },
  controls: {
    gap: 16,
  },
  label: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: COLORS.text,
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 16,
  },
  input: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.text,
  },
  sectionTitle: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.text,
    marginTop: 8,
    marginBottom: 12,
  },
  optionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  optionItem: {
    alignItems: 'center',
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    width: 100,
  },
  optionText: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 8,
  },
  processButton: {
    marginTop: 8,
  },
  loadingContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  loadingText: {
    fontFamily: FONTS.bold,
    fontSize: 20,
    color: COLORS.accent,
    marginTop: 16,
  },
  loadingSubtext: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textMuted,
    marginTop: 8,
  },
});
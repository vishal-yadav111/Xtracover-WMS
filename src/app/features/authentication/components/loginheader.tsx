import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Image } from 'expo-image';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function LoginHeader() {
  const theme = useTheme();

  return (
    <View style={styles.brandHeader}>
      <View style={styles.logoWrapper}>
        <Image
          source={require('@/assets/images/logo.svg')}
          style={styles.logo}
          contentFit="contain"
        />
      </View>
      <ThemedText style={styles.brandTitle}>Warehouse Management System</ThemedText>
      <ThemedText style={styles.brandSubtitle}>WMS Portal v1.0.0</ThemedText>
      
      {/* Visual slant bottom to make header end tilted */}
      <View style={styles.slantBottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  brandHeader: {
    backgroundColor: '#773b3bff', // Matching the user's preferred brand color
    paddingTop: Spacing.five,
    paddingBottom: Spacing.six + 10, // Extra padding to account for slant overlap
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
    position: 'relative',
    overflow: 'hidden',
  },
  slantBottom: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    right: -20,
    height: 40,
    backgroundColor: '#773b3bff',
    transform: [{ rotate: '-3deg' }],
  },
  logoWrapper: {
    paddingVertical: Spacing.two,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 200,
    height: 57,
  },
  brandTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
    marginTop: Spacing.two,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  brandSubtitle: {
    color: '#FFD2D2', // Soft matching color tint for WMS Portal subtitle
    fontSize: 12,
    fontWeight: '600',
    marginTop: Spacing.one,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
});
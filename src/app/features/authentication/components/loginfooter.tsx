import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface LoginFooterProps {
  onSupportPress?: () => void;
}

export default function LoginFooter({ onSupportPress }: LoginFooterProps) {
  const theme = useTheme();

  return (
    <View style={styles.footerContainer}>
      <View style={styles.supportRow}>
        <SymbolView
          name={{ ios: 'questionmark.circle.fill', android: 'help', web: 'help' }}
          size={16}
          tintColor={theme.textSecondary}
        />
        <ThemedText style={styles.footerText} themeColor="textSecondary" type="small">
          Need assistance? Contact
        </ThemedText>
        <Pressable onPress={onSupportPress}>
          <ThemedText style={styles.supportLink} type="small">
            IT Support Hub
          </ThemedText>
        </Pressable>
      </View>
      <ThemedText style={styles.versionText} themeColor="textSecondary" type="code">
        SECURE LOGISTICS NETWORK • PORTAL v1.0.0
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  footerContainer: {
    paddingVertical: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#1E1F22', // Match original dark footer theme
    borderBottomLeftRadius: Spacing.four,
    borderBottomRightRadius: Spacing.four,
  },
  supportRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
    marginBottom: Spacing.two,
  },
  footerText: {
    color: '#B0B4BA',
    marginLeft: Spacing.one,
  },
  supportLink: {
    color: '#FFD2D2', // Matching reddish tint for support link to complement wine color scheme
    fontWeight: '700',
    marginLeft: Spacing.one,
  },
  versionText: {
    color: '#60646C',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    textAlign: 'center',
  },
});

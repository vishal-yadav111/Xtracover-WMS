import React from 'react';
import { StyleSheet, View, Pressable } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface SocialLoginProps {
  onSSOPress?: (provider: 'google' | 'microsoft' | 'okta') => void;
}

export default function SocialLogin({ onSSOPress }: SocialLoginProps) {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.dividerRow}>
        <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />
        <ThemedText style={styles.dividerText} themeColor="textSecondary" type="small">
          OR CONTINUE WITH
        </ThemedText>
        <View style={[styles.line, { backgroundColor: theme.backgroundSelected }]} />
      </View>

      <View style={styles.buttonRow}>
        {/* Google SSO */}
        <Pressable
          style={({ pressed }) => [
            styles.ssoButton,
            {
              backgroundColor: theme.background,
              borderColor: theme.backgroundSelected,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() => onSSOPress?.('google')}
        >
          <SymbolView
            name={{ ios: 'g.circle.fill', android: 'login', web: 'google' } as any}
            size={20}
            tintColor="#EA4335"
          />
          <ThemedText style={styles.btnText} type="smallBold">
            Google
          </ThemedText>
        </Pressable>

        {/* Microsoft SSO */}
        <Pressable
          style={({ pressed }) => [
            styles.ssoButton,
            {
              backgroundColor: theme.background,
              borderColor: theme.backgroundSelected,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() => onSSOPress?.('microsoft')}
        >
          <SymbolView
            name={{ ios: 'key.fill', android: 'vpn_key', web: 'key' } as any}
            size={20}
            tintColor="#00A4EF"
          />
          <ThemedText style={styles.btnText} type="smallBold">
            Microsoft
          </ThemedText>
        </Pressable>

        {/* Okta Enterprise SSO */}
        <Pressable
          style={({ pressed }) => [
            styles.ssoButton,
            {
              backgroundColor: theme.background,
              borderColor: theme.backgroundSelected,
              opacity: pressed ? 0.8 : 1,
            },
          ]}
          onPress={() => onSSOPress?.('okta')}
        >
          <SymbolView
            name={{ ios: 'shield.fill', android: 'security', web: 'shield' } as any}
            size={20}
            tintColor="#773b3b"
          />
          <ThemedText style={styles.btnText} type="smallBold">
            Okta WMS
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.four,
    width: '100%',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.three,
  },
  line: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    paddingHorizontal: Spacing.three,
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '700',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.two,
  },
  ssoButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderRadius: Spacing.two,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.one,
    height: 44,
    gap: Spacing.two,
  },
  btnText: {
    fontSize: 13,
  },
});

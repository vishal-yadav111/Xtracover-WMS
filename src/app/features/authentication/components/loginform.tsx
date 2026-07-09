import React, { useState } from 'react';
import {
  StyleSheet,
  TextInput,
  Pressable,
  View,
  ActivityIndicator,
  Modal,
  FlatList,
  Platform,
} from 'react-native';
import { SymbolView } from 'expo-symbols';
import { ThemedText } from '@/components/themed-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';



interface LoginFormProps {
  onSubmit: (data: {
    employeeId: string;
    password: string;
    rememberMe: boolean;
    warehouseId?: string;
  }) => void;
  isLoading: boolean;
  isSuccess: boolean;
}

export default function LoginForm({ onSubmit, isLoading, isSuccess }: LoginFormProps) {
  const theme = useTheme();

  // Form states
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);

  // UI state
  const [showPassword, setShowPassword] = useState(false);

  const [focusedInput, setFocusedInput] = useState<'employee' | 'password' | null>(null);

  // Error states
  const [errors, setErrors] = useState<{
    employeeId?: string;
    password?: string;

  }>({});

  const handleValidationAndSubmit = () => {
    const newErrors: typeof errors = {};

    if (!employeeId.trim()) {
      newErrors.employeeId = 'Employee ID is required';
    } else if (employeeId.trim().length < 3) {
      newErrors.employeeId = 'Enter a valid Employee ID (min 3 chars)';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 4) {
      newErrors.password = 'Password must be at least 4 characters';
    }



    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit({
      employeeId: employeeId.trim(),
      password,
      rememberMe,
    });
  };



  const brandAccent = '#773b3b'; // Maroon accent to match the logo and header

  if (isSuccess) {
    return (
      <View style={styles.successWrapper}>
        <SymbolView
          name={{ ios: 'checkmark.circle.fill', android: 'check_circle', web: 'check_circle' }}
          size={64}
          tintColor="#6FBE44"
        />
        <ThemedText style={styles.successTitle}>Login Successful</ThemedText>
        <ThemedText style={styles.successSubtitle} themeColor="textSecondary">
          Redirecting to dashboard...
        </ThemedText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ThemedText style={styles.loginTitle} type="subtitle">
        Sign In
      </ThemedText>
      <ThemedText style={styles.loginDesc} themeColor="textSecondary" type="small">
        Access your account using your Employee ID 
      </ThemedText>

      {/* Employee ID Input */}
      <View style={styles.inputGroup}>
        <ThemedText style={styles.inputLabel} type="smallBold">
          Employee ID
        </ThemedText>
        <View
          style={[
            styles.inputWrapper,
            {
              borderColor: errors.employeeId
                ? '#E72829'
                : focusedInput === 'employee'
                  ? brandAccent
                  : theme.backgroundSelected,
              backgroundColor: theme.background,
            },
          ]}
        >
          <SymbolView
            name={{ ios: 'person.crop.circle', android: 'person', web: 'person' }}
            size={20}
            tintColor={focusedInput === 'employee' ? brandAccent : theme.textSecondary}
          />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Enter Employee ID"
            placeholderTextColor={theme.textSecondary}
            value={employeeId}
            onChangeText={(text: string) => {
              setEmployeeId(text);
              if (errors.employeeId) setErrors((prev) => ({ ...prev, employeeId: undefined }));
            }}
            onFocus={() => setFocusedInput('employee')}
            onBlur={() => setFocusedInput(null)}
            autoCapitalize="characters"
            autoCorrect={false}
          />
          {employeeId.length > 0 && (
            <Pressable onPress={() => setEmployeeId('')} style={styles.inputActionBtn}>
              <SymbolView
                name={{ ios: 'xmark.circle.fill', android: 'cancel', web: 'cancel' }}
                size={16}
                tintColor={theme.textSecondary}
              />
            </Pressable>
          )}
        </View>
        {errors.employeeId && (
          <ThemedText style={styles.errorText} type="small">
            {errors.employeeId}
          </ThemedText>
        )}
      </View>

      {/* Password Input */}
      <View style={styles.inputGroup}>
        <ThemedText style={styles.inputLabel} type="smallBold">
          Password
        </ThemedText>
        <View
          style={[
            styles.inputWrapper,
            {
              borderColor: errors.password
                ? '#E72829'
                : focusedInput === 'password'
                  ? brandAccent
                  : theme.backgroundSelected,
              backgroundColor: theme.background,
            },
          ]}
        >
          <SymbolView
            name={{ ios: 'lock.fill', android: 'lock', web: 'lock' }}
            size={20}
            tintColor={focusedInput === 'password' ? brandAccent : theme.textSecondary}
          />
          <TextInput
            style={[styles.input, { color: theme.text }]}
            placeholder="Enter Password"
            placeholderTextColor={theme.textSecondary}
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={(text: string) => {
              setPassword(text);
              if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
            }}
            onFocus={() => setFocusedInput('password')}
            onBlur={() => setFocusedInput(null)}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <Pressable
            onPress={() => setShowPassword(!showPassword)}
            style={styles.inputActionBtn}
          >
            <SymbolView
              name={
                showPassword
                  ? { ios: 'eye.slash.fill', android: 'visibility_off', web: 'visibility_off' }
                  : { ios: 'eye.fill', android: 'visibility', web: 'visibility' }
              }
              size={20}
              tintColor={theme.textSecondary}
            />
          </Pressable>
        </View>
        {errors.password && (
          <ThemedText style={styles.errorText} type="small">
            {errors.password}
          </ThemedText>
        )}
      </View>

      {/* Remember Me & Forgot Password Helper Row */}
      <View style={styles.helperRow}>
        <Pressable
          style={styles.checkboxContainer}
          onPress={() => setRememberMe(!rememberMe)}
        >
          <SymbolView
            name={
              rememberMe
                ? { ios: 'checkmark.square.fill', android: 'check_box', web: 'check_box' }
                : { ios: 'square', android: 'check_box_outline_blank', web: 'check_box_outline_blank' }
            }
            size={22}
            tintColor={rememberMe ? brandAccent : theme.textSecondary}
          />
          <ThemedText style={styles.checkboxLabel} type="small">
            Remember Me
          </ThemedText>
        </Pressable>

        <Pressable style={styles.forgotBtn}>
          <ThemedText style={[styles.forgotText, { color: brandAccent }]} type="smallBold">
            Forgot Password?
          </ThemedText>
        </Pressable>
      </View>

      {/* Authenticate Submit Button */}
      <Pressable
        style={({ pressed }) => [
          styles.submitBtn,
          {
            backgroundColor: isLoading ? '#552828' : brandAccent,
            transform: [{ scale: pressed ? 0.98 : 1 }],
          },
        ]}
        onPress={handleValidationAndSubmit}
        disabled={isLoading}
      >
        {isLoading ? (
          <View style={styles.loadingBtnContent}>
            <ActivityIndicator size="small" color="#ffffff" style={styles.spinner} />
            <ThemedText style={styles.submitBtnText}>Signing In...</ThemedText>
          </View>
        ) : (
          <ThemedText style={styles.submitBtnText}>Authenticate Login</ThemedText>
        )}
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  successWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#6FBE44',
    marginTop: Spacing.three,
    marginBottom: Spacing.one,
  },
  successSubtitle: {
    textAlign: 'center',
  },
  loginTitle: {
    fontWeight: '700',
    marginBottom: Spacing.one,
    textAlign: 'center',
  },
  loginDesc: {
    marginBottom: Spacing.four,
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: Spacing.three,
    width: '100%',
  },
  inputLabel: {
    marginBottom: Spacing.two,
    letterSpacing: 0.2,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: Spacing.three,
    paddingHorizontal: Spacing.three,
    height: 52,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingLeft: Spacing.two,
    fontSize: 15,
    fontWeight: '500',
    ...Platform.select({
      web: {
        outlineStyle: 'none' as any,
      },
    }),
  },
  inputActionBtn: {
    padding: Spacing.one,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectorTextWrapper: {
    flex: 1,
    paddingLeft: Spacing.two,
  },
  selectorTextPlaceholder: {
    fontSize: 15,
    fontWeight: '500',
  },
  selectorTextSelected: {
    fontSize: 15,
    fontWeight: '600',
  },
  errorText: {
    color: '#E72829',
    marginTop: Spacing.one,
    paddingLeft: Spacing.one,
    fontWeight: '600',
  },
  helperRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.one,
    marginBottom: Spacing.four,
    width: '100%',
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkboxLabel: {
    paddingLeft: Spacing.two,
    fontWeight: '600',
  },
  forgotBtn: {
    paddingVertical: Spacing.one,
  },
  forgotText: {
    fontSize: 14,
  },
  submitBtn: {
    height: 52,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#773b3b',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
      },
      android: {
        elevation: 4,
      },
      web: {
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        boxShadow: '0px 4px 12px rgba(119, 59, 59, 0.2)',
      },
    }),
  },
  loadingBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    marginRight: Spacing.two,
  },
  submitBtnText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    ...Platform.select({
      web: {
        justifyContent: 'center',
        alignItems: 'center',
      },
    }),
  },
  modalCard: {
    borderTopLeftRadius: Spacing.four,
    borderTopRightRadius: Spacing.four,
    maxHeight: '80%',
    width: '100%',
    ...Platform.select({
      web: {
        borderRadius: Spacing.four,
        maxWidth: 500,
        height: 500,
        maxHeight: '90%',
      },
    }),
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.four,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontWeight: '700',
    marginBottom: Spacing.half,
  },
  modalCloseBtn: {
    padding: Spacing.one,
  },
  modalList: {
    padding: Spacing.four,
    gap: Spacing.three,
  },
  warehouseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1.5,
  },
  warehouseInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  warehouseIconBadge: {
    width: 38,
    height: 38,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.three,
  },
  warehouseDetails: {
    flex: 1,
    paddingRight: Spacing.two,
  },
  warehouseName: {
    fontSize: 14,
    fontWeight: '600',
  },
  warehouseLoc: {
    fontSize: 12,
    marginTop: Spacing.half,
  },
});

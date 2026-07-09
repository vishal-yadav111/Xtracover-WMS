import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  Animated,
} from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { Spacing, MaxContentWidth } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

// Import segregated UI sub-components
import LoginHeader from '@/app/features/authentication/components/loginheader';
import LoginForm from '@/app/features/authentication/components/loginform';
import SocialLogin from '@/app/features/authentication/components/sociallogin';
import LoginFooter from '@/app/features/authentication/components/loginfooter';

const AnimatedView = Animated.View as any;

export default function LoginScreen() {
  const theme = useTheme();

  // API Authentication State
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Entrance Animations state
  const headerAnim = useRef(new Animated.Value(0)).current;
  const formAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered entrance animation: Header slides in, then Form opens
    Animated.stagger(250, [
      Animated.timing(headerAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: Platform.OS !== 'web',
      }),
      Animated.timing(formAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: Platform.OS !== 'web',
      }),
    ]).start();
  }, []);

  // Authentication logic (called by LoginForm on validation success)
  const handleLoginSubmit = (data: any) => {
    setIsLoading(true);

    // Simulate login API call with selected parameters
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);

      // Reset success state after a delay (simulating navigation/redirect)
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  // SSO Login trigger
  const handleSSOPress = (provider: 'google' | 'microsoft' | 'okta') => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    }, 1200);
  };

  // Support link trigger
  const handleSupportPress = () => {
    // IT Support action handler
  };

  // Dynamic gradient background styling for the form body based on the current theme (light/dark)
  const formBgStyle = Platform.select({
    web: {
      backgroundImage: theme.text === '#ffffff'
        ? 'linear-gradient(180deg, rgba(119, 59, 59, 0.15) 0%, rgba(33, 34, 37, 0) 100%)' // Dark mode soft wine-red gradient
        : 'linear-gradient(180deg, rgba(119, 59, 59, 0.10) 0%, rgba(240, 240, 243, 0) 100%)', // Light mode soft wine-red gradient
    },
    default: {
      backgroundColor: theme.backgroundElement,
    },
  });

  return (
    <ThemedView style={[styles.screenContainer, { backgroundColor: theme.background }]}>
      {/* Soft gradient background overlay for Web */}
      <View style={styles.gradientOverlay} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.cardContainer, { backgroundColor: theme.backgroundElement }]}>

            {/* 1. Header Component with slide-down & fade animation */}
            <AnimatedView
              style={{
                opacity: headerAnim,
                transform: [
                  {
                    translateY: headerAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-40, 0],
                    }),
                  },
                ],
                zIndex: 2, // Stack above the form negative margin
              }}
            >
              <LoginHeader />
            </AnimatedView>

            {/* 2. Main Form Container with slide-up, fade animation, and soft background gradient */}
            <AnimatedView
              style={[
                styles.formContainer,
                formBgStyle,
                {
                  opacity: formAnim,
                  transform: [
                    {
                      translateY: formAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [40, 0],
                      }),
                    },
                  ],
                  zIndex: 1,
                },
              ]}
            >
              {/* 3. Login Form (self-contained inputs and validation logic) */}
              <LoginForm
                onSubmit={handleLoginSubmit}
                isLoading={isLoading}
                isSuccess={isSuccess}
              />

              {/* 4. Social SSO Login Section (only visible when not logged in successfully) */}
              {/* {!isSuccess && (
                <SocialLogin onSSOPress={handleSSOPress} />
              )} */}
            </AnimatedView>

            {/* 5. Themed footer */}
            <LoginFooter onSupportPress={handleSupportPress} />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    position: 'relative',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFill,
    ...Platform.select({
      web: {
        backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(119, 59, 59, 0.08) 0%, rgba(18, 18, 20, 0.05) 70%)',
      },
    }),
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.four,
    paddingHorizontal: Spacing.three,
  },
  cardContainer: {
    width: '100%',
    maxWidth: MaxContentWidth - 320, // Centered & elegant compact layout
    borderRadius: Spacing.four,
    overflow: 'hidden',
    ...Platform.select({
      ios: {
        shadowColor: '#000000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.12,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
      web: {
        boxShadow: '0px 16px 40px rgba(0, 0, 0, 0.06)',
      },
    }),
  },
  formContainer: {
    paddingVertical: Spacing.five,
    paddingHorizontal: Spacing.four,
    borderTopLeftRadius: 28, // Rounded top corners
    borderTopRightRadius: 28, // Rounded top corners
    marginTop: -24, // Pull up to overlap slanted header bottom
    overflow: 'hidden',
  },
});

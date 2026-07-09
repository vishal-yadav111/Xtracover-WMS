import * as React from 'react';
import {
  ViewProps,
  TextProps,
  TextInputProps,
  ScrollViewProps,
  ActivityIndicatorProps,
  ImageProps,
  ModalProps,
  KeyboardAvoidingViewProps,
  StyleProp,
  ViewStyle,
} from 'react-native';

declare module 'react-native' {
  interface View extends React.Component<ViewProps> {}
  interface Text extends React.Component<TextProps> {}
  interface TextInput extends React.Component<TextInputProps> {}
  interface ScrollView extends React.Component<ScrollViewProps> {}
  interface ActivityIndicator extends React.Component<ActivityIndicatorProps> {}
  interface Image extends React.Component<ImageProps> {}
  interface Modal extends React.Component<ModalProps> {}
  interface KeyboardAvoidingView extends React.Component<KeyboardAvoidingViewProps> {}

  interface FlatListProps<ItemT> {
    contentContainerStyle?: StyleProp<ViewStyle> | undefined;
  }
}

declare module '@react-native/assets-registry/registry';
declare module 'react-native/Libraries/Image/resolveAssetSource';
declare module 'react-native/Libraries/Image/AssetSourceResolver';
declare module 'invariant';

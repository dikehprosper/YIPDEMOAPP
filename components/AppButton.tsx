import React from "react";

// UI components
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";

// Button props definition
interface ButtonProps {
  title: string; // Button label
  onPress: () => void; // Click handler
  loading?: boolean; // Show loader instead of text
  disabled?: boolean; // Disable interaction
  style?: StyleProp<ViewStyle>; // Custom button styles
  textStyle?: any; // Custom text styles
}

// Reusable button component
export const AppButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  loading,
  disabled,
  style,
  textStyle,
}) => (
  <TouchableOpacity
    // Combine base, disabled, and custom styles
    style={[styles.button, disabled && styles.buttonDisabled, style]}
    onPress={onPress}
    // Disable when loading or explicitly disabled
    disabled={disabled || loading}
    activeOpacity={0.7} // Slight fade effect on press
  >
    {loading ? (
      // Show spinner when loading
      <ActivityIndicator color='#000' />
    ) : (
      // Show button text
      <Text style={textStyle}>{title}</Text>
    )}
  </TouchableOpacity>
);

// Styles
const styles = StyleSheet.create({
  button: {
    alignItems: "center",
  },

  // Reduced opacity when disabled
  buttonDisabled: {
    opacity: 0.7,
  },
});

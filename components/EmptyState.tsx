import React from "react";
import {View, Text, TouchableOpacity, StyleSheet} from "react-native";

// Icon
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

// Config
import {MAX_PRODUCTS} from "../context/ProductContext";

// Reusable button
import {AppButton} from "./AppButton";

// Empty state component (shown when no products exist)
export const EmptyState = ({onAdd}: {onAdd: () => void}) => (
  <View style={styles.emptyState}>
    {/* Icon */}
    <Text style={styles.emptyIcon}>
      <MaterialIcons
        name='production-quantity-limits'
        size={80}
        color='black'
      />
    </Text>

    {/* Title */}
    <Text style={styles.emptyTitle}>No products yet</Text>

    {/* Description */}
    <Text style={styles.emptySubtitle}>
      Add up to {MAX_PRODUCTS} products to your YipOnline store
    </Text>

    {/* Call-to-action button */}
    <AppButton
      title='Add First Product'
      onPress={onAdd}
      style={styles.emptyBtn}
      textStyle={styles.emptyBtnText}
    />
  </View>
);

// Styles
const styles = StyleSheet.create({
  // Centered empty state layout
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },

  // Icon spacing
  emptyIcon: {fontSize: 56, marginBottom: 16},

  // Title text
  emptyTitle: {
    color: "#000",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },

  // Subtitle / helper text
  emptySubtitle: {
    color: "#555",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },

  // Button styling
  emptyBtn: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 100,
  },

  emptyBtnText: {color: "#FFF", fontWeight: "700", fontSize: 15},
});

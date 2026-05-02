import React, {useMemo} from "react";
import {StyleSheet, View} from "react-native";

// Config
import {MAX_PRODUCTS} from "../context/ProductContext";

// Visual indicator for product slots usage
export const SlotIndicators = ({
  count,
  slotFilledStyle,
  slotEmptyStyle,
}: {
  count: number; // Number of filled slots
  slotFilledStyle: any; // Style for filled slots
  slotEmptyStyle: any; // Style for empty slots
}) => {
  // Create fixed number of slots based on MAX_PRODUCTS
  const slots = useMemo(() => Array.from({length: MAX_PRODUCTS}), []);

  return (
    <View style={styles.slotsRow}>
      {slots.map((_, i) => (
        <View
          key={i}
          // Apply filled or empty style based on index
          style={[styles.slot, i < count ? slotFilledStyle : slotEmptyStyle]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  // Horizontal row of slots
  slotsRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 8,
  },

  // Individual slot bar
  slot: {
    height: 4,
    flex: 1,
    borderRadius: 100,
  },

  // Default filled style (fallback)
  slotFilled: {backgroundColor: "#2A2A2A"},

  // Default empty style (fallback)
  slotEmpty: {backgroundColor: "#2A2A2A"},
});

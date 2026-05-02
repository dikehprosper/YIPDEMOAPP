// Navigation types
import {Product, RootStackParamList} from "@/app/utils/types";
import {useNavigation} from "@react-navigation/native";
import {NativeStackNavigationProp} from "@react-navigation/native-stack";

// React
import React, {useCallback} from "react";

// UI components
import {FlatList, StyleSheet, Text, View} from "react-native";
import {AppButton} from "../../../components/AppButton";
import {EmptyState} from "../../../components/EmptyState";
import {ProductCard} from "../../../components/ProductCard";
import {SlotIndicators} from "../../../components/SlotIndicators";

// Context
import {
  MAX_PRODUCTS,
  useProducts,
} from "../../../context/ProductContext";

// Typed navigation
type NavProp = NativeStackNavigationProp<RootStackParamList, "Home">;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();

  // Get products and limit state
  const {
    state: {products, isLimitReached},
  } = useProducts();

  // Navigate to add product (only if limit not reached)
  const handleAdd = useCallback(() => {
    if (!isLimitReached) {
      navigation.navigate("AddProduct");
    }
  }, [isLimitReached, navigation]);

  // Navigate to product detail
  const handlePress = useCallback(
    (id: string) => {
      navigation.navigate("ProductDetail", {
        productId: id,
      });
    },
    [navigation],
  );

  // Render each product card
  const renderItem = useCallback(
    ({item}: {item: Product}) => (
      <ProductCard item={item} onPress={() => handlePress(item.id)} />
    ),
    [handlePress],
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          {/* Branding / label */}
          <Text style={styles.eyebrow}>YIPONLINE</Text>

          {/* Screen title */}
          <Text style={styles.title}>My Products</Text>
        </View>

        {/* Add product button */}
        <AppButton
          title='+ Add'
          onPress={handleAdd}
          disabled={isLimitReached}
          style={styles.addBtn}
          textStyle={styles.addBtnText}
        />
      </View>

      {/* Slot usage tracker */}
      <View style={styles.tracker}>
        <SlotIndicators
          count={products.length}
          slotFilledStyle={styles.slotFilledStyle}
          slotEmptyStyle={styles.slotEmptyStyle}
        />

        {/* Slot count text */}
        <Text style={styles.trackerLabel}>
          {products.length}/{MAX_PRODUCTS} slots used
          {isLimitReached ? " · Limit reached" : ""}
        </Text>
      </View>

      {/* Content */}
      {products.length === 0 ? (
        // Empty state when no products exist
        <EmptyState onAdd={handleAdd} />
      ) : (
        // Product list
        <FlatList
          data={products}
          keyExtractor={(item) => item.id} // Unique key for each item
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {flex: 1, paddingTop: 10},

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 12,
  },

  // Small top label
  eyebrow: {
    fontSize: 11,
    color: "#2A2A2A",
    fontWeight: "700",
    letterSpacing: 2,
  },

  // Main title
  title: {
    fontSize: 28,
    color: "#000",
    fontWeight: "800",
    marginTop: 2,
  },

  // Add button style
  addBtn: {
    backgroundColor: "#2A2A2A",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 100,
  },

  addBtnDisabled: {
    backgroundColor: "#2A2A2A",
  },

  addBtnText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 14,
  },

  // Slot tracker container
  tracker: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },

  // (Unused locally but likely for SlotIndicators reference)
  slotsRow: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 8,
  },

  slot: {
    height: 4,
    flex: 1,
    borderRadius: 100,
  },

  slotFilled: {
    backgroundColor: "#2A2A2A",
  },

  slotEmpty: {
    backgroundColor: "#2a2a2a55",
  },

  // Slot count text
  trackerLabel: {
    color: "#666",
    fontSize: 12,
    fontWeight: "500",
  },

  // FlatList container spacing
  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    gap: 12,
  },

  // Card styles (used by ProductCard or fallback)
  card: {
    backgroundColor: "#141414",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E1E",
  },

  cardImage: {
    width: "100%",
    height: 180,
    backgroundColor: "#1A1A1A",
  },

  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },

  cardName: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
    marginRight: 12,
  },

  cardPrice: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "800",
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 14,
  },

  cardDate: {
    color: "#989696",
    fontSize: 12,
  },

  // Arrow icon container
  chevron: {
    width: 24,
    height: 24,
    borderRadius: 100,
    backgroundColor: "#0f0e0e",
    alignItems: "center",
    justifyContent: "center",
  },

  chevronText: {
    color: "#bdb7b7",
    fontSize: 16,
  },

  // Empty state layout
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
  },

  emptyIcon: {
    fontSize: 56,
    marginBottom: 16,
  },

  emptyTitle: {
    color: "#000",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 8,
  },

  emptySubtitle: {
    color: "#555",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 28,
  },

  emptyBtn: {
    backgroundColor: "#2A2A2A",
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 100,
  },

  emptyBtnText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },

  // Slot indicator styles passed as props
  slotFilledStyle: {
    backgroundColor: "#2A2A2A",
  },

  slotEmptyStyle: {
    backgroundColor: "#2A2A2A",
    opacity: 0.25,
  },
});

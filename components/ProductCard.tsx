import { Product } from "@/app/utils/types";
import React from "react";
import {
  Animated,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Individual product card component
function ProductCardComponent({
  item,
  onPress,
}: {
  item: Product;
  onPress: () => void;
}) {
  // Animated scale value for press feedback
  const scale = React.useMemo(() => new Animated.Value(1), []);

  // Shrink slightly on press in
  const animateIn = () =>
    Animated.spring(scale, {toValue: 0.97, useNativeDriver: true}).start();

  // Return to normal size on press out
  const animateOut = () =>
    Animated.spring(scale, {toValue: 1, useNativeDriver: true}).start();

  return (
    <Animated.View style={[styles.card, {transform: [{scale}]}]}>
      <TouchableOpacity
        activeOpacity={1}
        onPress={onPress}
        onPressIn={animateIn}
        onPressOut={animateOut}
      >
        {/* Product image */}
        <Image source={{uri: item.photoUri}} style={styles.cardImage} />

        {/* Name + price */}
        <View style={styles.cardBody}>
          <Text style={styles.cardName} numberOfLines={1}>
            {item.name}
          </Text>

          {/* Formatted price */}
          <Text style={styles.cardPrice}>₦{item.price.toLocaleString()}</Text>
        </View>

        {/* Footer (date + arrow) */}
        <View style={styles.cardFooter}>
          <Text style={styles.cardDate}>
            Added {new Date(item.createdAt).toLocaleDateString()}
          </Text>

          {/* Chevron indicator */}
          <View style={styles.chevron}>
            <Text style={styles.chevronText}>›</Text>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// Memoized to prevent unnecessary re-renders
export const ProductCard = React.memo(ProductCardComponent);
ProductCard.displayName = "ProductCard";

const styles = StyleSheet.create({
  // Card container
  card: {
    backgroundColor: "#141414",
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#1E1E1E",
  },

  // Product image
  cardImage: {width: "100%", height: 180, backgroundColor: "#1A1A1A"},

  // Body (name + price)
  cardBody: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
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

  cardPrice: {color: "#fff", fontSize: 16, fontWeight: "800"},

  // Footer (date + chevron)
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 14,
  },

  cardDate: {color: "#959191", fontSize: 12},

  // Chevron container
  chevron: {
    width: 24,
    height: 24,
    borderRadius: 100,
    backgroundColor: "#1E1E1E",
    alignItems: "center",
    justifyContent: "center",
  },

  chevronText: {color: "#959191", fontSize: 16, lineHeight: 22},
});

// Icons
import {MaterialIcons} from "@expo/vector-icons";

// Navigation
import {RouteProp, useNavigation, useRoute} from "@react-navigation/native";

// React
import React, {useCallback} from "react";

// UI
import {
  Alert,
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Components & context
import {AppButton} from "../../../components/AppButton";
import {useProducts} from "../../../context/ProductContext";
import {RootStackParamList} from "@/app/utils/types";

// Route typing
type DetailRoute = RouteProp<RootStackParamList, "ProductDetail">;

// Get screen width for responsive image
const {width} = Dimensions.get("window");

export default function ProductDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<DetailRoute>();

  // Product actions
  const {getProductById, removeProduct} = useProducts();

  // Fetch product using route param
  const product = getProductById(route.params.productId);

  // Handle product deletion with confirmation
  const handleDelete = useCallback(() => {
    Alert.alert(
      "Remove Product",
      `Are you sure you want to remove "${product?.name}"?`,
      [
        {text: "Cancel", style: "cancel"},
        {
          text: "Remove",
          style: "destructive",
          onPress: () => {
            removeProduct(route.params.productId);
            navigation.goBack();
          },
        },
      ],
    );
  }, [product, removeProduct, route.params.productId, navigation]);

  // Fallback if product is not found
  if (!product) {
    return (
      <View style={styles.container}>
        {/* Back button */}
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>
            <MaterialIcons name='arrow-back-ios' size={25} color='black' />{" "}
          </Text>
        </TouchableOpacity>

        {/* Not found message */}
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Product not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero image section */}
        <View style={styles.imageWrap}>
          <Image source={{uri: product.photoUri}} style={styles.hero} />

          {/* Back button overlay on image */}
          <TouchableOpacity
            style={styles.backOverlay}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backOverlayText}>
              {" "}
              <MaterialIcons name='arrow-back-ios' size={25} />{" "}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Product content */}
        <View style={styles.content}>
          {/* Name + price */}
          <View style={styles.nameRow}>
            <Text style={styles.name}>{product.name}</Text>

            {/* Price badge */}
            <View style={styles.priceBadge}>
              <Text style={styles.price}>
                ₦{product.price.toLocaleString()}
              </Text>
            </View>
          </View>

          {/* Metadata */}
          <View style={styles.metaRow}>
            {/* Date added */}
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>DATE ADDED</Text>
              <Text style={styles.metaValue}>
                {new Date(product.createdAt).toLocaleDateString("en-NG", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </Text>
            </View>

            {/* Product ID */}
            <View style={styles.metaItem2}>
              <Text style={styles.metaLabel}>PRODUCT ID</Text>
              <Text style={styles.metaValue}>
                {product.id.split("_")[1]}
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Footer actions */}
      <View style={styles.footer}>
        <AppButton
          title='Remove Product'
          onPress={handleDelete}
          style={styles.deleteBtn}
          textStyle={styles.buttonText}
        />
      </View>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: "#FFF"},

  // Top back button (fallback screen)
  backBtn: {
    padding: 20,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
  },

  backText: {color: "#000", fontSize: 17, fontWeight: "700"},

  // Not found layout
  notFound: {flex: 1, alignItems: "center", justifyContent: "center"},
  notFoundText: {color: "#000", fontSize: 24},

  // Image wrapper
  imageWrap: {position: "relative"},

  // Hero image
  hero: {width, height: 320, backgroundColor: "#141414"},

  // Back button overlay on image
  backOverlay: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 100,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center",
  },

  backOverlayText: {color: "#FFF", fontSize: 22, lineHeight: 30},

  // Main content container
  content: {padding: 24},

  // Name and price row
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 20,
  },

  name: {color: "#000", fontSize: 24, fontWeight: "800", flex: 1},

  // Price badge styling
  priceBadge: {
    backgroundColor: "#2a2a2a",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 100,
  },

  price: {color: "#FFF", fontSize: 16, fontWeight: "800"},

  // Metadata row
  metaRow: {
    flexDirection: "row",
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  metaItem: {flex: 1},

  metaItem2: {
    flex: 1,
    alignItems: "flex-end",
  },

  // Metadata labels
  metaLabel: {
    color: "#3b3939",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },

  // Metadata values
  metaValue: {color: "#706969ae", fontSize: 14, fontWeight: "500"},

  divider: {height: 1, backgroundColor: "#1e1e1e4c", marginBottom: 20},

  // Status indicator (currently unused)
  statusRow: {flexDirection: "row", alignItems: "center", gap: 8},

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 100,
    backgroundColor: "#4CAF50",
  },

  statusText: {color: "#4CAF50", fontSize: 13, fontWeight: "600"},

  // Footer container
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#1a1a1a11",
  },

  // Delete button
  deleteBtn: {
    borderWidth: 1,
    borderColor: "#413f3f6d",
    paddingVertical: 14,
    borderRadius: 100,
    backgroundColor: "#fff",
  },

  buttonText: {
    color: "#2a2a2a",
    fontWeight: 700,
    fontSize: 15,
  },

  deleteBtnText: {color: "#000", fontWeight: 700, fontSize: 15},
});
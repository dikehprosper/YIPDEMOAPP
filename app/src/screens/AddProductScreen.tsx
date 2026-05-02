// Icons
import {MaterialIcons} from "@expo/vector-icons";
import FontAwesome from "@expo/vector-icons/FontAwesome";

// Navigation
import {useNavigation} from "@react-navigation/native";

// Native features
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";

// React
import React, {useCallback, useMemo, useState} from "react";

// UI components
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Custom components & context
import {AppButton} from "../../../components/AppButton";
import {MAX_PRODUCTS, useProducts} from "../../../context/ProductContext";

export default function AddProductScreen() {
  const navigation = useNavigation();
  const {addProduct, state} = useProducts();

  // Form state
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // UI state
  const [loading, setLoading] = useState(false);
  const [focusedInput, setFocusedInput] = useState<"name" | "price" | null>(null);

  // Validation errors
  const [errors, setErrors] = useState<{
    name?: string;
    price?: string;
    photo?: string;
  }>({});

  // Calculate remaining product slots
  const remainingSlots = useMemo(
    () => MAX_PRODUCTS - state.products.length,
    [state.products.length],
  );

  // Pick image from gallery
  const pickImage = useCallback(async () => {
    const {status} = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission needed", "Allow access to photos to continue");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    // Save selected image
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setErrors((prev) => ({...prev, photo: undefined}));
    }
  }, []);

  // Take photo using camera
  const takePhoto = useCallback(async () => {
    const {status} = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Permission needed", "Allow camera access");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    // Save captured image
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setErrors((prev) => ({...prev, photo: undefined}));
    }
  }, []);

  // Prompt user to choose camera or gallery
  const handlePhotoPress = useCallback(() => {
    Alert.alert("Add Photo", "Choose source", [
      {text: "Camera", onPress: takePhoto},
      {text: "Gallery", onPress: pickImage},
      {text: "Cancel", style: "cancel"},
    ]);
  }, [pickImage, takePhoto]);

  // Validate form inputs
  const validate = useCallback(() => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Product name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    const parsedPrice = parseFloat(price.replace(/,/g, ""));

    if (!price.trim()) {
      newErrors.price = "Price is required";
    } else if (isNaN(parsedPrice) || parsedPrice <= 0) {
      newErrors.price = "Enter a valid price";
    }

    if (!photoUri) {
      newErrors.photo = "Please add a product photo";
    }

    setErrors(newErrors);

    // Return true if no validation errors
    return Object.keys(newErrors).length === 0;
  }, [name, price, photoUri]);

  // Handle form submission
  const handleSubmit = useCallback(async () => {
    if (!validate()) return;

    // Add haptic feedback on submit
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);

    try {
      const parsedPrice = parseFloat(price.replace(/,/g, ""));

      // Add product to context
      const success = addProduct({
        name: name.trim(),
        price: parsedPrice,
        photoUri: photoUri!,
      });

      // Navigate back if successful
      if (success) navigation.goBack();
    } finally {
      setLoading(false);
    }
  }, [validate, price, name, photoUri, addProduct, navigation]);

  // UI
  return (
    <View style={styles.container}>
      <KeyboardAvoidingView
        // Prevent keyboard from covering inputs
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{flex: 1}}
      >
        {/* Header */}
        <View style={styles.header}>
          {/* Back button */}
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>
              {" "}
              <MaterialIcons name='arrow-back-ios' size={25} />
            </Text>
          </TouchableOpacity>

          {/* Screen title */}
          <Text style={styles.headerTitle}>New Product</Text>

          {/* Remaining slots indicator */}
          <View style={styles.slotBadge}>
            <Text style={styles.slotBadgeText}>{remainingSlots} left</Text>
          </View>
        </View>

        <ScrollView
          // Ensures inputs work well with keyboard
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps='handled'
        >
          {/* Photo Picker */}
          <TouchableOpacity
            style={styles.photoPicker}
            onPress={handlePhotoPress}
          >
            {photoUri ? (
              <>
                {/* Selected image preview */}
                <Image source={{uri: photoUri}} style={styles.photoPreview} />

                {/* Overlay hint to change photo */}
                <View style={styles.photoOverlay}>
                  <Text style={styles.photoOverlayText}>Tap to change</Text>
                </View>
              </>
            ) : (
              // Placeholder when no image is selected
              <View style={styles.photoPlaceholder}>
                <Text style={styles.placeholderIcon}>
                  <FontAwesome name='camera' size={24} color='black' />
                </Text>
                <Text style={styles.placeholderTitle}>Add Photo</Text>
                <Text style={styles.placeholderSub}>Camera or gallery</Text>
              </View>
            )}
          </TouchableOpacity>

          {/* Photo error */}
          {errors.photo && <Text style={styles.errorText}>{errors.photo}</Text>}

          {/* Form Inputs */}
          <View style={styles.form}>
            {/* Product Name */}
            <View style={styles.field}>
              <Text style={styles.label}>Product Name</Text>
              <TextInput
                style={[
                  styles.input,
                  styles.inputOpacity,
                  // Highlight active input
                  focusedInput === "name" && styles.inputActive,
                  // Show error state
                  errors.name && styles.inputError,
                ]}
                placeholder='e.g. Handmade Bracelet'
                placeholderTextColor='#444'
                value={name}
                onFocus={() => setFocusedInput("name")}
                onBlur={() => setFocusedInput(null)}
                onChangeText={(v) => {
                  setName(v);
                  // Clear error when typing
                  setErrors((p) => ({...p, name: undefined}));
                }}
              />
              {/* Name error */}
              {errors.name && (
                <Text style={styles.errorText}>{errors.name}</Text>
              )}
            </View>

            {/* Price */}
            <View style={styles.field}>
              <Text style={styles.label}>Price (₦)</Text>
              <TextInput
                style={[
                  styles.input,
                  styles.inputOpacity,
                  focusedInput === "price" && styles.inputActive,
                  errors.price && styles.inputError,
                ]}
                placeholder='e.g. 5000'
                placeholderTextColor='#444'
                keyboardType='numeric'
                value={price}
                onFocus={() => setFocusedInput("price")}
                onBlur={() => setFocusedInput(null)}
                onChangeText={(v) => {
                  setPrice(v);
                  // Clear error when typing
                  setErrors((p) => ({...p, price: undefined}));
                }}
              />
              {/* Price error */}
              {errors.price && (
                <Text style={styles.errorText}>{errors.price}</Text>
              )}
            </View>
          </View>

          {/* Submit Button */}
          <AppButton
            title='Add Product'
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            style={styles.submitBtn}
            textStyle={styles.submitBtnText}
          />

          {/* Info hint */}
          <Text style={styles.hint}>
            You can add up to {MAX_PRODUCTS} products total
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: "#fff"},

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
  },

  backText: {color: "#2a2a2a", fontSize: 16},

  headerTitle: {color: "#000", fontSize: 18, fontWeight: "800"},

  // Badge showing remaining product slots
  slotBadge: {
    backgroundColor: "#1E1E1E",
    paddingHorizontal: 10,
    display: "flex",
    justifyContent: "center",
    borderRadius: 100,
  },

  slotBadgeText: {color: "#fff", fontSize: 12},

  scroll: {padding: 20},

  // Photo picker container
  photoPicker: {
    height: 220,
    borderRadius: 16,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#2A2A2A",
    justifyContent: "center",
    alignItems: "center",
    borderStyle: "dashed",
  },

  // Selected image preview
  photoPreview: {
    width: "100%",
    height: "100%",
    borderRadius: 16,
    resizeMode: "cover",
  },

  // Dark overlay on image
  photoOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.2)",
    borderRadius: 16,
  },

  photoOverlayText: {color: "#FFF", fontWeight: "700"},

  photoPlaceholder: {alignItems: "center"},

  placeholderIcon: {fontSize: 40},

  placeholderTitle: {
    color: "#000",
    fontWeight: "700",
    marginTop: 8,
  },

  placeholderSub: {color: "#555", fontSize: 12},

  form: {marginTop: 20, gap: 16},

  field: {gap: 6},

  label: {
    color: "#605c5c",
    fontSize: 12,
    fontWeight: "700",
  },

  // Input base style
  input: {
    backgroundColor: "#fff",
    color: "#000",
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#2a2a2a35",
  },

  // Slight transparency effect
  inputOpacity: {
    backgroundColor: "rgba(255,255,255,0.7)",
  },

  // Active input highlight
  inputActive: {
    borderColor: "#2a2a2a",
    borderWidth: 1,
  },

  // Error state styling
  inputError: {borderColor: "#FF4444"},

  errorText: {color: "#FF4444", fontSize: 12},

  // Submit button style
  submitBtn: {
    marginTop: 30,
    backgroundColor: "#2a2a2a",
    padding: 16,
    borderRadius: 100,
    alignItems: "center",
  },

  submitBtnLoading: {opacity: 0.7},

  submitBtnText: {color: "#FFF", fontWeight: "800"},

  // Bottom hint text
  hint: {
    color: "#444",
    textAlign: "center",
    marginTop: 16,
    fontSize: 12,
  },
});
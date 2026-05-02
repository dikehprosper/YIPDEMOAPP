// Navigation
import {createNativeStackNavigator} from "@react-navigation/native-stack";

// React
import React from "react";

// Global state provider
import {ProductProvider} from "../context/ProductContext";

// Screens
import AddProductScreen from "./src/screens/AddProductScreen";
import HomeScreen from "./src/screens/HomeScreen";
import ProductDetailScreen from "./src/screens/ProductDetailScreen";

// Navigation types
import {RootStackParamList} from "./utils/types";

// Create typed stack navigator
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    // Wrap entire app with product state provider
    <ProductProvider>
      <Stack.Navigator
        screenOptions={{
          // Hide default header (custom UI used instead)
          headerShown: false,

          // Screen transition animation
          animation: "slide_from_right",

          // Global background color
          contentStyle: {backgroundColor: "#FFF"},
        }}
      >
        {/* Main screen (entry point) */}
        <Stack.Screen name='Home' component={HomeScreen} />

        {/* Add new product screen */}
        <Stack.Screen name='AddProduct' component={AddProductScreen} />

        {/* Product details screen */}
        <Stack.Screen
          name='ProductDetail'
          component={ProductDetailScreen}
        />
      </Stack.Navigator>
    </ProductProvider>
  );
}
import {
  AddProductInput,
  Product,
  ProductAction,
  ProductContextType,
  ProductState,
} from "@/app/utils/types";
import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useReducer,
} from "react";
import { Alert } from "react-native";

// Max allowed products
export const MAX_PRODUCTS = 5;

// Initial state
const initialState: ProductState = {
  products: [],
  isLimitReached: false,
};

// Create context
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Generate unique product ID
const generateProductId = (): string => {
  return `product_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
};

// Check if product limit is reached
const calculateLimitStatus = (products: Product[]): boolean => {
  return products.length >= MAX_PRODUCTS;
};

// Alert when limit is reached
const showLimitReachedAlert = (): void => {
  Alert.alert(
    "🎉 Product Limit Reached!",
    `You've added all ${MAX_PRODUCTS} products. Remove one to add another.`,
    [
      {
        text: "Got it",
        style: "default",
      },
    ],
  );
};

// Reducer to manage product state
function productReducer(
  state: ProductState,
  action: ProductAction,
): ProductState {
  switch (action.type) {
    case "ADD_PRODUCT": {
      const updatedProducts = [...state.products, action.payload];

      return {
        products: updatedProducts,
        isLimitReached: calculateLimitStatus(updatedProducts),
      };
    }

    case "REMOVE_PRODUCT": {
      const updatedProducts = state.products.filter(
        (product) => product.id !== action.payload,
      );

      return {
        products: updatedProducts,
        isLimitReached: calculateLimitStatus(updatedProducts),
      };
    }

    case "UPDATE_PRODUCT": {
      const updatedProducts = state.products.map((product) =>
        product.id === action.payload.id ? action.payload : product,
      );

      return {
        products: updatedProducts,
        isLimitReached: calculateLimitStatus(updatedProducts),
      };
    }

    default:
      return state;
  }
}

// Provider props
interface ProductProviderProps {
  children: ReactNode;
}

// Context provider
export function ProductProvider({children}: ProductProviderProps) {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Add product with limit check
  const addProduct = useCallback(
    (productData: AddProductInput): boolean => {
      if (state.products.length >= MAX_PRODUCTS) {
        showLimitReachedAlert();
        return false;
      }

      const newProduct: Product = {
        ...productData,
        id: generateProductId(),
        createdAt: new Date().toISOString(),
      };

      dispatch({
        type: "ADD_PRODUCT",
        payload: newProduct,
      });

      const newCount = state.products.length + 1;

      // Show alert after reaching limit
      if (newCount >= MAX_PRODUCTS) {
        setTimeout(() => {
          showLimitReachedAlert();
        }, 400);
      }

      return true;
    },
    [state.products.length],
  );

  // Remove product
  const removeProduct = useCallback((productId: string) => {
    dispatch({
      type: "REMOVE_PRODUCT",
      payload: productId,
    });
  }, []);

  // Update product
  const updateProduct = useCallback((updatedProduct: Product) => {
    dispatch({
      type: "UPDATE_PRODUCT",
      payload: updatedProduct,
    });
  }, []);

  // Get product by ID
  const getProductById = useCallback(
    (productId: string): Product | undefined => {
      return state.products.find((product) => product.id === productId);
    },
    [state.products],
  );

  // Context value
  const value: ProductContextType = {
    state,
    addProduct,
    removeProduct,
    updateProduct,
    getProductById,
  };

  return (
    <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
  );
}

// Custom hook to use product context
export function useProducts(): ProductContextType {
  const context = useContext(ProductContext);

  // Ensure hook is used inside provider
  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }

  return context;
}

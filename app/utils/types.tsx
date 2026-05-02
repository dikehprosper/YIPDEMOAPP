export type RootStackParamList = {
  Home: undefined;
  AddProduct: undefined;
  ProductDetail: {productId: string};
};

// Product model
export interface Product {
  id: string;
  name: string;
  price: number;
  photoUri: string;
  createdAt: string;
}

// State shape
export interface ProductState {
  products: Product[];
  isLimitReached: boolean;
}

// Input for creating product (id & createdAt auto-generated)
export type AddProductInput = Omit<Product, "id" | "createdAt">;

// Context contract
export interface ProductContextType {
  state: ProductState;
  addProduct: (product: AddProductInput) => boolean;
  removeProduct: (id: string) => void;
  updateProduct: (product: Product) => void;
  getProductById: (id: string) => Product | undefined;
}

// Reducer actions
export type ProductAction =
  | {type: "ADD_PRODUCT"; payload: Product}
  | {type: "REMOVE_PRODUCT"; payload: string}
  | {type: "UPDATE_PRODUCT"; payload: Product};
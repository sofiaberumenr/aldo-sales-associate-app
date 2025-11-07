import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  image: string;
  sizes: Array<{ size: string; available: boolean }>;
  colors: string[];
  description: string;
}

export interface AppState {
  products: Product[];
  currentRecommendations: Product[];
  scannerActive: boolean;
  voiceListening: boolean;
  lastScanResult: string | null;
  customerPreferences: {
    preferredSizes: string[];
    preferredColors: string[];
    priceRange: { min: number; max: number };
  };
}

interface AppContextType {
  state: AppState;
  // Product management
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  updateProductAvailability: (productId: string, size: string, available: boolean) => void;
  
  // Recommendations
  setRecommendations: (products: Product[]) => void;
  clearRecommendations: () => void;
  
  // Scanner
  setScannerActive: (active: boolean) => void;
  setScanResult: (result: string) => void;
  
  // Voice
  setVoiceListening: (listening: boolean) => void;
  
  // Customer preferences
  updateCustomerPreferences: (preferences: Partial<AppState['customerPreferences']>) => void;
  
  // Bulk operations for agent
  bulkUpdateProducts: (products: Product[]) => void;
  resetToDefaults: () => void;
}

const defaultProducts: Product[] = [
  {
    id: "100003",
    name: "Figgy Boot",
    model: "FB-2847",
    price: 162,
    image: "https://cdn.shopify.com/s/files/1/0911/8842/9099/files/product_14183548_figgy_black_001-002-045_main_sq_gy.jpg",
    sizes: [
      { size: "6", available: true },
      { size: "6.5", available: true },
      { size: "7", available: false },
      { size: "7.5", available: true },
      { size: "8", available: true },
      { size: "8.5", available: false },
      { size: "9", available: true },
      { size: "9.5", available: true },
    ],
    colors: ["#000000", "#8B4513", "#4b3824", "#C41E3A"],
    description: "Pillow Walk, Ankle boot, Closed snip toe, Block heel, Zipper closure",
  },
  {
    id: "100004",
    name: "Anneliese Boot",
    model: "AB-1923",
    price: 182,
    image: "https://cdn.shopify.com/s/files/1/0911/8842/9099/files/product_14163432_anneliese_black_001-001-043_main_sq_gy.jpg",
    sizes: [
      { size: "6", available: true },
      { size: "6.5", available: false },
      { size: "7", available: true },
      { size: "7.5", available: true },
      { size: "8", available: true },
      { size: "8.5", available: true },
      { size: "9", available: false },
      { size: "9.5", available: true },
    ],
    colors: ["#000000", "#654321", "#8B4513", "#4A4A4A"],
    description: "Pillow Walk, Chelsea boot, Closed square toe, Lug sole, Slip on",
  },
  {
    id: "100005",
    name: "Norelle Boot",
    model: "NB-5612",
    price: 192,
    image: "https://cdn.shopify.com/s/files/1/0911/8842/9099/files/product_14163439_norelle_black_001-001-042_main_sq_gy.jpg",
    sizes: [
      { size: "6", available: true },
      { size: "6.5", available: true },
      { size: "7", available: true },
      { size: "7.5", available: true },
      { size: "8", available: false },
      { size: "8.5", available: true },
      { size: "9", available: true },
      { size: "9.5", available: true },
    ],
    colors: ["#8B4513", "#000000", "#4A4A4A", "#654321"],
    description: "Pillow Walk, Ankle boot, Closed snip toe, Block heel, Zipper closure.",
  },
  {
    id: "100006",
    name: "Marrgo Boot",
    model: "MB-3401",
    price: 129.99,
    image: "https://cdn.shopify.com/s/files/1/0911/8842/9099/files/product_13863343_marrgo_black_001-002-029_main_sq_gy.jpg",
    sizes: [
      { size: "6", available: false },
      { size: "6.5", available: true },
      { size: "7", available: true },
      { size: "7.5", available: true },
      { size: "8", available: true },
      { size: "8.5", available: true },
      { size: "9", available: true },
      { size: "9.5", available: false },
    ],
    colors: ["#8B4513", "#000000", "#4A4A4A", "#654321"],
    description: "Material: Smooth Synthetic, Block heel, Zipper closure.",
  },
];

const defaultState: AppState = {
  products: defaultProducts,
  currentRecommendations: [],
  scannerActive: false,
  voiceListening: false,
  lastScanResult: null,
  customerPreferences: {
    preferredSizes: ["7", "7.5", "8"],
    preferredColors: ["#000000", "#8B4513"],
    priceRange: { min: 50, max: 200 }
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);

  const updateProduct = (productId: string, updates: Partial<Product>) => {
    setState(prev => ({
      ...prev,
      products: prev.products.map(product =>
        product.id === productId ? { ...product, ...updates } : product
      )
    }));
  };

  const addProduct = (product: Product) => {
    setState(prev => ({
      ...prev,
      products: [...prev.products, product]
    }));
  };

  const removeProduct = (productId: string) => {
    setState(prev => ({
      ...prev,
      products: prev.products.filter(product => product.id !== productId)
    }));
  };

  const updateProductAvailability = (productId: string, size: string, available: boolean) => {
    setState(prev => ({
      ...prev,
      products: prev.products.map(product =>
        product.id === productId
          ? {
              ...product,
              sizes: product.sizes.map(s =>
                s.size === size ? { ...s, available } : s
              )
            }
          : product
      )
    }));
  };



  const setRecommendations = (products: Product[]) => {
    setState(prev => ({
      ...prev,
      currentRecommendations: products
    }));
  };

  const clearRecommendations = () => {
    setState(prev => ({
      ...prev,
      currentRecommendations: []
    }));
  };

  const setScannerActive = (active: boolean) => {
    setState(prev => ({
      ...prev,
      scannerActive: active
    }));
  };

  const setScanResult = (result: string) => {
    setState(prev => ({
      ...prev,
      lastScanResult: result
    }));
  };

  const setVoiceListening = (listening: boolean) => {
    setState(prev => ({
      ...prev,
      voiceListening: listening
    }));
  };

  const updateCustomerPreferences = (preferences: Partial<AppState['customerPreferences']>) => {
    setState(prev => ({
      ...prev,
      customerPreferences: {
        ...prev.customerPreferences,
        ...preferences
      }
    }));
  };

  const bulkUpdateProducts = (products: Product[]) => {
    setState(prev => ({
      ...prev,
      products
    }));
  };

  const resetToDefaults = () => {
    setState(defaultState);
  };

  return (
    <AppContext.Provider value={{
      state,
      updateProduct,
      addProduct,
      removeProduct,
      updateProductAvailability,
      setRecommendations,
      clearRecommendations,
      setScannerActive,
      setScanResult,
      setVoiceListening,
      updateCustomerPreferences,
      bulkUpdateProducts,
      resetToDefaults
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
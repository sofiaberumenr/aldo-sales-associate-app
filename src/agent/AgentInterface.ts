import { Product, AppState } from '../context/AppContext';

// Global interface for agent to interact with the app
export interface AgentInterface {
  // Product operations
  updateProduct: (productId: string, updates: Partial<Product>) => void;
  addProduct: (product: Product) => void;
  removeProduct: (productId: string) => void;
  updateProductAvailability: (productId: string, size: string, available: boolean) => void;
  getProducts: () => Product[];
  getProduct: (productId: string) => Product | undefined;
  
  // Recommendations
  setRecommendations: (products: Product[]) => void;
  clearRecommendations: () => void;
  getRecommendations: () => Product[];
  
  // Scanner operations
  setScannerActive: (active: boolean) => void;
  setScanResult: (result: string) => void;
  getScannerState: () => { active: boolean; lastResult: string | null };
  
  // Voice operations
  setVoiceListening: (listening: boolean) => void;
  getVoiceState: () => boolean;
  
  // Customer preferences
  updateCustomerPreferences: (preferences: Partial<AppState['customerPreferences']>) => void;
  getCustomerPreferences: () => AppState['customerPreferences'];
  
  // Bulk operations
  bulkUpdateProducts: (products: Product[]) => void;
  resetToDefaults: () => void;
  
  // State access
  getFullState: () => AppState;
  
  // Navigation helpers (to be connected to your navigation system)
  navigateToProduct: (productId: string) => void;
  navigateToRecommendations: () => void;
  navigateToScanner: () => void;
  navigateToVoice: () => void;
}

// Global agent interface instance
let agentInterface: AgentInterface | null = null;

export function initializeAgentInterface(implementation: AgentInterface) {
  agentInterface = implementation;
  
  // Expose to global window object for external agent access
  if (typeof window !== 'undefined') {
    (window as any).aldoAgent = agentInterface;
  }
}

export function getAgentInterface(): AgentInterface | null {
  return agentInterface;
}

// Helper functions for common agent operations
export const AgentHelpers = {
  // Find products by criteria
  findProductsByName: (name: string): Product[] => {
    if (!agentInterface) return [];
    return agentInterface.getProducts().filter(p => 
      p.name.toLowerCase().includes(name.toLowerCase())
    );
  },
  
  findProductsByPriceRange: (min: number, max: number): Product[] => {
    if (!agentInterface) return [];
    return agentInterface.getProducts().filter(p => 
      p.price >= min && p.price <= max
    );
  },
  
  findAvailableProductsInSize: (size: string): Product[] => {
    if (!agentInterface) return [];
    return agentInterface.getProducts().filter(p => 
      p.sizes.some(s => s.size === size && s.available)
    );
  },
  
  // Simulate product scanning
  simulateProductScan: (productId: string) => {
    if (!agentInterface) return;
    const product = agentInterface.getProduct(productId);
    if (product) {
      agentInterface.setScanResult(product.model);
      agentInterface.navigateToProduct(productId);
    }
  },
  
  // Generate smart recommendations based on customer preferences
  generateRecommendations: (baseProductId?: string) => {
    if (!agentInterface) return;
    
    const preferences = agentInterface.getCustomerPreferences();
    const products = agentInterface.getProducts();
    
    let recommendations = products.filter(p => {
      // Filter by price range
      if (p.price < preferences.priceRange.min || p.price > preferences.priceRange.max) {
        return false;
      }
      
      // Check if product has preferred sizes available
      const hasPreferredSize = p.sizes.some(s => 
        preferences.preferredSizes.includes(s.size) && s.available
      );
      
      // Check if product has preferred colors
      const hasPreferredColor = p.colors.some(color => 
        preferences.preferredColors.includes(color)
      );
      
      return hasPreferredSize || hasPreferredColor;
    });
    
    // If we have a base product, exclude it from recommendations
    if (baseProductId) {
      recommendations = recommendations.filter(p => p.id !== baseProductId);
    }
    
    // Limit to top 3 recommendations
    recommendations = recommendations.slice(0, 3);
    
    agentInterface.setRecommendations(recommendations);
    return recommendations;
  },
  
  // Update inventory based on sales
  processSale: (productId: string, size: string) => {
    if (!agentInterface) return;
    // Mark size as unavailable in current store
    agentInterface.updateProductAvailability(productId, size, false);
  },
  
  // Restock products
  restockProduct: (productId: string, sizes: string[]) => {
    if (!agentInterface) return;
    sizes.forEach(size => {
      agentInterface.updateProductAvailability(productId, size, true);
    });
  }
};

// Type definitions for agent communication
export interface AgentMessage {
  type: 'product_update' | 'recommendation_request' | 'inventory_check' | 'navigation' | 'scan_result';
  payload: any;
  timestamp: number;
}

export interface AgentResponse {
  success: boolean;
  data?: any;
  error?: string;
  timestamp: number;
}
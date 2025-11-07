# ALDO Sales Associate App - Agent Integration Guide

## Overview

The ALDO Sales Associate App now exposes a global interface that allows external agents to interact with and modify the app's data in real-time. All mock data is now dynamic and can be controlled through the `window.aldoAgent` interface.

## Accessing the Agent Interface

Once the app is running, the agent interface is available globally:

```javascript
// Access the agent interface
const agent = window.aldoAgent;
```

## Available Operations

### Product Management

#### Get All Products
```javascript
const products = agent.getProducts();
// Returns: Product[]
```

#### Get Single Product
```javascript
const product = agent.getProduct("1");
// Returns: Product | undefined
```

#### Update Product
```javascript
agent.updateProduct("1", {
  name: "New Product Name",
  price: 149.99,
  description: "Updated description"
});
```

#### Add New Product
```javascript
agent.addProduct({
  id: "5",
  name: "Summer Sandal",
  model: "SS-9876",
  price: 89.99,
  image: "https://example.com/image.jpg",
  sizes: [
    { size: "6", available: true },
    { size: "7", available: true },
    { size: "8", available: false }
  ],
  colors: ["#FF0000", "#00FF00", "#0000FF"],
  description: "Comfortable summer sandals"
});
```

#### Remove Product
```javascript
agent.removeProduct("4");
```

#### Update Product Availability
```javascript
// Mark size 7 as unavailable for product 1
agent.updateProductAvailability("1", "7", false);

// Mark size 8 as available for product 2
agent.updateProductAvailability("2", "8", true);
```

#### Bulk Update Products
```javascript
agent.bulkUpdateProducts([
  { id: "1", name: "Updated Product 1", price: 99.99, /* ... */ },
  { id: "2", name: "Updated Product 2", price: 119.99, /* ... */ }
]);
```

### Store Management

#### Get All Stores
```javascript
const stores = agent.getStores();
// Returns: Store[]
```

#### Get Store Availability for Product
```javascript
const availability = agent.getStoreAvailability("downtown", "1");
// Returns: Array<{ size: string; available: boolean }> | undefined
```

#### Update Store Availability
```javascript
agent.updateStoreAvailability("downtown", "1", [
  { size: "6", available: true },
  { size: "7", available: false },
  { size: "8", available: true }
]);
```

#### Add New Store
```javascript
agent.addStore({
  id: "newstore",
  name: "New Store Location",
  address: "999 New St",
  distance: "3.5 km",
  availability: {
    "1": [
      { size: "6", available: true },
      { size: "7", available: true }
    ]
  }
});
```

### Recommendations

#### Set Recommendations
```javascript
// Set specific products as recommendations
const recommendedProducts = agent.getProducts().slice(0, 3);
agent.setRecommendations(recommendedProducts);
```

#### Get Current Recommendations
```javascript
const recommendations = agent.getRecommendations();
```

#### Clear Recommendations
```javascript
agent.clearRecommendations();
```

### Scanner Operations

#### Set Scanner Active State
```javascript
agent.setScannerActive(true);  // Activate scanner
agent.setScannerActive(false); // Deactivate scanner
```

#### Set Scan Result
```javascript
agent.setScanResult("LX-2847"); // Set the scanned product model
```

#### Get Scanner State
```javascript
const scannerState = agent.getScannerState();
// Returns: { active: boolean, lastResult: string | null }
```

### Voice Assistant

#### Set Voice Listening State
```javascript
agent.setVoiceListening(true);  // Start listening
agent.setVoiceListening(false); // Stop listening
```

#### Get Voice State
```javascript
const isListening = agent.getVoiceState();
// Returns: boolean
```

### Customer Preferences

#### Update Customer Preferences
```javascript
agent.updateCustomerPreferences({
  preferredSizes: ["7", "7.5", "8"],
  preferredColors: ["#000000", "#8B4513"],
  priceRange: { min: 50, max: 200 }
});
```

#### Get Customer Preferences
```javascript
const preferences = agent.getCustomerPreferences();
// Returns: { preferredSizes: string[], preferredColors: string[], priceRange: { min: number, max: number } }
```

### Navigation

#### Navigate to Product Detail
```javascript
agent.navigateToProduct("2"); // Navigate to product with ID "2"
```

#### Navigate to Recommendations
```javascript
agent.navigateToRecommendations();
```

#### Navigate to Scanner
```javascript
agent.navigateToScanner();
```

#### Navigate to Voice Assistant
```javascript
agent.navigateToVoice();
```

### Utility Operations

#### Get Full App State
```javascript
const fullState = agent.getFullState();
// Returns complete app state including products, stores, recommendations, etc.
```

#### Reset to Default State
```javascript
agent.resetToDefaults();
// Resets all data to initial mock values
```

## Helper Functions

The app also includes helper functions for common operations. These are available via the AgentHelpers export:

```javascript
// In your agent code, you can import:
import { AgentHelpers } from './agent/AgentInterface';

// Find products by name
const heels = AgentHelpers.findProductsByName("heel");

// Find products by price range
const affordableProducts = AgentHelpers.findProductsByPriceRange(50, 150);

// Find available products in a specific size
const size7Products = AgentHelpers.findAvailableProductsInSize("7");

// Simulate a product scan
AgentHelpers.simulateProductScan("1");

// Generate smart recommendations
const recommendations = AgentHelpers.generateRecommendations("1");

// Process a sale (marks size as unavailable)
AgentHelpers.processSale("1", "7");

// Restock products
AgentHelpers.restockProduct("1", ["7", "8", "9"]);
```

## Example Agent Workflows

### Workflow 1: Customer Asks for Recommendations
```javascript
// 1. Update customer preferences based on conversation
agent.updateCustomerPreferences({
  preferredSizes: ["7", "7.5"],
  priceRange: { min: 100, max: 150 }
});

// 2. Generate and set recommendations
const products = agent.getProducts();
const filtered = products.filter(p => 
  p.price >= 100 && p.price <= 150 &&
  p.sizes.some(s => ["7", "7.5"].includes(s.size) && s.available)
);
agent.setRecommendations(filtered.slice(0, 3));

// 3. Navigate to recommendations screen
agent.navigateToRecommendations();
```

### Workflow 2: Scan Product and Check Availability
```javascript
// 1. Simulate scanning
agent.setScanResult("LX-2847");

// 2. Find the product
const products = agent.getProducts();
const scannedProduct = products.find(p => p.model === "LX-2847");

// 3. Navigate to product detail
if (scannedProduct) {
  agent.navigateToProduct(scannedProduct.id);
}

// 4. Check availability across stores
const stores = agent.getStores();
stores.forEach(store => {
  const availability = agent.getStoreAvailability(store.id, scannedProduct.id);
  console.log(`${store.name}:`, availability);
});
```

### Workflow 3: Update Inventory After Sale
```javascript
// 1. Process the sale
agent.updateProductAvailability("1", "7", false);

// 2. Update store availability
agent.updateStoreAvailability("current", "1", [
  { size: "6", available: true },
  { size: "7", available: false }, // Just sold
  { size: "8", available: true }
]);

// 3. Check if we need to recommend alternatives
const product = agent.getProduct("1");
const hasAvailableSizes = product.sizes.some(s => s.available);

if (!hasAvailableSizes) {
  // Recommend similar products
  const alternatives = agent.getProducts().filter(p => 
    p.id !== "1" && p.price >= product.price - 20 && p.price <= product.price + 20
  );
  agent.setRecommendations(alternatives.slice(0, 3));
}
```

### Workflow 4: Voice Command Processing
```javascript
// 1. Start listening
agent.setVoiceListening(true);

// 2. Process voice command (your agent's logic)
// "Show me black heels under $150"

// 3. Filter products based on command
const products = agent.getProducts();
const results = products.filter(p => 
  p.name.toLowerCase().includes("heel") &&
  p.colors.includes("#000000") &&
  p.price < 150
);

// 4. Set as recommendations
agent.setRecommendations(results);

// 5. Stop listening and navigate
agent.setVoiceListening(false);
agent.navigateToRecommendations();
```

## Data Types

### Product Type
```typescript
interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  image: string;
  sizes: Array<{ size: string; available: boolean }>;
  colors: string[]; // Hex color codes
  description: string;
}
```

### Store Type
```typescript
interface Store {
  id: string;
  name: string;
  address: string;
  distance: string;
  availability: Record<string, Array<{ size: string; available: boolean }>>;
}
```

### App State Type
```typescript
interface AppState {
  products: Product[];
  stores: Store[];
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
```

## Testing the Integration

Open the browser console and try these commands:

```javascript
// Check if agent is available
console.log(window.aldoAgent);

// Get all products
console.log(window.aldoAgent.getProducts());

// Update a product price
window.aldoAgent.updateProduct("1", { price: 99.99 });

// Navigate to a product
window.aldoAgent.navigateToProduct("2");

// Set recommendations
const products = window.aldoAgent.getProducts();
window.aldoAgent.setRecommendations(products.slice(0, 2));
window.aldoAgent.navigateToRecommendations();
```

## Notes for Agent Developers

1. **Real-time Updates**: All changes made through the agent interface update the UI immediately
2. **State Persistence**: State is maintained in React context and persists during the session
3. **Type Safety**: The interface is fully typed with TypeScript
4. **Error Handling**: Functions return undefined or empty arrays when data is not found
5. **Navigation**: Navigation functions change the screen but maintain the current state
6. **Console Logging**: The app logs "🤖 Agent interface initialized" when ready

## Next Steps

To integrate your agent:

1. Start the app: `npm run dev`
2. Open browser console
3. Access `window.aldoAgent`
4. Test operations manually
5. Connect your agent to use these functions
6. Build agent workflows using the examples above

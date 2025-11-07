# External Agent API Documentation

## Overview

The ALDO Sales Associate App communicates with your external AI agent via HTTP POST requests. The app sends structured JSON prompts and expects structured JSON responses that contain actionable instructions.

## API Endpoint

**Default:** `http://localhost:5000/agent`

You can change this in `AgentController.ts` constructor or set it when initializing:

```typescript
const controller = new AgentController('https://your-agent-api.com/endpoint');
```

## Request Format

### HTTP Request
```
POST /agent
Content-Type: application/json
```

### Request Body Structure

```typescript
interface AgentPrompt {
  type: 'user_interaction' | 'scan_result' | 'voice_input' | 'navigation' | 'general_query';
  context: {
    currentScreen: string;           // Current app screen
    selectedProduct?: Product;       // Currently selected product (if any)
    availableProducts: Product[];    // All available products
    customerPreferences: {           // Customer preferences
      preferredSizes: string[];
      preferredColors: string[];
      priceRange: { min: number; max: number };
    };
    storeInfo: Store[];             // Available stores
    timestamp: number;              // Request timestamp
  };
  userInput?: string;               // User text input (for voice/text)
  interaction?: {                   // UI interaction details
    element: string;                // Button/element ID
    action: string;                 // Action type (click, scan, etc.)
    data?: any;                     // Additional data
  };
}
```

### Example Request Bodies

#### 1. User Clicks "Ask Agent" Button
```json
{
  "type": "user_interaction",
  "context": {
    "currentScreen": "scanner",
    "availableProducts": [...],
    "customerPreferences": {
      "preferredSizes": ["7", "7.5", "8"],
      "preferredColors": ["#000000", "#8B4513"],
      "priceRange": { "min": 50, "max": 200 }
    },
    "storeInfo": [...],
    "timestamp": 1699123456789
  },
  "interaction": {
    "element": "ask_agent_button",
    "action": "click"
  }
}
```

#### 1b. User Clicks Product Detail Action Buttons

**Price Info Button:**
```json
{
  "type": "user_interaction",
  "context": {
    "currentScreen": "product",
    "selectedProduct": {...},
    "availableProducts": [...],
    "customerPreferences": {...},
    "storeInfo": [...],
    "timestamp": 1699123456789
  },
  "interaction": {
    "element": "price_info_button",
    "action": "click",
    "data": {
      "productId": "1",
      "currentPrice": 129.99,
      "productName": "Luxe Stiletto Heel"
    }
  }
}
```

**Size Guide Button:**
```json
{
  "type": "user_interaction",
  "context": {...},
  "interaction": {
    "element": "size_guide_button",
    "action": "click",
    "data": {
      "productId": "1",
      "availableSizes": [
        { "size": "7", "available": true },
        { "size": "8", "available": false }
      ],
      "selectedSize": "7"
    }
  }
}
```

**Style Info Button:**
```json
{
  "type": "user_interaction",
  "context": {...},
  "interaction": {
    "element": "style_info_button",
    "action": "click",
    "data": {
      "productId": "1",
      "colors": ["#000000", "#8B4513"],
      "selectedColor": "#000000",
      "description": "Elegant stiletto heels..."
    }
  }
}
```

**More Options Button:**
```json
{
  "type": "user_interaction",
  "context": {...},
  "interaction": {
    "element": "more_options_button",
    "action": "click",
    "data": {
      "productId": "1",
      "similarProducts": [
        { "id": "2", "name": "Classic Ankle Boot" },
        { "id": "3", "name": "Designer Sneaker Pro" }
      ]
    }
  }
}
```

#### 2. User Scans a Product
```json
{
  "type": "scan_result",
  "context": {
    "currentScreen": "scanner",
    "availableProducts": [...],
    "customerPreferences": {...},
    "storeInfo": [...],
    "timestamp": 1699123456789
  },
  "userInput": "LX-2847"
}
```

#### 3. Voice Input
```json
{
  "type": "voice_input",
  "context": {
    "currentScreen": "voice",
    "availableProducts": [...],
    "customerPreferences": {...},
    "storeInfo": [...],
    "timestamp": 1699123456789
  },
  "userInput": "Show me black heels under $150"
}
```

## Response Format

### Response Structure

```typescript
interface AgentResponse {
  success: boolean;
  actions: AgentAction[];
  message?: string;
  error?: string;
}

interface AgentAction {
  type: 'navigate' | 'updateProduct' | 'setRecommendations' | 'updateInventory' | 
        'addProduct' | 'updatePreferences' | 'showMessage' | 'activateScanner' | 
        'activateVoice' | 'createHold' | 'bulkUpdate';
  data: any;
}
```

### Available Action Types

#### 1. Navigation Actions

**Navigate to Product Detail**
```json
{
  "type": "navigate",
  "data": {
    "screen": "product",
    "productId": "2"
  }
}
```

**Navigate to Recommendations**
```json
{
  "type": "navigate",
  "data": {
    "screen": "recommendations"
  }
}
```

**Navigate to Voice Assistant**
```json
{
  "type": "navigate",
  "data": {
    "screen": "voice"
  }
}
```

**Navigate to Scanner**
```json
{
  "type": "navigate",
  "data": {
    "screen": "scanner"
  }
}
```

#### 2. Product Management Actions

**Update Product**
```json
{
  "type": "updateProduct",
  "data": {
    "productId": "1",
    "updates": {
      "name": "Updated Product Name",
      "price": 149.99,
      "description": "New description",
      "image": "https://new-image-url.com/image.jpg"
    }
  }
}
```

**Add New Product**
```json
{
  "type": "addProduct",
  "data": {
    "product": {
      "id": "new-product-id",
      "name": "New Product",
      "model": "NP-001",
      "price": 99.99,
      "image": "https://image-url.com/image.jpg",
      "sizes": [
        { "size": "7", "available": true },
        { "size": "8", "available": false }
      ],
      "colors": ["#000000", "#FFFFFF"],
      "description": "Product description"
    }
  }
}
```

**Update Inventory**
```json
{
  "type": "updateInventory",
  "data": {
    "productId": "1",
    "size": "7",
    "available": false
  }
}
```

#### 3. Recommendation Actions

**Set Recommendations**
```json
{
  "type": "setRecommendations",
  "data": {
    "products": [
      {
        "id": "1",
        "name": "Product 1",
        // ... full product object
      },
      {
        "id": "2",
        "name": "Product 2",
        // ... full product object
      }
    ]
  }
}
```

#### 4. Customer Preference Actions

**Update Customer Preferences**
```json
{
  "type": "updatePreferences",
  "data": {
    "preferences": {
      "preferredSizes": ["8", "8.5", "9"],
      "preferredColors": ["#FF0000", "#00FF00"],
      "priceRange": { "min": 100, "max": 300 }
    }
  }
}
```

#### 5. UI Control Actions

**Activate Scanner**
```json
{
  "type": "activateScanner",
  "data": {
    "active": true
  }
}
```

**Activate Voice Assistant**
```json
{
  "type": "activateVoice",
  "data": {
    "listening": true
  }
}
```

**Show Message**
```json
{
  "type": "showMessage",
  "data": {
    "message": "Here's what I found for you!"
  }
}
```

### Example Response Bodies

#### 1. Successful Product Search
```json
{
  "success": true,
  "actions": [
    {
      "type": "setRecommendations",
      "data": {
        "products": [
          {
            "id": "1",
            "name": "Luxe Stiletto Heel",
            "model": "LX-2847",
            "price": 129.99,
            "image": "https://...",
            "sizes": [...],
            "colors": [...],
            "description": "..."
          }
        ]
      }
    },
    {
      "type": "navigate",
      "data": {
        "screen": "recommendations"
      }
    },
    {
      "type": "showMessage",
      "data": {
        "message": "Found some great heels for you!"
      }
    }
  ],
  "message": "Search completed successfully"
}
```

#### 2. Product Scan Response
```json
{
  "success": true,
  "actions": [
    {
      "type": "navigate",
      "data": {
        "screen": "product",
        "productId": "1"
      }
    },
    {
      "type": "updateProduct",
      "data": {
        "productId": "1",
        "updates": {
          "description": "Recently scanned - Premium leather heel with elegant design"
        }
      }
    }
  ],
  "message": "Product found and loaded"
}
```

#### 3. Error Response
```json
{
  "success": false,
  "actions": [],
  "error": "Product not found in inventory"
}
```

## Data Types Reference

### Product Type
```typescript
interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  image: string;
  sizes: Array<{ size: string; available: boolean }>;
  colors: string[]; // Hex color codes like "#000000"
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

## Implementation Examples

### Python Flask Example

```python
from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/agent', methods=['POST'])
def handle_agent_request():
    prompt = request.json
    
    # Process the prompt
    if prompt['type'] == 'voice_input':
        user_input = prompt['userInput'].lower()
        
        if 'heel' in user_input:
            # Find heel products
            products = prompt['context']['availableProducts']
            heels = [p for p in products if 'heel' in p['name'].lower()]
            
            return jsonify({
                "success": True,
                "actions": [
                    {
                        "type": "setRecommendations",
                        "data": {"products": heels[:3]}
                    },
                    {
                        "type": "navigate",
                        "data": {"screen": "recommendations"}
                    }
                ],
                "message": "Found some beautiful heels!"
            })
    
    # Default response
    return jsonify({
        "success": True,
        "actions": [
            {
                "type": "showMessage",
                "data": {"message": "I'm here to help!"}
            }
        ]
    })

if __name__ == '__main__':
    app.run(port=5000)
```

### Node.js Express Example

```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.post('/agent', (req, res) => {
  const prompt = req.body;
  
  if (prompt.type === 'user_interaction' && 
      prompt.interaction?.element === 'ask_agent_button') {
    
    // Generate recommendations based on preferences
    const products = prompt.context.availableProducts;
    const prefs = prompt.context.customerPreferences;
    
    const recommendations = products.filter(p => 
      p.price >= prefs.priceRange.min && 
      p.price <= prefs.priceRange.max
    ).slice(0, 3);
    
    res.json({
      success: true,
      actions: [
        {
          type: 'setRecommendations',
          data: { products: recommendations }
        },
        {
          type: 'navigate',
          data: { screen: 'recommendations' }
        }
      ],
      message: 'Here are my recommendations!'
    });
  } else {
    res.json({
      success: true,
      actions: [
        {
          type: 'showMessage',
          data: { message: 'How can I help you today?' }
        }
      ]
    });
  }
});

app.listen(5000, () => {
  console.log('Agent API running on port 5000');
});
```

## Testing Your Integration

1. **Start your agent API** on `http://localhost:5000/agent`
2. **Start the ALDO app** with `npm run dev`
3. **Click the "Ask Agent" button** (floating button in bottom right)
4. **Check your agent logs** to see the incoming requests
5. **Verify the app responds** to your agent's actions

## Common Use Cases

### 1. Product Search
- User asks for "black heels under $150"
- Agent filters products and returns recommendations
- App navigates to recommendations screen

### 2. Inventory Management
- Agent detects low stock
- Updates product availability
- Suggests alternatives

### 3. Personalized Recommendations
- Agent analyzes customer preferences
- Generates tailored product suggestions
- Updates customer profile

### 4. Voice Commands
- User speaks to voice assistant
- Agent processes natural language
- Executes appropriate actions

### 5. Product Detail Action Buttons
On the product detail screen, there are 4 action buttons that trigger agent interactions:

**💰 Price Info Button (DollarSign icon)**
- User wants pricing information, comparisons, or deals
- Agent can explain value proposition, suggest price ranges, or offer alternatives

**📏 Size Guide Button (Ruler icon)**
- User needs sizing help or availability information
- Agent can provide size recommendations, check store availability, or suggest alternatives

**🎨 Style Info Button (Palette icon)**
- User wants styling advice or color information
- Agent can describe the style, suggest outfit pairings, or show similar styles

**➕ More Options Button (Plus icon)**
- User wants to see more products or alternatives
- Agent can show similar products, different styles, or complementary items

Each button sends rich context including the current product, selected size/color, and customer preferences to help the agent provide personalized responses.

## Error Handling

Always return proper error responses:

```json
{
  "success": false,
  "actions": [],
  "error": "Detailed error message"
}
```

The app will log errors and continue functioning with fallback behavior.

## Next Steps

1. Replace the mock responses in `AgentController.ts` with real API calls
2. Implement your agent logic using the examples above
3. Test with the "Ask Agent" button
4. Extend with additional action types as needed
5. Add authentication/security as required for production
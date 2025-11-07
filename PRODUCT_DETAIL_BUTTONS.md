# Product Detail Action Buttons - Agent Integration

## Overview

The Product Detail screen has 4 action buttons at the bottom that communicate with your external AI agent. Each button sends specific context about the product and user interaction, allowing your agent to provide intelligent, contextual responses.

## Button Layout

```
┌─────────────────────────────────────────────────┐
│                                                 │
│              Product Detail Screen              │
│                                                 │
└─────────────────────────────────────────────────┘
                      ↓
┌──────────────────────────────────────────────────┐
│  💰   📏   🎨   ➕              🎤               │
│ Price Size Style More         Voice             │
└──────────────────────────────────────────────────┘
```

## Button Details

### 1. 💰 Price Info Button (DollarSign Icon)

**Purpose:** Get pricing information, value comparisons, or deals

**Data Sent to Agent:**
```json
{
  "element": "price_info_button",
  "data": {
    "productId": "1",
    "currentPrice": 129.99,
    "productName": "Luxe Stiletto Heel"
  }
}
```

**Example Agent Responses:**
- Explain the value proposition
- Compare with similar products
- Suggest price ranges
- Offer promotions or discounts
- Explain pricing tiers

**Sample Response:**
```json
{
  "success": true,
  "actions": [
    {
      "type": "showMessage",
      "data": { 
        "message": "The Luxe Stiletto Heel is priced at $129.99. This is a competitive price for premium leather footwear. Would you like to see similar products in different price ranges?"
      }
    }
  ]
}
```

---

### 2. 📏 Size Guide Button (Ruler Icon)

**Purpose:** Get sizing help, fit recommendations, or availability

**Data Sent to Agent:**
```json
{
  "element": "size_guide_button",
  "data": {
    "productId": "1",
    "availableSizes": [
      { "size": "6", "available": true },
      { "size": "7", "available": false },
      { "size": "8", "available": true }
    ],
    "selectedSize": "7"
  }
}
```

**Example Agent Responses:**
- Provide size recommendations
- Check availability at other stores
- Suggest alternative sizes
- Explain fit characteristics
- Offer to hold a size

**Sample Response:**
```json
{
  "success": true,
  "actions": [
    {
      "type": "showMessage",
      "data": { 
        "message": "Available sizes: 6, 8, 9, 9.5. Size 7 is currently out of stock here, but I can check nearby stores. Would you like me to do that?"
      }
    }
  ]
}
```

---

### 3. 🎨 Style Info Button (Palette Icon)

**Purpose:** Get styling advice, color information, or outfit suggestions

**Data Sent to Agent:**
```json
{
  "element": "style_info_button",
  "data": {
    "productId": "1",
    "colors": ["#000000", "#8B4513", "#CD853F"],
    "selectedColor": "#000000",
    "description": "Elegant stiletto heels crafted from premium leather..."
  }
}
```

**Example Agent Responses:**
- Describe the style and aesthetic
- Suggest outfit pairings
- Explain color options
- Recommend occasions to wear
- Show complementary products

**Sample Response:**
```json
{
  "success": true,
  "actions": [
    {
      "type": "showMessage",
      "data": { 
        "message": "These elegant stiletto heels are perfect for formal occasions. The black color you've selected is versatile and pairs beautifully with evening wear or professional attire. Would you like to see matching accessories?"
      }
    }
  ]
}
```

---

### 4. ➕ More Options Button (Plus Icon)

**Purpose:** See more products, alternatives, or similar styles

**Data Sent to Agent:**
```json
{
  "element": "more_options_button",
  "data": {
    "productId": "1",
    "similarProducts": [
      { "id": "2", "name": "Classic Ankle Boot" },
      { "id": "3", "name": "Designer Sneaker Pro" }
    ]
  }
}
```

**Example Agent Responses:**
- Show similar products
- Display alternative styles
- Suggest complementary items
- Navigate to recommendations
- Filter by specific criteria

**Sample Response:**
```json
{
  "success": true,
  "actions": [
    {
      "type": "setRecommendations",
      "data": { 
        "products": [/* similar products */]
      }
    },
    {
      "type": "navigate",
      "data": { "screen": "recommendations" }
    },
    {
      "type": "showMessage",
      "data": { 
        "message": "Here are some similar styles you might love!"
      }
    }
  ]
}
```

---

## Implementation in Your Agent

### Python Example

```python
@app.route('/agent', methods=['POST'])
def handle_agent_request():
    prompt = request.json
    
    if prompt['type'] == 'user_interaction':
        element = prompt['interaction']['element']
        data = prompt['interaction']['data']
        
        if element == 'price_info_button':
            return jsonify({
                "success": True,
                "actions": [{
                    "type": "showMessage",
                    "data": {
                        "message": f"The {data['productName']} is priced at ${data['currentPrice']}. "
                                 f"This is excellent value for premium quality!"
                    }
                }]
            })
        
        elif element == 'size_guide_button':
            available = [s['size'] for s in data['availableSizes'] if s['available']]
            return jsonify({
                "success": True,
                "actions": [{
                    "type": "showMessage",
                    "data": {
                        "message": f"Available sizes: {', '.join(available)}. "
                                 f"Would you like me to check other stores?"
                    }
                }]
            })
        
        elif element == 'style_info_button':
            return jsonify({
                "success": True,
                "actions": [{
                    "type": "showMessage",
                    "data": {
                        "message": f"{data['description']} This style is available in "
                                 f"{len(data['colors'])} colors and pairs well with "
                                 f"both casual and formal outfits."
                    }
                }]
            })
        
        elif element == 'more_options_button':
            # Get similar products from context
            similar = prompt['context']['availableProducts'][:3]
            return jsonify({
                "success": True,
                "actions": [
                    {
                        "type": "setRecommendations",
                        "data": {"products": similar}
                    },
                    {
                        "type": "navigate",
                        "data": {"screen": "recommendations"}
                    }
                ]
            })
```

### Node.js Example

```javascript
app.post('/agent', (req, res) => {
  const { type, interaction, context } = req.body;
  
  if (type === 'user_interaction') {
    const { element, data } = interaction;
    
    switch (element) {
      case 'price_info_button':
        res.json({
          success: true,
          actions: [{
            type: 'showMessage',
            data: {
              message: `${data.productName} is priced at $${data.currentPrice}. Great value!`
            }
          }]
        });
        break;
      
      case 'size_guide_button':
        const available = data.availableSizes
          .filter(s => s.available)
          .map(s => s.size)
          .join(', ');
        
        res.json({
          success: true,
          actions: [{
            type: 'showMessage',
            data: {
              message: `Available sizes: ${available}. Need help finding your size?`
            }
          }]
        });
        break;
      
      case 'style_info_button':
        res.json({
          success: true,
          actions: [{
            type: 'showMessage',
            data: {
              message: `${data.description} Available in ${data.colors.length} colors!`
            }
          }]
        });
        break;
      
      case 'more_options_button':
        const similar = context.availableProducts.slice(0, 3);
        res.json({
          success: true,
          actions: [
            { type: 'setRecommendations', data: { products: similar } },
            { type: 'navigate', data: { screen: 'recommendations' } }
          ]
        });
        break;
    }
  }
});
```

## Testing the Buttons

1. **Start your agent server** (or use the test server)
2. **Start the ALDO app**
3. **Navigate to a product detail page**
4. **Click each action button** and observe:
   - Console logs showing the request
   - Agent response in server logs
   - UI updates based on agent actions

## Advanced Use Cases

### Dynamic Pricing
Agent can update product prices based on inventory, demand, or promotions:
```json
{
  "actions": [
    {
      "type": "updateProduct",
      "data": {
        "productId": "1",
        "updates": { "price": 99.99 }
      }
    },
    {
      "type": "showMessage",
      "data": { "message": "Special discount applied! Now $99.99" }
    }
  ]
}
```

### Smart Size Recommendations
Agent can analyze customer data and suggest best sizes:
```json
{
  "actions": [
    {
      "type": "updatePreferences",
      "data": {
        "preferences": { "preferredSizes": ["7", "7.5"] }
      }
    },
    {
      "type": "showMessage",
      "data": { "message": "Based on your profile, I recommend size 7.5" }
    }
  ]
}
```

### Style Personalization
Agent can curate recommendations based on style preferences:
```json
{
  "actions": [
    {
      "type": "setRecommendations",
      "data": { "products": [/* curated list */] }
    },
    {
      "type": "navigate",
      "data": { "screen": "recommendations" }
    }
  ]
}
```

## Tips for Your Agent

1. **Use the full context** - The agent receives all products, preferences, and store info
2. **Be conversational** - Messages should feel natural and helpful
3. **Suggest next actions** - Guide users through their shopping journey
4. **Personalize responses** - Use customer preferences to tailor recommendations
5. **Handle edge cases** - Check for out-of-stock, unavailable sizes, etc.
6. **Combine actions** - You can return multiple actions in one response
// Simple test server to demonstrate external agent integration
// Run with: node test-agent-server.js

const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // Allow requests from the React app

// Mock agent endpoint
app.post('/agent', (req, res) => {
  const prompt = req.body;
  console.log('🤖 Received prompt:', JSON.stringify(prompt, null, 2));
  
  let response = { success: true, actions: [], message: 'Default response' };
  
  try {
    // Handle different prompt types
    switch (prompt.type) {
      case 'user_interaction':
        if (prompt.interaction?.element === 'ask_agent_button') {
          // Generate smart recommendations
          const products = prompt.context.availableProducts || [];
          const prefs = prompt.context.customerPreferences || {};
          
          const affordable = products.filter(p => 
            p.price <= (prefs.priceRange?.max || 200)
          ).slice(0, 3);
          
          response = {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: affordable }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              },
              {
                type: 'showMessage',
                data: { message: 'Here are my top recommendations for you!' }
              }
            ],
            message: 'Generated personalized recommendations'
          };
        } else if (prompt.interaction?.element === 'scan_button') {
          response = {
            success: true,
            actions: [
              {
                type: 'activateScanner',
                data: { active: true }
              },
              {
                type: 'showMessage',
                data: { message: 'Scanner activated! Point at a barcode.' }
              }
            ],
            message: 'Scanner ready'
          };
        } else if (prompt.interaction?.element === 'voice_button') {
          response = {
            success: true,
            actions: [
              {
                type: 'navigate',
                data: { screen: 'voice' }
              },
              {
                type: 'activateVoice',
                data: { listening: true }
              }
            ],
            message: 'Voice assistant activated'
          };
        } else if (prompt.interaction?.element === 'price_info_button') {
          const productData = prompt.interaction.data;
          response = {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `The ${productData.productName} is priced at $${productData.currentPrice}. This is a great value for premium quality. I can also show you similar products in different price ranges if you'd like!` 
                }
              }
            ],
            message: 'Price information provided'
          };
        } else if (prompt.interaction?.element === 'size_guide_button') {
          const productData = prompt.interaction.data;
          const availableSizes = productData.availableSizes
            .filter(s => s.available)
            .map(s => s.size)
            .join(', ');
          
          response = {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `Available sizes: ${availableSizes}. For the perfect fit, I recommend trying the shoe in-store. Would you like me to check which nearby stores have your size in stock?` 
                }
              }
            ],
            message: 'Size guide provided'
          };
        } else if (prompt.interaction?.element === 'style_info_button') {
          const productData = prompt.interaction.data;
          response = {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `${productData.description} This versatile style is available in ${productData.colors.length} beautiful colors. The current selection pairs wonderfully with both casual and dressy outfits. Want to see similar styles?` 
                }
              }
            ],
            message: 'Style information provided'
          };
        } else if (prompt.interaction?.element === 'more_options_button') {
          const productData = prompt.interaction.data;
          const similarProducts = prompt.context.availableProducts
            .filter(p => p.id !== productData.productId)
            .slice(0, 3);
          
          response = {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: similarProducts }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              },
              {
                type: 'showMessage',
                data: { 
                  message: 'Here are some similar styles I think you\'ll love!' 
                }
              }
            ],
            message: 'More options provided'
          };
        }
        break;
        
      case 'voice_input':
        const input = (prompt.userInput || '').toLowerCase();
        const products = prompt.context.availableProducts || [];
        
        if (input.includes('heel') || input.includes('stiletto')) {
          const heels = products.filter(p => 
            p.name.toLowerCase().includes('heel')
          );
          
          response = {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: heels }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              }
            ],
            message: 'Found some beautiful heels for you!'
          };
        } else if (input.includes('cheap') || input.includes('affordable')) {
          const affordable = products
            .filter(p => p.price < 120)
            .sort((a, b) => a.price - b.price)
            .slice(0, 3);
          
          response = {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: affordable }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              }
            ],
            message: 'Here are our most affordable options!'
          };
        } else if (input.includes('boot')) {
          const boots = products.filter(p => 
            p.name.toLowerCase().includes('boot')
          );
          
          response = {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: boots }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              }
            ],
            message: 'Found some stylish boots!'
          };
        }
        break;
        
      case 'scan_result':
        // Simulate finding a product by model number
        const products2 = prompt.context.availableProducts || [];
        const scannedProduct = products2.find(p => 
          p.model === prompt.userInput
        );
        
        if (scannedProduct) {
          response = {
            success: true,
            actions: [
              {
                type: 'navigate',
                data: { screen: 'product', productId: scannedProduct.id }
              },
              {
                type: 'updateProduct',
                data: {
                  productId: scannedProduct.id,
                  updates: {
                    description: scannedProduct.description + ' (Recently scanned by agent)'
                  }
                }
              }
            ],
            message: `Found ${scannedProduct.name}!`
          };
        } else {
          response = {
            success: false,
            actions: [],
            error: 'Product not found in inventory'
          };
        }
        break;
        
      case 'general_query':
        response = {
          success: true,
          actions: [
            {
              type: 'showMessage',
              data: { message: 'I can help you find products, check availability, and make recommendations!' }
            }
          ],
          message: 'Ready to assist'
        };
        break;
    }
    
  } catch (error) {
    console.error('❌ Error processing prompt:', error);
    response = {
      success: false,
      actions: [],
      error: error.message
    };
  }
  
  console.log('📤 Sending response:', JSON.stringify(response, null, 2));
  res.json(response);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Agent API is running', timestamp: new Date().toISOString() });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🤖 Test Agent API running on http://localhost:${PORT}`);
  console.log('📡 Ready to receive requests from ALDO app');
  console.log('🧪 Test with: curl http://localhost:5000/health');
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down agent API...');
  process.exit(0);
});
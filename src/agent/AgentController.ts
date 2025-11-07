import { Product, AppState } from '../context/AppContext';

// Types for agent communication
export interface AgentPrompt {
  type: 'user_interaction' | 'scan_result' | 'voice_input' | 'navigation' | 'general_query';
  context: {
    currentScreen: string;
    selectedProduct?: Product;
    availableProducts: Product[];
    customerPreferences: AppState['customerPreferences'];
    timestamp: number;
  };
  userInput?: string;
  interaction?: {
    element: string; // e.g., "scan_button", "voice_button", "product_card"
    action: string;  // e.g., "click", "scan", "voice_command"
    data?: any;
  };
}

export interface AgentResponse {
  success: boolean;
  actions: AgentAction[];
  message?: string;
  error?: string;
}

export interface AgentAction {
  type: 'navigate' | 'updateProduct' | 'setRecommendations' | 'updateInventory' | 
        'addProduct' | 'updatePreferences' | 'showMessage' | 'activateScanner' | 
        'activateVoice' | 'createHold' | 'bulkUpdate';
  data: any;
}

export class AgentController {
  private apiEndpoint: string;
  private agentInterface: any;

  constructor(apiEndpoint: string = 'http://localhost:5000/agent') {
    this.apiEndpoint = apiEndpoint;
    this.agentInterface = null;
  }

  // Set the agent interface reference
  setAgentInterface(agentInterface: any) {
    this.agentInterface = agentInterface;
  }

  // Send prompt to external agent
  async sendPrompt(prompt: AgentPrompt): Promise<AgentResponse> {
    try {
      console.log('🤖 Sending prompt to agent:', prompt);

      let response: AgentResponse;
      
      try {
        // Try to use real API first
        const apiResponse = await fetch(this.apiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(prompt)
        });
        
        if (!apiResponse.ok) {
          throw new Error(`Agent API error: ${apiResponse.status}`);
        }
        
        response = await apiResponse.json();
        console.log('🌐 Real agent response:', response);
        
      } catch (apiError) {
        console.log('⚠️ Real API unavailable, using mock response');
        // Fallback to mock if real API is not available
        response = await this.mockAgentCall(prompt);
        console.log('🎭 Mock agent response:', response);
      }

      console.log('🤖 Processing agent response:', response);
      
      // Process the agent's response
      await this.processAgentResponse(response);
      
      return response;
    } catch (error) {
      console.error('❌ Agent communication error:', error);
      return {
        success: false,
        actions: [],
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  // Mock agent responses for testing - replace with real API
  private async mockAgentCall(prompt: AgentPrompt): Promise<AgentResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock responses based on prompt type
    switch (prompt.type) {
      case 'user_interaction':
        if (prompt.interaction?.element === 'scan_button') {
          return {
            success: true,
            actions: [
              {
                type: 'activateScanner',
                data: { active: true }
              },
              {
                type: 'showMessage',
                data: { message: 'Scanner activated. Point camera at barcode.' }
              }
            ],
            message: 'Scanner ready'
          };
        }
        
        if (prompt.interaction?.element === 'voice_button') {
          return {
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
        }

        if (prompt.interaction?.element === 'ask_agent_button') {
          // Generate smart recommendations based on current context
          const affordableProducts = prompt.context.availableProducts.filter(p => 
            p.price <= prompt.context.customerPreferences.priceRange.max
          );
          
          return {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: affordableProducts.slice(0, 3) }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              }
            ],
            message: 'Here are some recommendations based on your preferences'
          };
        }

        // Product Detail Action Buttons
        if (prompt.interaction?.element === 'price_info_button') {
          const productData = prompt.interaction.data;
          return {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `The ${productData.productName} is priced at $${productData.currentPrice}. This is a competitive price for premium quality footwear. Would you like to see similar products in different price ranges?` 
                }
              }
            ],
            message: 'Price information provided'
          };
        }

        if (prompt.interaction?.element === 'size_guide_button') {
          const productData = prompt.interaction.data;
          const availableSizesText = productData.availableSizes
            .filter((s: any) => s.available)
            .map((s: any) => s.size)
            .join(', ');
          
          return {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `Available sizes: ${availableSizesText}. For the best fit, I recommend trying on the shoe. Would you like me to check availability at nearby stores?` 
                }
              }
            ],
            message: 'Size guide information provided'
          };
        }

        if (prompt.interaction?.element === 'style_info_button') {
          const productData = prompt.interaction.data;
          return {
            success: true,
            actions: [
              {
                type: 'showMessage',
                data: { 
                  message: `${productData.description} This style is available in ${productData.colors.length} colors. The selected color complements both casual and formal outfits. Would you like to see similar styles?` 
                }
              }
            ],
            message: 'Style information provided'
          };
        }

        if (prompt.interaction?.element === 'more_options_button') {
          const productData = prompt.interaction.data;
          const similarProducts = prompt.context.availableProducts.filter(
            (p: any) => p.id !== productData.productId
          ).slice(0, 3);
          
          return {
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
                  message: 'Here are some similar styles you might like!' 
                }
              }
            ],
            message: 'More options provided'
          };
        }
        break;

      case 'scan_result':
        // Simulate finding a product by scan
        const scannedProduct = prompt.context.availableProducts.find(p => 
          p.model === prompt.userInput
        );
        
        if (scannedProduct) {
          return {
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
                    description: scannedProduct.description + ' (Recently scanned)' 
                  }
                }
              }
            ],
            message: `Found ${scannedProduct.name}!`
          };
        }
        break;

      case 'voice_input':
        // Process voice commands
        const input = prompt.userInput?.toLowerCase() || '';
        
        if (input.includes('heel') || input.includes('stiletto')) {
          const heels = prompt.context.availableProducts.filter(p => 
            p.name.toLowerCase().includes('heel')
          );
          
          return {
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
        }

        if (input.includes('cheap') || input.includes('affordable')) {
          const affordable = prompt.context.availableProducts
            .filter(p => p.price < 120)
            .sort((a, b) => a.price - b.price);
          
          return {
            success: true,
            actions: [
              {
                type: 'setRecommendations',
                data: { products: affordable.slice(0, 3) }
              },
              {
                type: 'navigate',
                data: { screen: 'recommendations' }
              }
            ],
            message: 'Here are our most affordable options!'
          };
        }
        break;

      case 'general_query':
        return {
          success: true,
          actions: [
            {
              type: 'showMessage',
              data: { message: 'I can help you find products, check availability, and make recommendations!' }
            }
          ],
          message: 'How can I assist you today?'
        };
    }

    // Default response
    return {
      success: true,
      actions: [
        {
          type: 'showMessage',
          data: { message: 'I understand. How else can I help?' }
        }
      ],
      message: 'Agent processed your request'
    };
  }

  // Process agent response and execute actions
  private async processAgentResponse(response: AgentResponse) {
    if (!response.success || !this.agentInterface) {
      console.error('Cannot process agent response:', response.error);
      return;
    }

    for (const action of response.actions) {
      try {
        await this.executeAction(action);
      } catch (error) {
        console.error('Error executing action:', action, error);
      }
    }
  }

  // Execute individual actions from agent
  private async executeAction(action: AgentAction) {
    console.log('🎯 Executing action:', action);

    switch (action.type) {
      case 'navigate':
        if (action.data.screen === 'product' && action.data.productId) {
          this.agentInterface.navigateToProduct(action.data.productId);
        } else if (action.data.screen === 'recommendations') {
          this.agentInterface.navigateToRecommendations();
        } else if (action.data.screen === 'voice') {
          this.agentInterface.navigateToVoice();
        } else if (action.data.screen === 'scanner') {
          this.agentInterface.navigateToScanner();
        }
        break;

      case 'updateProduct':
        this.agentInterface.updateProduct(action.data.productId, action.data.updates);
        break;

      case 'setRecommendations':
        this.agentInterface.setRecommendations(action.data.products);
        break;

      case 'updateInventory':
        this.agentInterface.updateProductAvailability(
          action.data.productId, 
          action.data.size, 
          action.data.available
        );
        break;

      case 'addProduct':
        this.agentInterface.addProduct(action.data.product);
        break;

      case 'updatePreferences':
        this.agentInterface.updateCustomerPreferences(action.data.preferences);
        break;

      case 'activateScanner':
        this.agentInterface.setScannerActive(action.data.active);
        break;

      case 'activateVoice':
        this.agentInterface.setVoiceListening(action.data.listening);
        break;

      case 'bulkUpdate':
        this.agentInterface.bulkUpdateProducts(action.data.products);
        break;

      case 'showMessage':
        // You can implement a toast/notification system here
        console.log('💬 Agent message:', action.data.message);
        break;

      default:
        console.warn('Unknown action type:', action.type);
    }
  }

  // Helper methods for common interactions
  async handleUserPrompt(userInput: string, context: any) {
    const prompt: AgentPrompt = {
      type: 'general_query',
      context,
      userInput
    };
    
    return await this.sendPrompt(prompt);
  }

  async handleButtonClick(buttonId: string, context: any) {
    const prompt: AgentPrompt = {
      type: 'user_interaction',
      context,
      interaction: {
        element: buttonId,
        action: 'click'
      }
    };
    
    return await this.sendPrompt(prompt);
  }

  async handleScanResult(scanData: string, context: any) {
    const prompt: AgentPrompt = {
      type: 'scan_result',
      context,
      userInput: scanData
    };
    
    return await this.sendPrompt(prompt);
  }

  async handleVoiceInput(voiceText: string, context: any) {
    const prompt: AgentPrompt = {
      type: 'voice_input',
      context,
      userInput: voiceText
    };
    
    return await this.sendPrompt(prompt);
  }
}

// Global agent controller instance
export const agentController = new AgentController();
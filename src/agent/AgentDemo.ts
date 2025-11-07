// Demo functions to test agent integration
// These can be called from the browser console to test functionality

export const AgentDemo = {
  // Test changing product images
  testImageChange: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Image Change...');
    
    const products = agent.getProducts();
    const firstProduct = products[0];
    const originalImage = firstProduct.image;
    
    console.log(`🖼️ Original image for ${firstProduct.name}:`, originalImage);
    
    // Navigate to the product first so we can see the change
    agent.navigateToProduct(firstProduct.id);
    console.log(`🧭 Navigated to ${firstProduct.name}`);
    
    // Change to a different shoe image after 2 seconds
    setTimeout(() => {
      const newImage = "https://images.unsplash.com/photo-1549298916-b41d501d3772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxlYXRoZXIlMjBzaG9lc3xlbnwxfHx8fDE3NjIxNDk0Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080";
      
      agent.updateProduct(firstProduct.id, { 
        image: newImage,
        name: "Updated by Agent - Premium Leather Shoe"
      });
      
      console.log(`🖼️ Changed image for ${firstProduct.name}`);
      console.log(`📝 Also updated name to show agent control`);
    }, 2000);
    
    // Change back to original after 5 seconds
    setTimeout(() => {
      agent.updateProduct(firstProduct.id, { 
        image: originalImage,
        name: firstProduct.name
      });
      console.log(`🔄 Restored original image and name`);
    }, 5000);
  },

  // Test basic product operations
  testProductOperations: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Product Operations...');
    
    // Get all products
    const products = agent.getProducts();
    console.log('📦 Current products:', products.length);
    
    // Update first product price
    const firstProduct = products[0];
    const originalPrice = firstProduct.price;
    agent.updateProduct(firstProduct.id, { price: 99.99 });
    console.log(`💰 Updated ${firstProduct.name} price: $${originalPrice} → $99.99`);
    
    // Add a new product
    agent.addProduct({
      id: "demo-product",
      name: "Agent Test Shoe",
      model: "AT-001",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      sizes: [
        { size: "7", available: true },
        { size: "8", available: true },
        { size: "9", available: false }
      ],
      colors: ["#FF0000", "#00FF00"],
      description: "A test product added by the agent"
    });
    console.log('➕ Added new product: Agent Test Shoe');
    
    // Check updated product count
    const updatedProducts = agent.getProducts();
    console.log('📦 Products after addition:', updatedProducts.length);
  },

  // Test inventory management
  testInventoryManagement: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Inventory Management...');
    
    const products = agent.getProducts();
    const testProduct = products[0];
    
    // Mark a size as unavailable
    agent.updateProductAvailability(testProduct.id, "7", false);
    console.log(`❌ Marked size 7 as unavailable for ${testProduct.name}`);
    
    // Mark it as available again
    setTimeout(() => {
      agent.updateProductAvailability(testProduct.id, "7", true);
      console.log(`✅ Marked size 7 as available again for ${testProduct.name}`);
    }, 2000);
  },

  // Test recommendations
  testRecommendations: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Recommendations...');
    
    const products = agent.getProducts();
    const recommendations = products.slice(0, 2);
    
    agent.setRecommendations(recommendations);
    console.log('🎯 Set recommendations:', recommendations.map(p => p.name));
    
    // Navigate to recommendations screen
    agent.navigateToRecommendations();
    console.log('🧭 Navigated to recommendations screen');
  },

  // Test customer preferences
  testCustomerPreferences: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Customer Preferences...');
    
    const currentPrefs = agent.getCustomerPreferences();
    console.log('👤 Current preferences:', currentPrefs);
    
    // Update preferences
    agent.updateCustomerPreferences({
      preferredSizes: ["8", "8.5", "9"],
      preferredColors: ["#000000", "#FFFFFF"],
      priceRange: { min: 80, max: 180 }
    });
    
    const updatedPrefs = agent.getCustomerPreferences();
    console.log('👤 Updated preferences:', updatedPrefs);
  },

  // Test scanner simulation
  testScanner: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Scanner...');
    
    // Activate scanner
    agent.setScannerActive(true);
    console.log('📱 Scanner activated');
    
    // Simulate scan result
    setTimeout(() => {
      agent.setScanResult("LX-2847");
      console.log('🔍 Scanned product: LX-2847');
      
      // Find and navigate to product
      const products = agent.getProducts();
      const scannedProduct = products.find(p => p.model === "LX-2847");
      if (scannedProduct) {
        agent.navigateToProduct(scannedProduct.id);
        console.log(`🧭 Navigated to ${scannedProduct.name}`);
      }
      
      agent.setScannerActive(false);
      console.log('📱 Scanner deactivated');
    }, 1500);
  },

  // Test voice assistant
  testVoiceAssistant: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    console.log('🧪 Testing Voice Assistant...');
    
    // Navigate to voice screen
    agent.navigateToVoice();
    console.log('🧭 Navigated to voice assistant');
    
    // Simulate listening
    setTimeout(() => {
      agent.setVoiceListening(true);
      console.log('🎤 Started listening...');
      
      setTimeout(() => {
        agent.setVoiceListening(false);
        console.log('🎤 Stopped listening');
        
        // Process mock voice command: "Show me heels under $150"
        const products = agent.getProducts();
        const heels = products.filter(p => 
          p.name.toLowerCase().includes('heel') && p.price < 150
        );
        
        if (heels.length > 0) {
          agent.setRecommendations(heels);
          agent.navigateToRecommendations();
          console.log(`🎯 Found ${heels.length} heels under $150`);
        }
      }, 3000);
    }, 1000);
  },

  // Quick test just for image change
  quickImageTest: () => {
    console.log('🖼️ Quick Image Change Test...');
    AgentDemo.testImageChange();
  },

  // Run all tests in sequence
  runAllTests: () => {
    console.log('🚀 Running all agent tests...');
    
    AgentDemo.testImageChange(); // Start with image test so it's visible
    
    setTimeout(() => AgentDemo.testProductOperations(), 6000);
    setTimeout(() => AgentDemo.testInventoryManagement(), 8000);
    setTimeout(() => AgentDemo.testCustomerPreferences(), 10000);
    setTimeout(() => AgentDemo.testRecommendations(), 12000);
    setTimeout(() => AgentDemo.testScanner(), 14000);
    setTimeout(() => AgentDemo.testVoiceAssistant(), 18000);
    
    console.log('✅ All tests scheduled. Check console for results.');
  },

  // Reset everything to defaults
  resetDemo: () => {
    const agent = (window as any).aldoAgent;
    if (!agent) {
      console.error('Agent not available');
      return;
    }

    agent.resetToDefaults();
    agent.navigateToScanner();
    console.log('🔄 Reset to defaults and returned to scanner');
  }
};

// Expose demo functions globally for easy testing
if (typeof window !== 'undefined') {
  (window as any).agentDemo = AgentDemo;
}
import { useState, useEffect } from "react";
import { LevelSelection } from "./components/LevelSelection";
import { ScannerScreen } from "./components/ScannerScreen";
import { Recommendations } from "./components/Recommendations";
import { SimilarProducts } from "./components/SimilarProducts";
import { VoiceAssistant } from "./components/VoiceAssistant";
import { HoldOrder } from "./components/HoldOrder";
import { SuccessScreen } from "./components/SuccessScreen";
import { useAppContext } from "./context/AppContext";
import { initializeAgentInterface, AgentInterface } from "./agent/AgentInterface";
import { agentController } from "./agent/AgentController";
import { FloatingAskAgentButton } from "./components/AskAgentButton";
import "./agent/AgentDemo"; // Import demo functions

type Screen = "level" | "scanner" | "recommendations" | "similar" | "voice" | "hold" | "success";

export default function App() {
  const { state, ...contextActions } = useAppContext();
  const [currentScreen, setCurrentScreen] = useState<Screen>("recommendations");
  const [selectedLevel, setSelectedLevel] = useState<"onboarding" | "apprentice" | "master" | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string>("100005");
  const [holdOrderData, setHoldOrderData] = useState<{
    storeId: string;
    storeName: string;
    size: string;
    color: string;
  } | null>(null);

  // Initialize agent interface on mount
  useEffect(() => {
    const agentInterface: AgentInterface = {
      // Product operations
      updateProduct: contextActions.updateProduct,
      addProduct: contextActions.addProduct,
      removeProduct: contextActions.removeProduct,
      updateProductAvailability: contextActions.updateProductAvailability,
      getProducts: () => state.products,
      getProduct: (productId: string) => state.products.find(p => p.id === productId),
      
      // Recommendations
      setRecommendations: contextActions.setRecommendations,
      clearRecommendations: contextActions.clearRecommendations,
      getRecommendations: () => state.currentRecommendations,
      
      // Scanner operations
      setScannerActive: contextActions.setScannerActive,
      setScanResult: contextActions.setScanResult,
      getScannerState: () => ({
        active: state.scannerActive,
        lastResult: state.lastScanResult
      }),
      
      // Voice operations
      setVoiceListening: contextActions.setVoiceListening,
      getVoiceState: () => state.voiceListening,
      
      // Customer preferences
      updateCustomerPreferences: contextActions.updateCustomerPreferences,
      getCustomerPreferences: () => state.customerPreferences,
      
      // Bulk operations
      bulkUpdateProducts: contextActions.bulkUpdateProducts,
      resetToDefaults: contextActions.resetToDefaults,
      
      // State access
      getFullState: () => state,
      
      // Navigation helpers
      navigateToProduct: (productId: string) => {
        setSelectedProductId(productId);
        setCurrentScreen("product");
      },
      navigateToRecommendations: () => {
        setCurrentScreen("recommendations");
      },
      navigateToScanner: () => {
        setCurrentScreen("scanner");
      },
      navigateToVoice: () => {
        setCurrentScreen("voice");
      }
    };
    
    initializeAgentInterface(agentInterface);
    
    // Connect the agent controller to the interface
    agentController.setAgentInterface(agentInterface);
    
    console.log('🤖 Agent interface initialized. Access via window.aldoAgent');
    console.log('🎯 External agent controller ready. Use "Ask Agent" button to test');
    console.log('🧪 Demo functions available via window.agentDemo');
    console.log('📖 Try clicking the "Ask Agent" button in the bottom right');
  }, [state, contextActions]);

  const selectedProduct = state.products.find((p) => p.id === selectedProductId);
  const similarProducts = state.products.filter((p) => p.id !== selectedProductId);

  const handleScan = () => {
    // Simulate scanning a product - go to recommendations
    setSelectedProductId("100005");
    setCurrentScreen("recommendations");
  };

  const handleBackToScanner = () => {
    setCurrentScreen("scanner");
  };

  const handleShowSimilar = () => {
    setCurrentScreen("similar");
  };

  const handleBackToProduct = () => {
    setCurrentScreen("recommendations");
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentScreen("recommendations");
  };

  const handleVoiceAssistant = () => {
    setCurrentScreen("voice");
  };

  const handleBackFromVoice = () => {
    setCurrentScreen("scanner");
  };

  const handleRecommendation = () => {
    // Navigate to recommendations screen with first product
    setSelectedProductId("100005");
    setCurrentScreen("recommendations");
  };





  const handleBackFromHold = () => {
    setCurrentScreen("recommendations");
  };

  const handleBackFromRecommendations = () => {
    setCurrentScreen("scanner");
  };

  const handleCreateHold = () => {
    // Default to first available size and color
    const firstAvailableSize = selectedProduct?.sizes.find(s => s.available)?.size || "7";
    const color = selectedProduct?.colors[0] || "#000000";
    setHoldOrderData({ 
      storeId: "current", 
      storeName: "Current Store", 
      size: firstAvailableSize, 
      color 
    });
    setCurrentScreen("hold");
  };

  const handleConfirmHold = (size: string, color: string) => {
    // Direct hold from product detail - use current store as default
    setHoldOrderData({ 
      storeId: "current", 
      storeName: "Current Store", 
      size, 
      color 
    });
    setCurrentScreen("hold");
  };

  const handleLevelSelect = (level: "onboarding" | "apprentice" | "master") => {
    setSelectedLevel(level);
    setCurrentScreen("scanner");
  };

  const handleConfirmHoldOrder = () => {
    setCurrentScreen("success");
  };

  const handleEndInteraction = () => {
    // Reset to level selection
    setCurrentScreen("level");
    setSelectedLevel(null);
    setHoldOrderData(null);
  };

  return (
    <div className="max-w-md mx-auto bg-background relative">
      {currentScreen === "level" && (
        <LevelSelection onLevelSelect={handleLevelSelect} />
      )}

      {currentScreen === "scanner" && (
        <ScannerScreen
          onScan={handleScan}
          onVoiceAssistant={handleVoiceAssistant}
        />
      )}
      
      {currentScreen === "recommendations" && selectedProduct && (
        <Recommendations
          product={selectedProduct}
          similarProducts={similarProducts}
          onBack={handleBackFromRecommendations}
          onProductSelect={handleSelectProduct}
          onVoiceAssistant={handleVoiceAssistant}
          onCreateHold={handleCreateHold}
        />
      )}
      
      {currentScreen === "similar" && (
        <SimilarProducts
          products={similarProducts}
          onBack={handleBackToProduct}
          onProductSelect={handleSelectProduct}
          onVoiceAssistant={handleVoiceAssistant}
        />
      )}

      {currentScreen === "voice" && (
        <VoiceAssistant
          onBack={handleBackFromVoice}
          onRecommendation={handleRecommendation}
        />
      )}

      {currentScreen === "hold" && selectedProduct && holdOrderData && (
        <HoldOrder
          product={selectedProduct}
          selectedSize={holdOrderData.size}
          selectedColor={holdOrderData.color}
          onBack={handleBackFromHold}
          onVoiceAssistant={handleVoiceAssistant}
          onConfirmHoldOrder={handleConfirmHoldOrder}
        />
      )}

      {currentScreen === "success" && (
        <SuccessScreen onEndInteraction={handleEndInteraction} />
      )}

      {/* Floating Ask Agent Button - available on all screens except level selection */}
      {currentScreen !== "level" && (
        <FloatingAskAgentButton 
          currentScreen={currentScreen}
          selectedProductId={selectedProductId}
        />
      )}
    </div>
  );
}

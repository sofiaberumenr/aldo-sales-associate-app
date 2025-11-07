import { useState } from 'react';
import { Bot, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { agentController } from '../agent/AgentController';

interface AskAgentButtonProps {
  currentScreen: string;
  selectedProductId?: string;
  className?: string;
}

export function AskAgentButton({ currentScreen, selectedProductId, className = '' }: AskAgentButtonProps) {
  const { state } = useAppContext();
  const [isLoading, setIsLoading] = useState(false);

  const handleAskAgent = async () => {
    setIsLoading(true);
    
    try {
      // Prepare context for the agent
      const context = {
        currentScreen,
        selectedProduct: selectedProductId ? state.products.find(p => p.id === selectedProductId) : undefined,
        availableProducts: state.products,
        customerPreferences: state.customerPreferences,
        timestamp: Date.now()
      };

      // Send request to agent
      await agentController.handleButtonClick('ask_agent_button', context);
      
    } catch (error) {
      console.error('Error communicating with agent:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.button
      onClick={handleAskAgent}
      disabled={isLoading}
      className={`
        flex items-center gap-2 px-4 py-2 bg-[#FFC300] text-[#464646] 
        rounded-lg font-medium hover:bg-[#FFC300]/90 transition-all
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Bot className="w-4 h-4" />
      )}
      {isLoading ? 'Asking Agent...' : 'Ask Agent'}
    </motion.button>
  );
}

// Floating Ask Agent Button for global access
export function FloatingAskAgentButton({ currentScreen, selectedProductId }: AskAgentButtonProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 right-6 z-50"
    >
      <AskAgentButton 
        currentScreen={currentScreen}
        selectedProductId={selectedProductId}
        className="shadow-lg"
      />
    </motion.div>
  );
}
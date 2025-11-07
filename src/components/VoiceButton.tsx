import { Mic, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";

interface VoiceButtonProps {
  onPress: () => void;
}

export function VoiceButton({ onPress }: VoiceButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
      >
        <button
          onClick={handleOpen}
          className="w-16 h-16 rounded-full bg-[#FFC300] shadow-lg flex items-center justify-center hover:bg-[#FFC300]/90 transition-all active:scale-95"
        >
          <Mic className="w-6 h-6 text-[#464646]" />
        </button>
      </motion.div>

      {/* Voice Assistant Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[100] flex flex-col"
          >
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 pb-4 flex items-center justify-between"
            >
              <div>
                <h1 className="text-primary">ALDO</h1>
                <p className="text-muted-foreground mt-1">Voice Assistant</p>
              </div>
              <button
                onClick={handleClose}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>

            {/* Main Content - Microphone and Sound Wave */}
            <div className="flex-1 flex flex-col items-center justify-center px-6">
              {/* Microphone Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="relative mb-16"
              >
                {/* Pulsing background */}
                <motion.div
                  animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.1, 0.3],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0 bg-[#FFC300] rounded-full blur-2xl"
                  style={{ width: 120, height: 120, left: -10, top: -10 }}
                />

                {/* Microphone */}
                <div className="relative z-10 w-24 h-24 bg-[#FFC300] rounded-full flex items-center justify-center">
                  <Mic className="w-12 h-12 text-[#464646]" />
                </div>
              </motion.div>

              {/* Sound Wave Animation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-center gap-2"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: [20, 60, 20],
                    }}
                    transition={{
                      duration: 1,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1,
                    }}
                    className="w-1.5 bg-[#464646] rounded-full"
                    style={{ height: 20 }}
                  />
                ))}
              </motion.div>

              {/* Listening Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-muted-foreground mt-8 text-center"
              >
                I'm listening
              </motion.p>
            </div>

            {/* Bottom spacing */}
            <div className="h-24" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

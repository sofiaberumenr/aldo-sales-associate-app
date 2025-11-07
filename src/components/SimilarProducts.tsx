import { ArrowLeft, ChevronRight } from "lucide-react";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { VoiceButton } from "./VoiceButton";

interface SimilarProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
}

interface SimilarProductsProps {
  products: SimilarProduct[];
  onBack: () => void;
  onProductSelect: (productId: string) => void;
  onVoiceAssistant: () => void;
}

export function SimilarProducts({
  products,
  onBack,
  onProductSelect,
  onVoiceAssistant,
}: SimilarProductsProps) {
  return (
    <div className="h-screen bg-white flex flex-col relative">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between p-6 pb-4 bg-white border-b border-border"
      >
        <button
          onClick={onBack}
          className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h2 className="text-primary">Similar Products</h2>
        <div className="w-10" />
      </motion.div>

      {/* Products Grid */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4">
          {products.map((product, index) => (
            <motion.button
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onProductSelect(product.id)}
              className="bg-white rounded-[8px] overflow-hidden border border-gray-200 hover:border-accent/50 transition-all group shadow-sm hover:shadow-md"
            >
              <div className="aspect-square bg-gray-100 relative overflow-hidden">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <span className="text-white px-3 py-1 bg-black/70 rounded-full">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4 text-left">
                <h4 className="text-primary mb-1 line-clamp-2">{product.name}</h4>
                <p className="text-primary">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-1 text-accent mt-2">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <VoiceButton onPress={onVoiceAssistant} />
    </div>
  );
}

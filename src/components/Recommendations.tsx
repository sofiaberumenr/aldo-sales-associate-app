import svgPaths from "../imports/svg-wn2l1ru2h3";
import { useAppContext } from "../context/AppContext";
import { agentController } from "../agent/AgentController";

interface Product {
  id: string;
  name: string;
  model: string;
  price: number;
  image: string;
  sizes: { size: string; available: boolean }[];
  colors: string[];
  description: string;
}

interface RecommendationsProps {
  product: Product;
  similarProducts?: Product[];
  onBack: () => void;
  onProductSelect?: (productId: string) => void;
  onVoiceAssistant: () => void;
  onCreateHold?: () => void;
}

export function Recommendations({
  product,
  similarProducts = [],
  onBack,
  onProductSelect,
  onVoiceAssistant,
  onCreateHold,
}: RecommendationsProps) {
  const { state } = useAppContext();

  // Helper to create agent context
  const getAgentContext = () => ({
    currentScreen: 'recommendations',
    selectedProduct: product,
    availableProducts: state.products,
    customerPreferences: state.customerPreferences,
    timestamp: Date.now()
  });

  // Action button handlers that communicate with agent
  const handlePriceInfoClick = async () => {
    console.log('💰 Price Info button clicked!');
    try {
      const response = await agentController.handleButtonClick('price_info_button', {
        ...getAgentContext(),
        interaction: {
          element: 'price_info_button',
          action: 'click',
          data: { productId: product.id, currentPrice: product.price, productName: product.name }
        }
      });
      console.log('💰 Agent response:', response);
      if (response?.message) {
        alert(`Agent says: ${response.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSizeGuideClick = async () => {
    console.log('📏 Size Guide button clicked!');
    try {
      const response = await agentController.handleButtonClick('size_guide_button', {
        ...getAgentContext(),
        interaction: {
          element: 'size_guide_button',
          action: 'click',
          data: { productId: product.id, availableSizes: product.sizes }
        }
      });
      console.log('📏 Agent response:', response);
      if (response?.message) {
        alert(`Agent says: ${response.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleStyleInfoClick = async () => {
    console.log('🎨 Style Info button clicked!');
    try {
      const response = await agentController.handleButtonClick('style_info_button', {
        ...getAgentContext(),
        interaction: {
          element: 'style_info_button',
          action: 'click',
          data: { productId: product.id, colors: product.colors, description: product.description }
        }
      });
      console.log('🎨 Agent response:', response);
      if (response?.message) {
        alert(`Agent says: ${response.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleMoreOptionsClick = async () => {
    console.log('➕ More Options button clicked!');
    try {
      const response = await agentController.handleButtonClick('more_options_button', {
        ...getAgentContext(),
        interaction: {
          element: 'more_options_button',
          action: 'click',
          data: { productId: product.id, similarProducts: similarProducts.map(p => ({ id: p.id, name: p.name })) }
        }
      });
      console.log('➕ Agent response:', response);
      if (response?.message) {
        alert(`Agent says: ${response.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const sku = `SKU-${product.id.toUpperCase().slice(0, 8)}`;
  const similarProduct1 = similarProducts[0];
  const similarProduct2 = similarProducts[1];

  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center relative size-full overflow-hidden" data-name="Product Details">
      <div className="bg-white box-border content-stretch flex flex-col h-[851.919px] items-start p-px relative shrink-0 w-[393.194px]" data-name="ProductDetail">
        {/* Header */}
        <div className="bg-white h-[81px] relative shrink-0 w-[391px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[0px_0px_0.642px] border-neutral-200 border-solid inset-0 pointer-events-none" />
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[81px] items-center justify-between pb-[0.642px] pt-0 px-[23.992px] relative w-[391px]">
            <div 
              onClick={onBack}
              className="relative rounded-[2.15578e+07px] shrink-0 size-[39.994px] cursor-pointer" 
              data-name="Back Button"
            >
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.994px]">
                <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="Icon">
                      <path d={svgPaths.p18df1680} id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d="M15.8309 9.99849H4.16604" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>

            
            <div className="h-[29.995px] relative shrink-0 w-[143.191px]" data-name="ProductDetail">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[29.995px] relative w-[143.191px]">
                <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[30px] left-0 not-italic text-[#1a1a1a] text-[20px] text-nowrap top-[-0.43px] tracking-[-0.16px] whitespace-pre">Product Search</p>
              </div>
            </div>
            
            <div className="h-0 relative shrink-0 w-[39.994px]" data-name="ProductDetail">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[39.994px]" />
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="h-[672px] relative shrink-0 w-[393px]" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[672px] overflow-clip relative rounded-[inherit] w-[393px]">
            {/* Scanned Product Container */}
            <div className="absolute box-border content-stretch flex flex-col gap-[7.991px] h-[348.963px] items-start left-0 pb-[3.855px] pt-[23.992px] px-[23.992px] top-0 w-[393.194px]" data-name="Scanned Product Container">
              <div aria-hidden="true" className="absolute border-[0px_0px_3.855px] border-gray-200 border-solid inset-0 pointer-events-none" />
              
              <div className="h-[24.002px] relative shrink-0 w-full" data-name="ProductDetail">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Product Details</p>
              </div>
              
              <div className="h-[24.002px] relative shrink-0 w-full" data-name="ProductDetail">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">{product.name}</p>
              </div>
              
              <div className="content-stretch flex gap-[15.992px] h-[225.137px] items-start relative shrink-0 w-full" data-name="ProductDetail">
                {/* Left Side - Image and Price */}
                <div className="h-[225.137px] relative shrink-0 w-[164.604px]" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[225.137px] relative w-[164.604px]">
                    <div className="absolute content-stretch flex flex-col gap-[3.995px] h-[43.999px] items-start justify-center left-0 top-[180.59px] w-[164.604px]" data-name="Container">
                      <div className="h-[17.989px] relative shrink-0 w-[164.604px]" data-name="Paragraph">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[17.989px] relative w-[164.604px]">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#6b6b6b] text-[12px] text-nowrap top-[0.28px] tracking-[-0.16px] whitespace-pre">{sku}</p>
                        </div>
                      </div>
                      <div className="h-[24.002px] relative shrink-0 w-[164.604px]" data-name="Paragraph">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[164.604px]">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[0.01px] not-italic text-[#464646] text-[16px] top-[-1.19px] tracking-[-0.16px] w-[80px]">${product.price}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="absolute bg-gray-100 content-stretch flex flex-col items-start left-0 overflow-clip rounded-[8px] size-[164.604px] top-0" data-name="Container">
                      <div className="h-[164.604px] relative shrink-0 w-full" data-name="ImageWithFallback">
                        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={product.image} />
                      </div>
                    </div>
                  </div>
                </div>


                {/* Right Side - Colors, Sizes, Button */}
                <div className="h-[225.137px] relative shrink-0 w-[164.604px]" data-name="Container">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[15.992px] h-[225.137px] items-start relative w-[164.604px]">
                    {/* Colors */}
                    <div className="h-[68.162px] relative shrink-0 w-[164.604px]" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.996px] h-[68.162px] items-start relative w-[164.604px]">
                        <div className="h-[21.001px] relative shrink-0 w-full" data-name="Label">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Colors</p>
                        </div>
                        <div className="h-[35.165px] relative shrink-0 w-full" data-name="Container">
                          {product.colors.map((color, idx) => (
                            <div 
                              key={idx}
                              className="absolute rounded-[2.15578e+07px] size-[35.155px] top-0" 
                              style={{ 
                                backgroundColor: color,
                                left: `${idx * 43.15}px`
                              }}
                              data-name="Button"
                            >
                              <div aria-hidden="true" className="absolute border-[1.927px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Sizes */}
                    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[164.604px]" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.996px] h-full items-start relative w-[164.604px]">
                        <div className="h-[21.001px] relative shrink-0 w-full" data-name="Label">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Sizes</p>
                        </div>
                        <div className="h-[47.995px] relative shrink-0 w-full" data-name="Container">
                          {product.sizes.slice(0, 4).map((sizeInfo, idx) => (
                            <div 
                              key={idx}
                              className="absolute bg-white box-border flex h-[47.995px] items-center justify-center rounded-[3px] top-0 w-[35.155px]" 
                              style={{ left: `${idx * 43.15}px` }}
                              data-name="Button"
                            >
                              <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[14px] text-black text-nowrap tracking-[-0.16px] z-10">{sizeInfo.size}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Create Hold Button */}
                    <div 
                      onClick={onCreateHold}
                      className="bg-[#feef70] h-[43.999px] relative rounded-[3px] shrink-0 w-[164.604px] cursor-pointer" 
                      data-name="Button"
                    >
                      <div aria-hidden="true" className="absolute border-[#feef70] border-[0.642px] border-solid inset-0 pointer-events-none rounded-[3px]" />
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[43.999px] relative w-[164.604px]">
                        <div className="absolute left-[26.84px] size-[15.992px] top-[14px]" data-name="Icon">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g id="Icon">
                              <path d={svgPaths.p2a45f160} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                            </g>
                          </svg>
                        </div>
                        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[50.83px] not-italic text-[14px] text-black text-nowrap top-[11.42px] tracking-[-0.16px] whitespace-pre">Create Hold</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>


            {/* Similar Product Container */}
            <div className="absolute box-border content-stretch flex flex-col gap-[15.992px] h-[322px] items-start left-0 pb-0 pt-[23.992px] px-[23.992px] top-[349.38px] w-[393px]" data-name="Similar Product Container">
              <div className="h-[24.002px] relative shrink-0 w-full" data-name="Heading 3">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Similar Recommendations</p>
              </div>
              
              <div className="h-[258px] relative shrink-0 w-full" data-name="Container">
                {/* Product 1 */}
                {similarProduct1 && (
                  <div 
                    onClick={() => onProductSelect?.(similarProduct1.id)}
                    className="absolute bg-white h-[258.585px] left-0 rounded-[8px] top-0 w-[164.604px] cursor-pointer" 
                    data-name="Button"
                  >
                    <div className="h-[258.585px] overflow-clip relative rounded-[inherit] w-[164.604px]">
                      <div className="absolute box-border content-stretch flex flex-col gap-[3.995px] h-[93.972px] items-start left-[1.93px] pb-0 pt-[11.996px] px-[11.996px] top-[162.68px] w-[160.749px]" data-name="ProductDetail">
                        <div className="h-[21.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 4">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">{similarProduct1.name}</p>
                        </div>
                        <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[0.08px] not-italic text-[#464646] text-[14px] top-[-0.24px] tracking-[-0.16px] w-[73px]">${similarProduct1.price}</p>
                        </div>
                        <div className="content-stretch flex gap-[3.995px] h-[15.992px] items-start relative shrink-0 w-full" data-name="Container">
                          {similarProduct1.colors.slice(0, 3).map((color, idx) => (
                            <div key={idx} className="relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" style={{ backgroundColor: color }} data-name="Container">
                              <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
                              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div className="absolute bg-gray-100 left-[1.93px] size-[160.749px] top-[1.93px]" data-name="ProductDetail">
                        <div className="absolute left-0 size-[160.749px] top-0" data-name="ImageWithFallback">
                          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={similarProduct1.image} />
                        </div>
                        <div className="absolute bg-green-100 h-[19.997px] left-[98.21px] rounded-[10px] top-[11.92px] w-[54.55px]" data-name="Badge">
                          <div className="h-[19.997px] overflow-clip relative rounded-[inherit] w-[54.55px]">
                            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[8.63px] not-italic text-[#016630] text-[10px] text-nowrap top-[2.79px] tracking-[-0.16px] whitespace-pre">In Stock</p>
                          </div>
                          <div aria-hidden="true" className="absolute border-[0.642px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[10px]" />
                        </div>
                      </div>
                    </div>
                    <div aria-hidden="true" className="absolute border-[1.927px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
                  </div>
                )}


                {/* Product 2 */}
                {similarProduct2 && (
                  <div 
                    onClick={() => onProductSelect?.(similarProduct2.id)}
                    className="absolute bg-white h-[258.585px] left-[180.59px] rounded-[8px] top-0 w-[164.614px] cursor-pointer" 
                    data-name="Button"
                  >
                    <div className="box-border content-stretch flex flex-col h-[258.585px] items-start overflow-clip p-[1.927px] relative rounded-[inherit] w-[164.614px]">
                      <div className="bg-gray-100 h-[160.759px] relative shrink-0 w-full" data-name="ProductDetail">
                        <div className="absolute left-0 size-[160.759px] top-0" data-name="ImageWithFallback">
                          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={similarProduct2.image} />
                        </div>
                        <div className="absolute bg-green-100 h-[19.997px] left-[98.22px] rounded-[10px] top-[11.92px] w-[54.55px]" data-name="Badge">
                          <div className="h-[19.997px] overflow-clip relative rounded-[inherit] w-[54.55px]">
                            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[8.63px] not-italic text-[#016630] text-[10px] text-nowrap top-[2.79px] tracking-[-0.16px] whitespace-pre">In Stock</p>
                          </div>
                          <div aria-hidden="true" className="absolute border-[0.642px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[10px]" />
                        </div>
                      </div>
                      
                      <div className="h-[93.972px] relative shrink-0 w-full" data-name="ProductDetail">
                        <div className="size-full">
                          <div className="box-border content-stretch flex flex-col gap-[3.995px] h-[93.972px] items-start pb-0 pt-[11.996px] px-[11.996px] relative w-full">
                            <div className="h-[21.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 4">
                              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] top-[-0.07px] tracking-[-0.16px] w-[115px]">{similarProduct2.name}</p>
                            </div>
                            <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
                              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#464646] text-[14px] top-[-0.07px] tracking-[-0.16px] w-[53px]">${similarProduct2.price}</p>
                            </div>
                            <div className="content-stretch flex gap-[3.995px] h-[15.992px] items-start relative shrink-0 w-full" data-name="Container">
                              {similarProduct2.colors.slice(0, 3).map((color, idx) => (
                                <div key={idx} className="relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" style={{ backgroundColor: color }} data-name="Container">
                                  <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
                                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div aria-hidden="true" className="absolute border-[1.927px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>


        {/* Bottom Action Buttons */}
        <div className="absolute h-[47.995px] left-[49px] top-[775px] w-[215.951px] z-50" data-name="ProductDetail">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.991px] h-[47.995px] items-start relative w-[215.951px]">
            <div onClick={handlePriceInfoClick} className="bg-white relative rounded-[3px] shrink-0 size-[47.995px] cursor-pointer z-10" data-name="Button">
              <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
                <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_2037_1726)" id="Icon">
                      <path d="M9.99849 1.66641V18.3306" id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p27842100} id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                    </g>
                    <defs>
                      <clipPath id="clip0_2037_1726">
                        <rect fill="white" height="19.997" width="19.997" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
            
            <div onClick={handleSizeGuideClick} className="bg-white relative rounded-[3px] shrink-0 size-[47.995px] cursor-pointer z-10" data-name="Button">
              <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
                <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_2037_1737)" id="Icon">
                      <path d={svgPaths.p273ab380} id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p92a9540} id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.pe693c17} id="Vector_3" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.pbbc9f70} id="Vector_4" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p37fa3d80} id="Vector_5" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                    </g>
                    <defs>
                      <clipPath id="clip0_2037_1737">
                        <rect fill="white" height="19.997" width="19.997" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
            
            <div onClick={handleStyleInfoClick} className="bg-white relative rounded-[3px] shrink-0 size-[47.995px] cursor-pointer z-10" data-name="Button">
              <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
                <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g clipPath="url(#clip0_2037_1719)" id="Icon">
                      <path d={svgPaths.p262fcaf0} id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p3f398d80} fill="var(--fill-0, #464646)" id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.pad1900} fill="var(--fill-0, #464646)" id="Vector_3" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p26062800} fill="var(--fill-0, #464646)" id="Vector_4" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d={svgPaths.p38e9a800} fill="var(--fill-0, #464646)" id="Vector_5" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                    </g>
                    <defs>
                      <clipPath id="clip0_2037_1719">
                        <rect fill="white" height="19.997" width="19.997" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
            
            <div onClick={handleMoreOptionsClick} className="bg-white relative rounded-[3px] shrink-0 size-[47.995px] cursor-pointer z-10" data-name="Button">
              <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
                <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <g id="Icon">
                      <path d="M4.16604 9.99849H15.8309" id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                      <path d="M9.99849 4.16604V15.8309" id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Button */}
      <div 
        onClick={onVoiceAssistant}
        className="absolute bg-[#feef70] box-border content-stretch flex items-center justify-center left-[300px] pl-0 pr-[0.01px] py-0 rounded-[2.15578e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[63.996px] top-[766px] cursor-pointer" 
        data-name="VoiceButton"
      >
        <div className="relative shrink-0 size-[23.992px]" data-name="Icon">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d="M11.9962 18.9939V21.9939" id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
              <path d={svgPaths.p13dce200} id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
              <path d={svgPaths.pa13a800} id="Vector_3" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

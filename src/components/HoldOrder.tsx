import { useState } from "react";
import svgPaths from "../imports/svg-57ivg0quzc";

// Earring product for "Complete Your Look"
const glowupEarrings = {
  name: "Glowup Earrings",
  price: 20,
  image: "https://cdn.shopify.com/s/files/1/0911/8842/9099/files/product_14088446_glowup_gold_710_main_sq_gy.jpg"
};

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

interface HoldOrderProps {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  onBack: () => void;
  onConfirmHoldOrder: () => void;
  onVoiceAssistant: () => void;
}

export function HoldOrder({
  product,
  selectedSize,
  selectedColor,
  onBack,
  onConfirmHoldOrder,
  onVoiceAssistant,
}: HoldOrderProps) {
  const [isGlowupAdded, setIsGlowupAdded] = useState(false);
  
  const productPrice = product.price;
  const glowupPrice = isGlowupAdded ? glowupEarrings.price : 0;
  const totalPrice = productPrice + glowupPrice;
  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center relative size-full overflow-hidden" data-name="Your Hold Order">
      <div className="bg-white box-border content-stretch flex flex-col h-[851.919px] items-start p-px relative shrink-0 w-[393.194px]" data-name="HoldOrder">
        {/* Header */}
        <div className="bg-white h-[84px] relative shrink-0 w-[389px]" data-name="Container">
          <div aria-hidden="true" className="absolute border-[0px_0px_0.642px] border-neutral-200 border-solid inset-0 pointer-events-none" />
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[84px] items-center justify-between pb-[0.642px] pt-0 px-[23.992px] relative w-[389px]">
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
            
            <div className="h-[29.995px] relative shrink-0 w-[151.142px]" data-name="HoldOrder">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[29.995px] relative w-[151.142px]">
                <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[30px] left-0 not-italic text-[#1a1a1a] text-[20px] text-nowrap top-[-0.43px] tracking-[-0.16px] whitespace-pre">Your Hold Order</p>
              </div>
            </div>
            
            <div className="h-0 relative shrink-0 w-[39.994px]" data-name="HoldOrder">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[39.994px]" />
            </div>
          </div>
        </div>

        {/* Main Content Container */}
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[393.194px]" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col h-full items-start overflow-clip relative rounded-[inherit] w-[393.194px]">
            {/* Pickup Location Container */}
            <div className="bg-gray-50 box-border content-stretch flex flex-col gap-[3.995px] h-[58px] items-start pb-[0.642px] pt-[15.992px] px-[23.992px] relative shrink-0 w-[389px]" data-name="PickupLocationContainer">
              <div aria-hidden="true" className="absolute border-[0px_0px_0.642px] border-neutral-200 border-solid inset-0 pointer-events-none" />
              <div className="absolute h-[21.001px] left-[24px] top-[6.38px] w-[345.209px]" data-name="HoldOrder">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#6b6b6b] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Pickup Location</p>
              </div>
              <div className="absolute content-stretch flex gap-[7.991px] h-[24.002px] items-center left-[24px] top-[27.38px] w-[345.209px]" data-name="HoldOrder">
                <div className="relative shrink-0 size-[15.992px]" data-name="Icon">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <g clipPath="url(#clip0_2037_1867)" id="Icon">
                      <path d={svgPaths.p3f7b4d00} id="Vector" stroke="var(--stroke-0, #FFC300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                      <path d={svgPaths.p29b40100} id="Vector_2" stroke="var(--stroke-0, #FFC300)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                    </g>
                    <defs>
                      <clipPath id="clip0_2037_1867">
                        <rect fill="white" height="15.9916" width="15.9916" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="h-[24.002px] relative shrink-0 w-[99.624px]" data-name="Heading 3">
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[99.624px]">
                    <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Current Store</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details Container */}
            <div className="h-[212px] relative shrink-0 w-full" data-name="Container">
              <div aria-hidden="true" className="absolute border-[0px_0px_3.855px] border-gray-200 border-solid inset-0 pointer-events-none" />
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col gap-[15.992px] h-[212px] items-start pb-[21px] pt-0 px-[23.992px] relative w-full">
                  <div className="absolute h-[24.002px] left-[24px] top-[16.75px] w-[345.209px]" data-name="HoldOrder">
                    <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Product Details</p>
                  </div>
                  <div className="absolute h-[157.978px] left-[24px] top-[44.76px] w-[345.209px]" data-name="HoldOrder">
                    <div className="absolute bg-gray-100 content-stretch flex flex-col items-start left-0 overflow-clip rounded-[8px] size-[115.063px] top-[32.62px]" data-name="Container">
                      <div className="h-[115.063px] relative shrink-0 w-full" data-name="ImageWithFallback">
                        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={product.image} />
                      </div>
                    </div>
                    <div className="absolute content-stretch flex flex-col gap-[7.991px] h-[158px] items-start left-0 top-[-0.38px] w-[345px]" data-name="Container">
                      <div className="h-[24.002px] relative shrink-0 w-full" data-name="Heading 4">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">{product.name}</p>
                      </div>
                      <div className="absolute content-stretch flex gap-[15.992px] h-[65px] items-start left-[136px] top-[32px] w-[209px]" data-name="Container">
                        {/* Size */}
                        <div className="relative shrink-0 w-[47.995px]" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.995px] items-start relative w-[47.995px]">
                            <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
                              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#6b6b6b] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Size</p>
                            </div>
                            <div className="bg-[rgba(254,239,112,0.58)] h-[39.994px] relative rounded-[3px] shrink-0 w-full" data-name="Container">
                              <div aria-hidden="true" className="absolute border-[#464646] border-[0.64px] border-solid inset-0 pointer-events-none rounded-[3px]" />
                              <div className="absolute h-[24.002px] left-[19.11px] top-[7.99px] w-[9.768px]" data-name="Text">
                                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#464646] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">{selectedSize}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* Color */}
                        <div className="h-[64.99px] relative shrink-0 w-[39.994px]" data-name="Container">
                          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[3.995px] h-[64.99px] items-start relative w-[39.994px]">
                            <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
                              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#6b6b6b] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Color</p>
                            </div>
                            <div className="h-[39.994px] relative rounded-[2.15578e+07px] shrink-0 w-full" style={{ backgroundColor: selectedColor }} data-name="Container">
                              <div aria-hidden="true" className="absolute border-[1.927px] border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" style={{ borderColor: selectedColor }} />
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Price */}
                      <div className="absolute content-stretch flex flex-col gap-[3.995px] h-[49px] items-start left-[136px] top-[102px] w-[42px]" data-name="Container">
                        <div className="h-[21px] relative shrink-0 w-[42px]" data-name="Paragraph">
                          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#6b6b6b] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Price</p>
                        </div>
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic relative shrink-0 text-[#464646] text-[16px] tracking-[-0.16px] w-[99px]">${product.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Complete Your Look Container */}
            <div className="h-[303px] relative shrink-0 w-full" data-name="Container">
              <div className="absolute h-[24.002px] left-[23.99px] top-[16.99px] w-[345.209px]" data-name="Heading 3">
                <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Complete Your Look</p>
              </div>
              {/* Glowup Earrings */}
              <div className="absolute content-stretch flex gap-[11.996px] h-[98px] items-center left-[24px] top-[56px] w-[345px]" data-name="Container">
                <div className="relative rounded-[16px] flex-1 border-[1.927px] border-gray-200 border-solid p-[18px]" data-name="Container">
                  <div className="content-stretch flex gap-[11.996px] items-center" data-name="HoldOrder">
                    <div className="bg-gray-100 relative rounded-[8px] shrink-0 size-[70px]" data-name="Container">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-[70px]">
                        <div className="h-[79.998px] relative shrink-0 w-full" data-name="ImageWithFallback">
                          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={glowupEarrings.image} />
                        </div>
                      </div>
                    </div>
                    <div className="flex-1 flex flex-col gap-[3.995px] justify-center" data-name="Container">
                      <div className="h-[21.001px] relative w-full" data-name="Heading 4">
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#1a1a1a] text-[14px] tracking-[-0.16px]">{glowupEarrings.name}</p>
                      </div>
                      <div className="h-[21.001px] relative w-full" data-name="Paragraph">
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#464646] text-[14px] tracking-[-0.16px]">${glowupEarrings.price}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div 
                  onClick={() => setIsGlowupAdded(!isGlowupAdded)}
                  className="bg-white relative rounded-[3px] shrink-0 size-[31.993px] cursor-pointer" 
                  data-name="Button"
                >
                  <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
                  <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-[0.642px] relative size-[31.993px]">
                    <div className="relative shrink-0 size-[15.992px]" data-name="Icon">
                      {isGlowupAdded ? (
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                          <g id="Icon">
                            <path d="M3.33157 7.99578H12.66" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                          </g>
                        </svg>
                      ) : (
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                          <g id="Icon">
                            <path d="M3.33157 7.99578H12.66" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                            <path d="M7.99578 3.33157V12.66" id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                          </g>
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {/* Price Summary */}
              <div className="absolute bg-gray-50 box-border content-stretch flex flex-col items-start left-[24px] pb-0 pt-[15.992px] px-[15.992px] rounded-[16px] w-[345.209px]" data-name="Container" style={{ 
                top: '166px',
                height: isGlowupAdded ? '146px' : '93.61px' 
              }}>
                <div className="content-stretch flex flex-col gap-[7.991px] items-start relative shrink-0 w-full" data-name="HoldOrder">
                  <div className="content-stretch flex h-[21.001px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                    <div className="h-[21.001px] relative shrink-0 w-[85.901px]" data-name="Text">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative w-[85.901px]">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#464646] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Product Total</p>
                      </div>
                    </div>
                    <div className="h-[21px] relative w-[100px]" data-name="Text">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21px] relative w-[100px]">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] right-0 not-italic text-[#464646] text-[14px] top-[0.63px] tracking-[-0.16px]">${productPrice.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                  {isGlowupAdded && (
                    <div className="content-stretch flex h-[21.001px] items-start justify-between relative shrink-0 w-full" data-name="Container">
                      <div className="h-[21.001px] relative shrink-0" data-name="Text">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative">
                          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#464646] text-[14px] text-nowrap tracking-[-0.16px] whitespace-pre">Add-ons</p>
                        </div>
                      </div>
                      <div className="h-[21px] relative" data-name="Text">
                        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21px] relative">
                          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[21px] not-italic text-[#464646] text-[14px] tracking-[-0.16px]">${glowupPrice.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="box-border content-stretch flex h-[32.636px] items-start justify-between pb-0 pt-[8.633px] px-0 relative shrink-0 w-full" data-name="Container">
                    <div aria-hidden="true" className="absolute border-[0.642px_0px_0px] border-neutral-200 border-solid inset-0 pointer-events-none" />
                    <div className="h-[24.002px] relative shrink-0 w-[36.039px]" data-name="Text">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[36.039px]">
                        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Total</p>
                      </div>
                    </div>
                    <div className="h-[24.002px] relative" data-name="Text">
                      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative">
                        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[24px] not-italic text-[16px] text-black tracking-[-0.16px]">${totalPrice.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Confirm Button */}
        <div className="bg-white h-[198px] relative shrink-0 w-[391px]" data-name="Container">
          <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.996px] h-[198px] items-start pb-0 pt-[15.992px] px-[23.992px] relative w-[391px]">
            <div 
              onClick={onConfirmHoldOrder}
              className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
              data-name="Button"
            >
              <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
              <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[99.34px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Confirm Hold Order</p>
            </div>
            <div className="h-[17.989px] relative shrink-0 w-full" data-name="HoldOrder">
              <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[173.32px] not-italic text-[#6b6b6b] text-[12px] text-center text-nowrap top-[0.28px] tracking-[-0.16px] translate-x-[-50%] whitespace-pre">{`We'll hold this for you for 24 hours`}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Voice Button */}
      <div 
        onClick={onVoiceAssistant}
        className="absolute bg-[#feef70] box-border content-stretch flex items-center justify-center left-[164.6px] pl-0 pr-[0.01px] py-0 rounded-[2.15578e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[63.996px] top-[763.93px] cursor-pointer" 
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

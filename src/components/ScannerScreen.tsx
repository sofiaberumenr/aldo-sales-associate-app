import svgPaths from "../imports/svg-yd8s6xb166";
import imgAldoLogo from "figma:asset/8a05bc015da55d97c9e044c0163411200f58f1fb.png";
import { useAppContext } from "../context/AppContext";
import { agentController } from "../agent/AgentController";

interface ScannerScreenProps {
  onScan: () => void;
  onVoiceAssistant: () => void;
}

export function ScannerScreen({ onScan, onVoiceAssistant }: ScannerScreenProps) {
  const { state } = useAppContext();

  const handleScanClick = async () => {
    // Prepare context for agent
    const context = {
      currentScreen: 'scanner',
      availableProducts: state.products,
      customerPreferences: state.customerPreferences,
      timestamp: Date.now()
    };

    // Let the agent handle the scan interaction
    await agentController.handleButtonClick('scan_button', context);
    
    // Also call the original handler for backward compatibility
    onScan();
  };

  const handleVoiceClick = async () => {
    // Prepare context for agent
    const context = {
      currentScreen: 'scanner',
      availableProducts: state.products,
      customerPreferences: state.customerPreferences,
      timestamp: Date.now()
    };

    // Let the agent handle the voice interaction
    await agentController.handleButtonClick('voice_button', context);
    
    // Also call the original handler for backward compatibility
    onVoiceAssistant();
  };
  return (
    <div className="bg-white content-stretch flex flex-col gap-[12px] items-center relative size-full" data-name="Scan Page">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      
      <div className="box-border content-stretch flex flex-col gap-[3.995px] h-[103.98px] items-start pb-0 pt-[23.992px] px-[23.992px] relative shrink-0 w-[393.194px]" data-name="Container">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[140px] not-italic text-[#6b6b6b] text-[16px] text-nowrap top-[68px] tracking-[-0.16px] whitespace-pre">Whisper Coach</p>
      </div>
      
      <div className="bg-[#2a2a2a] h-[575.967px] overflow-clip relative rounded-[24px] shrink-0 w-[345.209px]" data-name="Scanner Field">
        <div className="absolute left-[124.6px] size-[95.999px] top-[239.98px]" data-name="ScannerScreen">
          <div className="absolute bg-[rgba(255,195,0,0.2)] blur-3xl filter left-[-3.21px] opacity-[0.375] rounded-[2.15578e+07px] size-[102.426px] top-[-3.21px]" data-name="Container" />
          <div className="absolute left-0 size-[95.999px] top-0" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 96 96">
              <g id="Icon">
                <path d={svgPaths.p218b171} id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99996" />
                <path d={svgPaths.p19305a80} id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99996" />
              </g>
            </svg>
          </div>
        </div>
        
        <div className="absolute bg-[rgba(219,219,219,0)] left-[47.99px] size-[249.219px] top-[163.37px]" data-name="ScannerScreen">
          <div className="absolute left-0 rounded-tl-[16px] size-[47.995px] top-0" data-name="Container">
            <div aria-hidden="true" className="absolute border-[#feef70] border-[3.855px_0px_0px_3.855px] border-solid inset-0 pointer-events-none rounded-tl-[16px]" />
          </div>
          <div className="absolute left-[201.22px] rounded-tr-[16px] size-[47.995px] top-0" data-name="Container">
            <div aria-hidden="true" className="absolute border-[#feef70] border-[3.855px_3.855px_0px_0px] border-solid inset-0 pointer-events-none rounded-tr-[16px]" />
          </div>
          <div className="absolute left-0 rounded-bl-[16px] size-[47.995px] top-[201.22px]" data-name="Container">
            <div aria-hidden="true" className="absolute border-[#feef70] border-[0px_0px_3.855px_3.855px] border-solid inset-0 pointer-events-none rounded-bl-[16px]" />
          </div>
          <div className="absolute left-[201.22px] rounded-br-[16px] size-[47.995px] top-[201.22px]" data-name="Container">
            <div aria-hidden="true" className="absolute border-[#feef70] border-[0px_3.855px_3.855px_0px] border-solid inset-0 pointer-events-none rounded-br-[16px]" />
          </div>
        </div>
        
        <div className="absolute h-[48.005px] left-0 top-[495.97px] w-[345.209px]" data-name="ScannerScreen">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[173.06px] not-italic text-[16px] text-[rgba(255,255,255,0.9)] text-center top-[-1.07px] tracking-[-0.16px] translate-x-[-50%] w-[292px]">Point camera at product barcode or tap below to search</p>
        </div>
      </div>
      
      <div className="box-border content-stretch flex flex-col gap-[11.996px] h-[147.98px] items-start px-[23.992px] py-0 relative shrink-0 w-[393.194px]" data-name="Bottom Buttons">
        <div 
          onClick={handleScanClick}
          className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
          data-name="Scan Barecode"
        >
          <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
          <div className="absolute left-[108.4px] size-[15.992px] top-[20px]" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g id="Icon">
                <path d={svgPaths.p32ae8780} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                <path d={svgPaths.p1dc46f40} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                <path d={svgPaths.p3bfd8300} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                <path d={svgPaths.p29b01780} id="Vector_4" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
              </g>
            </svg>
          </div>
          <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[132.38px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Scan Barcode</p>
        </div>
        
        <div 
          onClick={handleVoiceClick}
          className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
          data-name="Speak to Assistant"
        >
          <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
          <div className="absolute left-[90.99px] size-[15.992px] top-[20px]" data-name="Icon">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <g clipPath="url(#clip0_2037_1495)" id="Icon">
                <path d="M7.99578 12.66V14.6589" id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                <path d={svgPaths.p1e218690} id="Vector_2" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
                <path d={svgPaths.p29bb7780} id="Vector_3" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
              </g>
              <defs>
                <clipPath id="clip0_2037_1495">
                  <rect fill="white" height="15.9916" width="15.9916" />
                </clipPath>
              </defs>
            </svg>
          </div>
          <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[114.97px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Speak to Assistant</p>
        </div>
      </div>
      
      <div className="absolute h-[40px] left-[95px] top-[23px] w-[203px]" data-name="Aldo Logo">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgAldoLogo} />
      </div>
    </div>
  );
}

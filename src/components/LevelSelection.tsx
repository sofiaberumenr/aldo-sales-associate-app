import imgAldoLogo from "figma:asset/8a05bc015da55d97c9e044c0163411200f58f1fb.png";

interface LevelSelectionProps {
  onLevelSelect: (level: "onboarding" | "apprentice" | "master") => void;
}

export function LevelSelection({ onLevelSelect }: LevelSelectionProps) {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[47.995px] items-center justify-center p-px relative min-h-screen w-full" data-name="Initial Page">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      
      <div className="h-[55px] relative shrink-0 w-[277px]" data-name="Aldo Logo">
        <img alt="" className="absolute bg-clip-padding border-0 border-[transparent] border-solid box-border inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgAldoLogo} />
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[55px] w-[277px]" />
      </div>
      
      <div className="h-[26.994px] relative shrink-0 w-[144.436px]" data-name="Select Your Level">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[26.994px] relative w-[144.436px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[27px] left-[72.5px] not-italic text-[18px] text-black text-center text-nowrap top-[0.57px] tracking-[-0.16px] translate-x-[-50%] whitespace-pre">Select Your Level</p>
        </div>
      </div>
      
      <div className="h-[199.97px] relative shrink-0 w-[345.209px]" data-name="Container">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[15.992px] h-[199.97px] items-start relative w-[345.209px]">
          <div 
            onClick={() => onLevelSelect("onboarding")}
            className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
            data-name="Onboarding"
          >
            <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[128.39px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Onboarding</p>
          </div>
          
          <div 
            onClick={() => onLevelSelect("apprentice")}
            className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
            data-name="Apprentice"
          >
            <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[131.35px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Apprentice</p>
          </div>
          
          <div 
            onClick={() => onLevelSelect("master")}
            className="bg-white h-[55.995px] relative rounded-[3px] shrink-0 w-full cursor-pointer" 
            data-name="Master"
          >
            <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
            <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[24px] left-[146.49px] not-italic text-[16px] text-black text-nowrap top-[14.92px] tracking-[-0.16px] whitespace-pre">Master</p>
          </div>
        </div>
      </div>
    </div>
  );
}

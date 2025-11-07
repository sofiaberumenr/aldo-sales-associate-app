import svgPaths from "../imports/svg-50amxz78as";

interface SuccessScreenProps {
  onEndInteraction: () => void;
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[127.993px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 128 128">
        <g id="Icon">
          <path d={svgPaths.p38f3e100} id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d="M21.3321 15.9991H21.3854" id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d="M117.327 42.6642H117.38" id="Vector_3" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d="M79.9954 10.6661H80.0488" id="Vector_4" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d="M117.327 106.661H117.38" id="Vector_5" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d={svgPaths.p3727dabf} id="Vector_6" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d={svgPaths.p37bd2f80} id="Vector_7" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d={svgPaths.p34b366c0} id="Vector_8" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
          <path d={svgPaths.p2ab49180} id="Vector_9" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7.99954" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="relative shrink-0 size-[127.993px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[127.993px]">
        <Icon />
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-[63.103px]" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[63.103px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[32.5px] not-italic text-[#1a1a1a] text-[16px] text-center text-nowrap top-[-1.07px] tracking-[-0.16px] translate-x-[-50%] whitespace-pre">Success!</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-[231.18px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[231.18px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[116px] not-italic text-[#6b6b6b] text-[16px] text-center text-nowrap top-[-1.07px] tracking-[-0.16px] translate-x-[-50%] whitespace-pre">Your order has been confirmed</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[31.993px] h-[747.939px] items-center justify-center pb-[0.01px] pt-0 px-0 relative shrink-0 w-[393.194px]" data-name="Container">
      <Container />
      <Heading />
      <Paragraph />
    </div>
  );
}

interface ButtonProps {
  onClick: () => void;
}

function Button({ onClick }: ButtonProps) {
  return (
    <div 
      onClick={onClick}
      className="bg-[#feef70] h-[48px] relative rounded-[3px] shrink-0 w-[239px] cursor-pointer" 
      data-name="Button"
    >
      <div aria-hidden="true" className="absolute border-[#feef70] border-[0.642px] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-[70px] not-italic text-[14px] text-black text-nowrap top-[14px] tracking-[-0.16px] whitespace-pre">End Interaction</p>
    </div>
  );
}

export function SuccessScreen({ onEndInteraction }: SuccessScreenProps) {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Success Page">
      <Container1 />
      <Button onClick={onEndInteraction} />
    </div>
  );
}

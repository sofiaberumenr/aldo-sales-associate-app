import svgPaths from "./svg-wn2l1ru2h3";
import imgImageWithFallback from "figma:asset/50277f2952de3c6b1411f71c81db9b822904c094.png";
import imgImageWithFallback1 from "figma:asset/f31f5d29a45954a7d175db8eea4c526d1bc37603.png";
import imgImageWithFallback2 from "figma:asset/dc4bece40dcf4618fe4ada2a05be940587e30e0d.png";

function Icon() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d={svgPaths.p18df1680} id="Vector" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M15.8309 9.99849H4.16604" id="Vector_2" stroke="var(--stroke-0, #1A1A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
      </svg>
    </div>
  );
}

function BackButton() {
  return (
    <div className="relative rounded-[2.15578e+07px] shrink-0 size-[39.994px]" data-name="Back Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center relative size-[39.994px]">
        <Icon />
      </div>
    </div>
  );
}

function ProductDetail() {
  return (
    <div className="h-[29.995px] relative shrink-0 w-[143.191px]" data-name="ProductDetail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[29.995px] relative w-[143.191px]">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[30px] left-0 not-italic text-[#1a1a1a] text-[20px] text-nowrap top-[-0.43px] tracking-[-0.16px] whitespace-pre">Product Search</p>
      </div>
    </div>
  );
}

function ProductDetail1() {
  return (
    <div className="h-0 relative shrink-0 w-[39.994px]" data-name="ProductDetail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-0 w-[39.994px]" />
    </div>
  );
}

function Container() {
  return (
    <div className="bg-white h-[81px] relative shrink-0 w-[391px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0px_0px_0.642px] border-neutral-200 border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex h-[81px] items-center justify-between pb-[0.642px] pt-0 px-[23.992px] relative w-[391px]">
        <BackButton />
        <ProductDetail />
        <ProductDetail1 />
      </div>
    </div>
  );
}

function ProductDetail2() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-full" data-name="ProductDetail">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Product Details</p>
    </div>
  );
}

function ProductDetail3() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-full" data-name="ProductDetail">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Luxe Stiletto Heel</p>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="h-[17.989px] relative shrink-0 w-[164.604px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[17.989px] relative w-[164.604px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#6b6b6b] text-[12px] text-nowrap top-[0.28px] tracking-[-0.16px] whitespace-pre">SKU-1</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-[164.604px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[24.002px] relative w-[164.604px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-[0.01px] not-italic text-[#464646] text-[16px] top-[-1.19px] tracking-[-0.16px] w-[80px]">$129.99</p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[3.995px] h-[43.999px] items-start justify-center left-0 top-[180.59px] w-[164.604px]" data-name="Container">
      <Paragraph />
      <Paragraph1 />
    </div>
  );
}

function ImageWithFallback() {
  return (
    <div className="h-[164.604px] relative shrink-0 w-full" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback} />
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-gray-100 content-stretch flex flex-col items-start left-0 overflow-clip rounded-[8px] size-[164.604px] top-0" data-name="Container">
      <ImageWithFallback />
    </div>
  );
}

function Container3() {
  return (
    <div className="h-[225.137px] relative shrink-0 w-[164.604px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[225.137px] relative w-[164.604px]">
        <Container1 />
        <Container2 />
      </div>
    </div>
  );
}

function Label() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Colors</p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#1a1a1a] left-[0.88px] rounded-[2.15578e+07px] size-[33.398px] top-[0.88px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.927px] border-black border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[saddlebrown] left-[43.15px] rounded-[2.15578e+07px] size-[35.155px] top-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.927px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[peru] left-[86.29px] rounded-[2.15578e+07px] size-[35.155px] top-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.927px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Button3() {
  return (
    <div className="absolute bg-[#c41e3a] left-[129.44px] rounded-[2.15578e+07px] size-[35.165px] top-0" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.927px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="h-[35.165px] relative shrink-0 w-full" data-name="Container">
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[68.162px] relative shrink-0 w-[164.604px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.996px] h-[68.162px] items-start relative w-[164.604px]">
        <Label />
        <Container4 />
      </div>
    </div>
  );
}

function Label1() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-full" data-name="Label">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Sizes</p>
    </div>
  );
}

function Text() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-[8.523px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative w-[8.523px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[14px] text-black text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">6</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[47.995px] items-center justify-center left-0 pl-[0.642px] pr-[0.652px] py-[0.642px] rounded-[3px] top-0 w-[35.155px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-[19.877px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative w-[19.877px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[14px] text-black text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">6.5</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[47.995px] items-center justify-center left-[43.15px] p-[0.642px] rounded-[3px] top-0 w-[35.155px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
      <Text1 />
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-[17.839px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative w-[17.839px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[14px] text-black text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">7.5</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[47.995px] items-center justify-center left-[129.44px] pl-[0.642px] pr-[0.643px] py-[0.642px] rounded-[3px] top-0 w-[35.165px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-[17.839px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[21.001px] relative w-[17.839px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[5.34px] not-italic text-[14px] text-black text-nowrap top-[-0.5px] tracking-[-0.16px] whitespace-pre">7</p>
      </div>
    </div>
  );
}

function Button7() {
  return (
    <div className="absolute bg-white box-border content-stretch flex h-[47.995px] items-center justify-center left-[87.41px] pl-[0.642px] pr-[0.643px] py-[0.642px] rounded-[3px] top-[0.25px] w-[35.165px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[0.642px] border-black border-solid inset-0 pointer-events-none rounded-[3px]" />
      <Text3 />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[47.995px] relative shrink-0 w-full" data-name="Container">
      <Button4 />
      <Button5 />
      {[...Array(2).keys()].map((_, i) => (
        <Button6 key={i} />
      ))}
      <Button7 />
    </div>
  );
}

function Container7() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-[164.604px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[11.996px] h-full items-start relative w-[164.604px]">
        <Label1 />
        <Container6 />
      </div>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[26.84px] size-[15.992px] top-[14px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Icon">
          <path d={svgPaths.p2a45f160} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33263" />
        </g>
      </svg>
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#feef70] h-[43.999px] relative rounded-[3px] shrink-0 w-[164.604px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#feef70] border-[0.642px] border-solid inset-0 pointer-events-none rounded-[3px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[43.999px] relative w-[164.604px]">
        <Icon1 />
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[21px] left-[50.83px] not-italic text-[14px] text-black text-nowrap top-[11.42px] tracking-[-0.16px] whitespace-pre">Create Hold</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="h-[225.137px] relative shrink-0 w-[164.604px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex flex-col gap-[15.992px] h-[225.137px] items-start relative w-[164.604px]">
        <Container5 />
        <Container7 />
        <Button8 />
      </div>
    </div>
  );
}

function ProductDetail4() {
  return (
    <div className="content-stretch flex gap-[15.992px] h-[225.137px] items-start relative shrink-0 w-full" data-name="ProductDetail">
      <Container3 />
      <Container8 />
    </div>
  );
}

function ScannedProductContainer() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[7.991px] h-[348.963px] items-start left-0 pb-[3.855px] pt-[23.992px] px-[23.992px] top-0 w-[393.194px]" data-name="Scanned Product Container">
      <div aria-hidden="true" className="absolute border-[0px_0px_3.855px] border-gray-200 border-solid inset-0 pointer-events-none" />
      <ProductDetail2 />
      <ProductDetail3 />
      <ProductDetail4 />
    </div>
  );
}

function Heading() {
  return (
    <div className="h-[24.002px] relative shrink-0 w-full" data-name="Heading 3">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[24px] left-0 not-italic text-[#1a1a1a] text-[16px] text-nowrap top-[-1.07px] tracking-[-0.16px] whitespace-pre">Similar Recommendations</p>
    </div>
  );
}

function Heading1() {
  return (
    <div className="h-[21.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] text-nowrap top-[-0.07px] tracking-[-0.16px] whitespace-pre">Classic Ankle Boot</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-[0.08px] not-italic text-[#464646] text-[14px] top-[-0.24px] tracking-[-0.16px] w-[73px]">$159.99</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="bg-black relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container10() {
  return (
    <div className="bg-[#654321] relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container11() {
  return (
    <div className="bg-[saddlebrown] relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex gap-[3.995px] h-[15.992px] items-start relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container10 />
      <Container11 />
    </div>
  );
}

function ProductDetail5() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[3.995px] h-[93.972px] items-start left-[1.93px] pb-0 pt-[11.996px] px-[11.996px] top-[162.68px] w-[160.749px]" data-name="ProductDetail">
      <Heading1 />
      <Paragraph2 />
      <Container12 />
    </div>
  );
}

function ImageWithFallback1() {
  return (
    <div className="absolute left-0 size-[160.749px] top-0" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback1} />
    </div>
  );
}

function Badge() {
  return (
    <div className="absolute bg-green-100 h-[19.997px] left-[98.21px] rounded-[10px] top-[11.92px] w-[54.55px]" data-name="Badge">
      <div className="h-[19.997px] overflow-clip relative rounded-[inherit] w-[54.55px]">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[8.63px] not-italic text-[#016630] text-[10px] text-nowrap top-[2.79px] tracking-[-0.16px] whitespace-pre">In Stock</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.642px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function ProductDetail6() {
  return (
    <div className="absolute bg-gray-100 left-[1.93px] size-[160.749px] top-[1.93px]" data-name="ProductDetail">
      <ImageWithFallback1 />
      <Badge />
    </div>
  );
}

function Button9() {
  return (
    <div className="absolute bg-white h-[258.585px] left-0 rounded-[8px] top-0 w-[164.604px]" data-name="Button">
      <div className="h-[258.585px] overflow-clip relative rounded-[inherit] w-[164.604px]">
        <ProductDetail5 />
        <ProductDetail6 />
      </div>
      <div aria-hidden="true" className="absolute border-[1.927px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function ImageWithFallback2() {
  return (
    <div className="absolute left-0 size-[160.759px] top-0" data-name="ImageWithFallback">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImageWithFallback2} />
    </div>
  );
}

function Badge1() {
  return (
    <div className="absolute bg-green-100 h-[19.997px] left-[98.22px] rounded-[10px] top-[11.92px] w-[54.55px]" data-name="Badge">
      <div className="h-[19.997px] overflow-clip relative rounded-[inherit] w-[54.55px]">
        <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[15px] left-[8.63px] not-italic text-[#016630] text-[10px] text-nowrap top-[2.79px] tracking-[-0.16px] whitespace-pre">In Stock</p>
      </div>
      <div aria-hidden="true" className="absolute border-[0.642px] border-[rgba(0,0,0,0)] border-solid inset-0 pointer-events-none rounded-[10px]" />
    </div>
  );
}

function ProductDetail7() {
  return (
    <div className="bg-gray-100 h-[160.759px] relative shrink-0 w-full" data-name="ProductDetail">
      <ImageWithFallback2 />
      <Badge1 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="h-[21.001px] overflow-clip relative shrink-0 w-full" data-name="Heading 4">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#1a1a1a] text-[14px] top-[-0.07px] tracking-[-0.16px] w-[115px]">Designer Sneaker Pro</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="h-[21.001px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[21px] left-0 not-italic text-[#464646] text-[14px] top-[-0.07px] tracking-[-0.16px] w-[53px]">$109.99</p>
    </div>
  );
}

function Container13() {
  return (
    <div className="bg-white relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container14() {
  return (
    <div className="bg-[beige] relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container15() {
  return (
    <div className="bg-[silver] relative rounded-[2.15578e+07px] shrink-0 size-[15.992px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[0.642px] border-neutral-200 border-solid inset-0 pointer-events-none rounded-[2.15578e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border size-[15.992px]" />
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex gap-[3.995px] h-[15.992px] items-start relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Container14 />
      <Container15 />
    </div>
  );
}

function ProductDetail8() {
  return (
    <div className="h-[93.972px] relative shrink-0 w-full" data-name="ProductDetail">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[3.995px] h-[93.972px] items-start pb-0 pt-[11.996px] px-[11.996px] relative w-full">
          <Heading2 />
          <Paragraph3 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Button10() {
  return (
    <div className="absolute bg-white h-[258.585px] left-[180.59px] rounded-[8px] top-0 w-[164.614px]" data-name="Button">
      <div className="box-border content-stretch flex flex-col h-[258.585px] items-start overflow-clip p-[1.927px] relative rounded-[inherit] w-[164.614px]">
        <ProductDetail7 />
        <ProductDetail8 />
      </div>
      <div aria-hidden="true" className="absolute border-[1.927px] border-gray-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container17() {
  return (
    <div className="h-[258px] relative shrink-0 w-full" data-name="Container">
      <Button9 />
      <Button10 />
    </div>
  );
}

function SimilarProductContainer() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[15.992px] h-[322px] items-start left-0 pb-0 pt-[23.992px] px-[23.992px] top-[349.38px] w-[393px]" data-name="Similar Product Container">
      <Heading />
      <Container17 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[672px] relative shrink-0 w-[393px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border h-[672px] overflow-clip relative rounded-[inherit] w-[393px]">
        <ScannedProductContainer />
        <SimilarProductContainer />
      </div>
    </div>
  );
}

function Icon2() {
  return (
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
  );
}

function Button11() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[47.995px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
        <Icon2 />
      </div>
    </div>
  );
}

function Icon3() {
  return (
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
  );
}

function Button12() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[47.995px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
        <Icon3 />
      </div>
    </div>
  );
}

function Icon4() {
  return (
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
  );
}

function Button13() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[47.995px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
        <Icon4 />
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.997px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Icon">
          <path d="M4.16604 9.99849H15.8309" id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
          <path d="M9.99849 4.16604V15.8309" id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66641" />
        </g>
      </svg>
    </div>
  );
}

function Button14() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[47.995px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#d1d5dc] border-[1.927px] border-solid inset-0 pointer-events-none rounded-[3px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_-1px_rgba(0,0,0,0.1)]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center pl-[1.927px] pr-[1.937px] py-[1.927px] relative size-[47.995px]">
        <Icon5 />
      </div>
    </div>
  );
}

function ProductDetail9() {
  return (
    <div className="absolute h-[47.995px] left-[49px] top-[775px] w-[215.951px]" data-name="ProductDetail">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex gap-[7.991px] h-[47.995px] items-start relative w-[215.951px]">
        <Button11 />
        <Button12 />
        <Button13 />
        <Button14 />
      </div>
    </div>
  );
}

function ProductDetail10() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col h-[851.919px] items-start p-px relative shrink-0 w-[393.194px]" data-name="ProductDetail">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      <Container />
      <Container18 />
      <ProductDetail9 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[23.992px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d="M11.9962 18.9939V21.9939" id="Vector" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
          <path d={svgPaths.p13dce200} id="Vector_2" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
          <path d={svgPaths.pa13a800} id="Vector_3" stroke="var(--stroke-0, #464646)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.99936" />
        </g>
      </svg>
    </div>
  );
}

function VoiceButton() {
  return (
    <div className="absolute bg-[#feef70] box-border content-stretch flex items-center justify-center left-[300px] pl-0 pr-[0.01px] py-0 rounded-[2.15578e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] size-[63.996px] top-[766px]" data-name="VoiceButton">
      <Icon6 />
    </div>
  );
}

export default function ProductDetails() {
  return (
    <div className="bg-white content-stretch flex gap-[10px] items-center relative size-full" data-name="Product Details">
      <div aria-hidden="true" className="absolute border border-black border-solid inset-0 pointer-events-none" />
      <ProductDetail10 />
      <VoiceButton />
    </div>
  );
}
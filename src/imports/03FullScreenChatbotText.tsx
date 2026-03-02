import svgPaths from "./svg-2e6f1wnaf2";
import imgD7C6648188Ce4387Be88Ae60Bfba2F132 from "figma:asset/73661ca993f8614c64b6ae76ed9af2183063a595.png";

function Frame16() {
  return (
    <div className="absolute content-stretch cursor-pointer flex gap-[12.069px] items-center right-[12.65px] top-[12.39px]">
      <button className="content-stretch flex h-[30.412px] items-center justify-center relative shrink-0 w-[30.172px]" data-name="Resize">
        <div className="relative shrink-0 size-[15.086px]">
          <div aria-hidden="true" className="absolute border-[#ff7a1a] border-[1.077px] border-dashed inset-0 pointer-events-none" />
        </div>
      </button>
      <button className="content-stretch flex items-center justify-center relative shrink-0 size-[24.137px]" data-name="Close">
        <div className="relative shrink-0 size-[15.086px]" data-name="Vector">
          <div className="absolute inset-[-4.73%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5132 16.5132">
              <path d={svgPaths.pf495e30} id="Vector" stroke="var(--stroke-0, #FF7A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.42731" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
}

function Frame18() {
  return (
    <div className="h-[22.126px] relative w-[66.378px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.378 22.126">
        <g id="Frame 1597884514">
          <path d={svgPaths.p39dd8e00} fill="var(--fill-0, #FF7A1A)" id="Subtract" />
          <circle cx="33.189" cy="11.063" fill="var(--fill-0, #FF7A1A)" id="Ellipse 8" r="11.063" />
          <g id="Group 1">
            <path d={svgPaths.p1c1dc00} fill="var(--fill-0, #FF7A1A)" id="Ellipse 7" />
            <circle cx="11.063" cy="11.063" id="Ellipse 9" r="10.9524" stroke="var(--stroke-0, #FF7A1A)" strokeWidth="0.22126" transform="matrix(-1 0 0 1 66.3779 0)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Avatar() {
  return (
    <div className="h-[13.786px] relative shrink-0 w-[12.254px]" data-name="Avatar">
      <div className="absolute inset-[0_-7.4%_-8.53%_-0.91%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.2719 14.9624">
          <g filter="url(#filter0_d_1_871)" id="Avatar">
            <path d={svgPaths.p3cc9d400} fill="var(--fill-0, #F5F5F5)" id="Vector" stroke="var(--stroke-1, #F5F5F5)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.615149" />
            <path d={svgPaths.p3b9e4680} fill="var(--fill-0, #F5F5F5)" id="Vector_2" stroke="var(--stroke-1, #F5F5F5)" strokeMiterlimit="10" strokeWidth="0.615149" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="15.3728" id="filter0_d_1_871" width="13.841" x="-0.483735" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="0.198319" dy="0.793276" />
              <feGaussianBlur stdDeviation="0.396638" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_871" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_871" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0.198px_0.793px_0.793px_0px_rgba(0,0,0,0.25)] shrink-0 w-[19.301px]">
      <div className="h-[13.786px] overflow-clip relative shrink-0 w-[19.301px]" data-name="keyboard">
        <div className="absolute inset-[3.33%_2.38%]" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3816 12.8671">
            <path d={svgPaths.p396c23f0} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative w-full">
      <div className="bg-[#ff7a1a] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[60.577px]" data-name="Avatar Icon">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[7.659px] py-[3.064px] relative size-full">
            <Avatar />
          </div>
        </div>
      </div>
      <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[60.577px]" data-name="Keyboard Icon">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center px-[7.659px] py-[3.064px] relative size-full">
            <Frame14 />
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(8,42,50,0.2)] h-[54.43px] relative shadow-[0px_1px_4px_0px_rgba(12,12,13,0.1),0px_1px_4px_0px_rgba(12,12,13,0.05)] shrink-0 w-full" data-name="Header">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[1.77px] items-start justify-center px-[5.31px] py-[10.62px] relative size-full">
          <Frame16 />
          <div className="absolute flex h-[22.126px] items-center justify-center left-[30.09px] top-[16.37px] w-[66.378px]">
            <div className="-scale-y-100 flex-none">
              <Frame18 />
            </div>
          </div>
          <div className="-translate-x-1/2 absolute bg-[#151c2f] content-stretch flex flex-col h-[21.241px] items-end left-[calc(50%+29.26px)] rounded-[60.577px] top-[16.82px] w-[70.803px]" data-name="Component 21">
            <div aria-hidden="true" className="absolute border-[0.885px] border-solid border-white inset-0 pointer-events-none rounded-[60.577px]" />
            <Frame13 />
          </div>
        </div>
      </div>
    </div>
  );
}

function LuxiaPicBox() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">{`Ciao! Sono Luxia, l’assistente virtuale del Comune di Villafranca Piemonte. Il mio compito è aiutarti a trovare in modo semplice le informazioni e i servizi comunali che stai cercando. `}</p>
        <Frame2 />
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="bg-[#0e3a46] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tl-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Ciao Luxia, come faccio a richiedere la carta d’identità elettronica?</p>
        <Frame3 />
      </div>
    </div>
  );
}

function LuxiaPicBox1() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_845)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #0E3A46)" r="8.17484" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_845" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_845" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_845" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-[#0e3a46] inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function LuxiaPicBox2() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Prima cosa: in quale Comune ti trovi?</p>
        <Frame4 />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="bg-[#0e3a46] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tl-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Torino.</p>
        <Frame5 />
      </div>
    </div>
  );
}

function LuxiaPicBox3() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_845)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #0E3A46)" r="8.17484" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_845" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_845" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_845" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-[#0e3a46] inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function LuxiaPicBox4() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Perfetto. In generale, il Comune richiede la prenotazione online. Ti va bene se ti spiego i passaggi?</p>
        <Frame6 />
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text5() {
  return (
    <div className="bg-[#0e3a46] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tl-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Sì, grazie.</p>
        <Frame7 />
      </div>
    </div>
  );
}

function LuxiaPicBox5() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_845)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #0E3A46)" r="8.17484" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_845" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_845" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_845" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-[#0e3a46] inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function LuxiaPicBox6() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text6() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px] shadow-[0px_2.114px_2.114px_0px_rgba(0,0,0,0.25)]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Perfetto! Per richiedere la carta d’identità elettronica ti serve prenotare online, presentarti allo sportello con una foto tessera, la vecchia carta d’identità e il codice fiscale, e pagare il costo previsto. Vuoi che ti indichi il link diretto per la prenotazione a Torino?</p>
        <Frame8 />
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text7() {
  return (
    <div className="bg-[#0e3a46] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tl-[5.285px]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Sì, grazie.</p>
        <Frame9 />
      </div>
    </div>
  );
}

function LuxiaPicBox7() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_845)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #0E3A46)" r="8.17484" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_845" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_845" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_845" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-[#0e3a46] inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function LuxiaPicBox8() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text8() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Puoi prenotare dal portale del Comune di Torino. Una volta fatto l’appuntamento, riceverai la carta entro pochi giorni. Vuoi sapere anche i tempi di consegna?</p>
        <Frame10 />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-start justify-center relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text9() {
  return (
    <div className="bg-[#0e3a46] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tl-[5.285px]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Sì, per favore.</p>
        <Frame11 />
      </div>
    </div>
  );
}

function LuxiaPicBox9() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_845)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #0E3A46)" r="8.17484" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_845" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_845" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_845" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-[#0e3a46] inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function LuxiaPicBox10() {
  return (
    <div className="absolute contents inset-0" data-name="Luxia pic box">
      <div className="absolute inset-[0_-4.85%_-9.7%_-4.85%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17.9351 17.9351">
          <g filter="url(#filter0_d_1_835)" id="Back circle">
            <circle cx="8.96755" cy="8.17484" fill="var(--fill-0, #111827)" fillOpacity="0.5" r="8.17484" shapeRendering="crispEdges" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17.9351" id="filter0_d_1_835" width="17.9351" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="0.792712" />
              <feGaussianBlur stdDeviation="0.396356" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_1_835" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_1_835" mode="normal" result="shape" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute inset-[20.95%_27.86%]" data-name="Luxia Logo White">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7.23895 9.49947">
          <path clipRule="evenodd" d={svgPaths.p119d53f0} fill="var(--fill-0, white)" fillRule="evenodd" id="Real" />
        </svg>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-end justify-end relative shrink-0 text-[#a3a3a3]">
      <p className="relative shrink-0 text-right">Luxia</p>
      <p className="relative shrink-0 w-[4.228px] whitespace-pre-wrap">,</p>
      <p className="relative shrink-0">3:30 pm</p>
    </div>
  );
}

function Text10() {
  return (
    <div className="bg-[rgba(17,24,39,0.5)] flex-[1_0_0] min-h-px min-w-px relative rounded-bl-[5.285px] rounded-br-[5.285px] rounded-tr-[5.285px]" data-name="Text">
      <div className="content-stretch flex flex-col font-['Inter:Regular',sans-serif] font-normal gap-[1.057px] items-start leading-[1.1] not-italic p-[5.285px] relative text-[8.46px] tracking-[0.1692px] w-full">
        <p className="min-w-full relative shrink-0 text-[#d9d9d9] w-[min-content] whitespace-pre-wrap">Di solito la carta arriva entro 6 giorni lavorativi all’indirizzo che indichi. Nel frattempo ti rilasciano un foglio provvisorio valido come documento. Vuoi che ti dica anche cosa serve nel caso tu debba richiederla per un minore?</p>
        <Frame12 />
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[2.114px] items-start relative shrink-0">
      <div className="content-stretch flex items-center relative shrink-0 w-[41.043px]" data-name="Language Switch">
        <div className="content-stretch flex gap-[7.046px] items-center relative shrink-0 w-[41.043px]" data-name="Language">
          <div className="overflow-clip relative shrink-0 size-[13.212px]" data-name="Language type">
            <div className="absolute inset-[5.78%_66.1%_5.78%_2.65%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.12871 11.6842">
                <path d={svgPaths.p106ca180} fill="var(--fill-0, #51A866)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[5.78%_3.6%_5.78%_65.15%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.12871 11.6842">
                <path d={svgPaths.p266c5b80} fill="var(--fill-0, #DD6D63)" id="Vector" />
              </svg>
            </div>
            <div className="absolute inset-[3.13%_34.85%_3.13%_33.9%]" data-name="Vector">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.12871 12.3861">
                <path d={svgPaths.p23ca1700} fill="var(--fill-0, white)" id="Vector" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col font-['Roboto:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[7.89px] text-white tracking-[0.128px] whitespace-nowrap" style={{ fontVariationSettings: "'wdth' 100" }}>
            <p className="leading-[11.278px]">IT</p>
          </div>
          <div className="h-[3.058px] relative shrink-0 w-[3.531px]">
            <div className="absolute inset-[-10.8%_-9.36%_-6.48%_-9.36%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.19174 3.58625">
                <path d={svgPaths.p2a3597d0} id="Vector 1" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeWidth="0.660593" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Roboto:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[9.51px] text-white" style={{ fontVariationSettings: "'wdth' 100" }}>
        Type a message
      </p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex gap-[8.456px] items-center justify-end relative shrink-0">
      <div className="relative shrink-0 size-[12.683px]" data-name="Microphon01">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.6834 12.6834">
          <circle cx="6.34169" cy="6.34169" id="Ellipse 2" r="5.81322" stroke="var(--stroke-0, white)" strokeWidth="1.05695" />
        </svg>
        <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[8.456px] left-[calc(50%+0.1px)] top-[calc(50%-0.08px)] w-[6.107px]" data-name="Microphon01">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.10682 8.45559">
            <path d={svgPaths.p2a611800} fill="var(--fill-0, white)" id="Microphon" />
          </svg>
        </div>
      </div>
      <button className="block cursor-pointer h-[12.683px] relative shrink-0 w-[15.062px]" data-name="Send">
        <div className="absolute h-[12.683px] left-0 top-0 w-[15.062px]" data-name="send">
          <div className="absolute inset-[2.1%_5.53%_2.1%_0]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.2282 12.1496">
              <path d={svgPaths.pbd17000} fill="var(--fill-0, white)" id="send" />
            </svg>
          </div>
        </div>
      </button>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start relative shrink-0">
      <Frame15 />
    </div>
  );
}

function Message() {
  return (
    <div className="bg-[rgba(255,122,26,0.2)] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[36px]" data-name="Message">
      <div aria-hidden="true" className="absolute border-[1.057px] border-solid border-white inset-0 pointer-events-none rounded-[36px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[6.342px] relative size-full">
          <Frame1 />
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[397.5px] top-[-10.3px]">
      <div className="absolute h-[410px] left-[397.5px] top-[-10.3px] w-[346px]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 346 410">
          <ellipse cx="173" cy="205" fill="url(#paint0_radial_1_819)" id="Ellipse 11" rx="173" ry="205" />
          <defs>
            <radialGradient cx="0" cy="0" gradientTransform="translate(173 205) rotate(90) scale(205 173)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_819" r="1">
              <stop offset="0.05" stopColor="#FF7A1A" />
              <stop offset="1" stopColor="#737373" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute h-[375px] left-[445.5px] top-[24.7px] w-[250px]" data-name="d7c66481-88ce-4387-be88-ae60bfba2f13 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgD7C6648188Ce4387Be88Ae60Bfba2F132} />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="flex-[1_0_0] h-[399.527px] min-h-px min-w-px relative">
      <div className="absolute blur-[2.114px] content-stretch flex flex-col gap-[2.114px] h-[399.527px] items-center justify-end left-0 overflow-clip top-[-5.3px] w-[405.34px]" data-name="Chatbot& Avatar (Chat)">
        <div className="absolute content-stretch flex flex-col gap-[7.927px] items-center justify-end left-[8.46px] overflow-clip right-[8.46px] top-[42.28px]">
          <div className="content-stretch flex gap-[4.228px] items-start relative shrink-0 w-full" data-name="Chat Bubble 1">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox />
            </div>
            <Text />
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start justify-end relative shrink-0 w-full" data-name="Chat Bubble 2">
            <Text1 />
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox1 />
            </div>
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start relative shrink-0 w-full" data-name="Chat Bubble 3">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox2 />
            </div>
            <Text2 />
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start justify-end relative shrink-0 w-full" data-name="Chat Bubble 4">
            <Text3 />
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox3 />
            </div>
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start relative shrink-0 w-full" data-name="Chat Bubble 5">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox4 />
            </div>
            <Text4 />
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start justify-end relative shrink-0 w-full" data-name="Chat Bubble 6">
            <Text5 />
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox5 />
            </div>
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start relative shrink-0 w-full" data-name="Chat Bubble 7">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox6 />
            </div>
            <Text6 />
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start justify-end opacity-0 relative shrink-0 w-full" data-name="Chat Bubble 8">
            <Text7 />
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox7 />
            </div>
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start opacity-0 relative shrink-0 w-full" data-name="Chat Bubble 9">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox8 />
            </div>
            <Text8 />
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start justify-end opacity-0 relative shrink-0 w-full" data-name="Chat Bubble 10">
            <Text9 />
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox9 />
            </div>
          </div>
          <div className="content-stretch flex gap-[4.228px] items-start opacity-0 relative shrink-0 w-full" data-name="Chat Bubble 11">
            <div className="relative shrink-0 size-[16.35px]" data-name="Profile Pic">
              <LuxiaPicBox10 />
            </div>
            <Text10 />
          </div>
        </div>
        <div className="absolute bottom-0 content-stretch flex h-[28.009px] items-end justify-center left-0 px-[7.927px] py-[1.057px] right-0" data-name="Typing bar">
          <div className="flex flex-[1_0_0] flex-row items-end self-stretch">
            <Message />
          </div>
        </div>
      </div>
      <Group />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex h-[398.997px] items-start pl-[12px] relative shrink-0 w-[759.943px]">
      <Frame19 />
    </div>
  );
}

export default function Component03FullScreenChatbotText() {
  return (
    <div className="content-stretch flex flex-col gap-[12.683px] items-start relative size-full" data-name="03. Full Screen Chatbot& Text" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 761 475.63\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'0.25\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(28.55 -31.65 50.64 45.68 0.0000046763 486)\\'><stop stop-color=\\'rgba(225,103,35,1)\\' offset=\\'0.32303\\'/><stop stop-color=\\'rgba(229,122,63,0.875)\\' offset=\\'0.40428\\'/><stop stop-color=\\'rgba(233,141,90,0.75)\\' offset=\\'0.48554\\'/><stop stop-color=\\'rgba(240,179,145,0.5)\\' offset=\\'0.64804\\'/><stop stop-color=\\'rgba(255,255,255,0)\\' offset=\\'0.80288\\'/></radialGradient></defs></svg>'), url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 761 475.63\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-49.15 40.3 -63.388 -72.32 761 18.5)\\'><stop stop-color=\\'rgba(8,42,50,1)\\' offset=\\'0.020727\\'/><stop stop-color=\\'rgba(12,63,76,0.75)\\' offset=\\'0.12765\\'/><stop stop-color=\\'rgba(16,85,101,0.5)\\' offset=\\'0.23457\\'/><stop stop-color=\\'rgba(24,128,152,0)\\' offset=\\'0.77504\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(17, 24, 39) 0%, rgb(17, 24, 39) 100%)" }}>
      <Header />
      <Frame17 />
    </div>
  );
}
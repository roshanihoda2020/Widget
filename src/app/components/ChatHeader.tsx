import svgPaths from "../../imports/svg-2e6f1wnaf2";

interface ChatHeaderProps {
  onClose?: () => void;
  onFullscreen?: () => void;
}

function Logo() {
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
    <div className="h-[13.786px] relative shrink-0 w-[12.254px]">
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

function KeyboardIcon() {
  return (
    <div className="content-stretch flex flex-col items-start relative shadow-[0.198px_0.793px_0.793px_0px_rgba(0,0,0,0.25)] shrink-0 w-[19.301px]">
      <div className="h-[13.786px] overflow-clip relative shrink-0 w-[19.301px]">
        <div className="absolute inset-[3.33%_2.38%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.3816 12.8671">
            <path d={svgPaths.p396c23f0} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function ToggleButtons() {
  return (
    <div className="bg-[#151c2f] content-stretch flex flex-col h-[21.241px] items-end rounded-[60.577px] w-[70.803px]">
      <div aria-hidden="true" className="absolute border-[0.885px] border-solid border-white inset-0 pointer-events-none rounded-[60.577px]" />
      <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative w-full">
        <div className="bg-[#ff7a1a] flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[60.577px]">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[7.659px] py-[3.064px] relative size-full">
              <Avatar />
            </div>
          </div>
        </div>
        <div className="flex-[1_0_0] h-full min-h-px min-w-px relative rounded-[60.577px]">
          <div className="flex flex-row items-center justify-center size-full">
            <div className="content-stretch flex items-center justify-center px-[7.659px] py-[3.064px] relative size-full">
              <KeyboardIcon />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ChatHeader({ onClose, onFullscreen }: ChatHeaderProps) {
  return (
    <div className="bg-[rgba(8,42,50,0.2)] h-[54.43px] relative shadow-[0px_1px_4px_0px_rgba(12,12,13,0.1),0px_1px_4px_0px_rgba(12,12,13,0.05)] shrink-0 w-full">
      <div className="flex flex-row justify-center size-full">
        <div className="content-stretch flex gap-[1.77px] items-start justify-center px-[5.31px] py-[10.62px] relative size-full">
          {/* Controls */}
          <div className="absolute content-stretch cursor-pointer flex gap-[12.069px] items-center right-[12.65px] top-[12.39px]">
            <button 
              onClick={onFullscreen}
              className="content-stretch flex h-[30.412px] items-center justify-center relative shrink-0 w-[30.172px] hover:opacity-80 transition-opacity"
            >
              <div className="relative shrink-0 size-[15.086px]">
                <div aria-hidden="true" className="absolute border-[#ff7a1a] border-[1.077px] border-dashed inset-0 pointer-events-none" />
              </div>
            </button>
            <button 
              onClick={onClose}
              className="content-stretch flex items-center justify-center relative shrink-0 size-[24.137px] hover:opacity-80 transition-opacity"
            >
              <div className="relative shrink-0 size-[15.086px]">
                <div className="absolute inset-[-4.73%]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5132 16.5132">
                    <path d={svgPaths.pf495e30} id="Vector" stroke="var(--stroke-0, #FF7A1A)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.42731" />
                  </svg>
                </div>
              </div>
            </button>
          </div>

          {/* Logo */}
          <div className="absolute flex h-[22.126px] items-center justify-center left-[30.09px] top-[16.37px] w-[66.378px]">
            <div className="-scale-y-100 flex-none">
              <Logo />
            </div>
          </div>

          {/* Toggle Buttons */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[16.82px]" style={{ left: 'calc(50% + 29.26px)' }}>
            <ToggleButtons />
          </div>
        </div>
      </div>
    </div>
  );
}

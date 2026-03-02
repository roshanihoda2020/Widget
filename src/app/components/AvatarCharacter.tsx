import avatar from "../../assets/avatar.png";

export function AvatarCharacter() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Glow stays fixed */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          className="absolute w-[560px] h-[560px] opacity-90"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 346 410"
        >
          <ellipse cx="173" cy="205" fill="url(#paint0)" rx="173" ry="205" />
          <defs>
            <radialGradient
              id="paint0"
              cx="0"
              cy="0"
              r="1"
              gradientUnits="userSpaceOnUse"
              gradientTransform="translate(173 205) rotate(90) scale(205 173)"
            >
              <stop offset="0.05" stopColor="#FF7A1A" />
              <stop offset="1" stopColor="#737373" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>
      </div>

      {/* Avatar size locked to viewport (NOT parent %) */}
      <div className="absolute inset-0 flex items-end justify-center pb-[6vh]">
        <img
          src={avatar}
          alt="AI Assistant Character"
          draggable={false}
          className="select-none object-contain drop-shadow-2xl"
          style={{
            height: "72vh",       // <-- stable: based on viewport
            maxHeight: "820px",   // <-- cap for huge screens
            width: "auto"
          }}
        />
      </div>
    </div>
  );
}
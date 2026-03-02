interface ChatMessageProps {
  message: string;
  isBot: boolean;
  timestamp: string;
}

export function ChatMessage({ message, isBot, timestamp }: ChatMessageProps) {
  return (
    <div className={`w-full flex ${isBot ? "justify-start" : "justify-end"}`}>
      <div className={`flex items-start gap-3 ${isBot ? "" : "flex-row-reverse"}`}>
        <div className="shrink-0 w-[18px] h-[18px] mt-[10px]">
          <svg className="block w-full h-full" viewBox="0 0 18 18" fill="none">
            <circle
              cx="9"
              cy="9"
              r="8"
              fill={isBot ? "rgba(17,24,39,0.5)" : "rgba(14,116,144,0.45)"}
            />
          </svg>
        </div>

        <div
          className={[
            "backdrop-blur-md",
            "shadow-[0px_10px_26px_0px_rgba(0,0,0,0.25)]",
            "rounded-[18px]",
            "px-[24px] py-[18px]",
            "max-w-[680px]",
            isBot
              ? "bg-[rgba(17,24,39,0.50)] text-white"
              : "bg-[rgba(14,116,144,0.38)] text-white"
          ].join(" ")}
        >
          <div className="text-[18px] leading-[1.6]">{message}</div>
          <div className="mt-[10px] text-[13px] opacity-80">
            {isBot ? "HODHOD" : "You"}, {timestamp}
          </div>
        </div>
      </div>
    </div>
  );
}
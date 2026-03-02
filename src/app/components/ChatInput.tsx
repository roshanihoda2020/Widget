import { useCallback } from "react";

interface ChatInputProps {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
}

export function ChatInput({ value, onChange, onSend }: ChatInputProps) {
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") onSend();
    },
    [onSend]
  );

  return (
    <div className="w-full">
      <div className="w-full rounded-[18px] bg-[rgba(255,122,26,0.18)]] backdrop-blur-md border border-[rgba(255,255,255,0.10)] shadow-[0px_10px_26px_0px_rgba(0,0,0,0.25)] px-[16px] py-[14px]">
        <div className="flex items-center gap-[12px]">
          <div className="w-2.5 h-2.5 rounded-full bg-[rgba(255,122,26,0.95)]" />

          <input
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none text-white placeholder:text-white/60 text-[18px]"
          />

          <button
            type="button"
            onClick={onSend}
            className="w-[46px] h-[46px] rounded-[14px] bg-[rgba(255,122,26,0.95)] hover:bg-[rgba(255,122,26,1)] active:scale-[0.98] transition flex items-center justify-center"
            aria-label="Send message"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M4 12L20 4L13 20L11 13L4 12Z" fill="white" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
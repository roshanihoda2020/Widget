import { useState, useRef, useEffect } from "react";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessage } from "./components/ChatMessage";
import { ChatInput } from "./components/ChatInput";
import { AvatarCharacter } from "./components/AvatarCharacter";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: string;
}

const AI_RESPONSES = [
  "Hello! I'm Luxia, the virtual assistant. How can I help you today?",
  "That's a great question! Let me help you with that.",
  "I understand. Let me provide you with the information you need.",
  "Is there anything else I can assist you with?",
  "I'm here to help! Feel free to ask me anything.",
  "Great! I'll guide you through the process step by step.",
  "Perfect! Let me explain how that works.",
  "I can definitely help you with that. Here's what you need to know...",
  "That's correct! Is there anything else you'd like to know?",
  "I'm glad I could help! Do you have any other questions?"
];

function getTimeString() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? "pm" : "am";
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, "0")} ${ampm}`;
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Ciao! Sono Luxia, l'assistente virtuale del Comune di Villafranca Piemonte. Il mio compito è aiutarti a trovare in modo semplice le informazioni e i servizi comunali che stai cercando.",
      isBot: true,
      timestamp: "3:30 pm"
    }
  ]);

  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(2);

  // Always keep view pinned to bottom
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: idRef.current++,
      text: inputValue,
      isBot: false,
      timestamp: getTimeString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const randomResponse =
        AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];

      const botMessage: Message = {
        id: idRef.current++,
        text: randomResponse,
        isBot: true,
        timestamp: getTimeString()
      };

      setMessages((prev) => [...prev, botMessage]);
      setIsTyping(false);
    }, 900 + Math.random() * 900);
  };

  const CHAT_COL = "w-full max-w-[760px]";

  return (
    <div
      className="h-screen w-full overflow-hidden flex flex-col"  // <-- stable full height
      style={{
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 761 475.63\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'0.25\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(28.55 -31.65 50.64 45.68 0.0000046763 486)\\'><stop stop-color=\\'rgba(225,103,35,1)\\' offset=\\'0.32303\\'/><stop stop-color=\\'rgba(229,122,63,0.875)\\' offset=\\'0.40428\\'/><stop stop-color=\\'rgba(233,141,90,0.75)\\' offset=\\'0.48554\\'/><stop stop-color=\\'rgba(240,179,145,0.5)\\' offset=\\'0.64804\\'/><stop stop-color=\\'rgba(255,255,255,0)\\' offset=\\'0.80288\\'/></radialGradient></defs></svg>'), url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 761 475.63\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(-49.15 40.3 -63.388 -72.32 761 18.5)\\'><stop stop-color=\\'rgba(8,42,50,1)\\' offset=\\'0.020727\\'/><stop stop-color=\\'rgba(12,63,76,0.75)\\' offset=\\'0.12765\\'/><stop stop-color=\\'rgba(16,85,101,0.5)\\' offset=\\'0.23457\\'/><stop stop-color=\\'rgba(24,128,152,0)\\' offset=\\'0.77504\\'/></radialGradient></defs></svg>'), linear-gradient(90deg, rgb(17, 24, 39) 0%, rgb(17, 24, 39) 100%)"
      }}
    >
      <ChatHeader
        onClose={() => console.log("Close clicked")}
        onFullscreen={() => console.log("Fullscreen clicked")}
      />

      {/* MAIN area must be min-h-0 so children can scroll correctly */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <div className="h-full flex min-h-0">
          {/* LEFT (chat) locked */}
          <div className="w-full lg:basis-1/2 lg:flex-none min-h-0 overflow-hidden">
            <div className="h-full min-h-0 px-[20px] pt-[20px] pb-[18px]">
              <div className="h-full min-h-0 flex flex-col">
                {/* Scroll zone */}
                <div
                  ref={scrollRef}
                  className="flex-1 min-h-0 overflow-y-auto pr-2"
                  style={{
                    scrollbarWidth: "thin",
                    scrollbarColor: "rgba(255, 122, 26, 0.3) transparent"
                  }}
                >
                  {/* Always start from bottom */}
                  <div className={`${CHAT_COL} min-h-full flex flex-col justify-end`}>
                    <div className="flex flex-col gap-[16px] pb-[14px]">
                      {messages.map((m) => (
                        <ChatMessage
                          key={m.id}
                          message={m.text}
                          isBot={m.isBot}
                          timestamp={m.timestamp}
                        />
                      ))}

                      {isTyping && (
                        <div className="w-full animate-fadeIn">
                          <div className="flex gap-[10px] items-start w-full">
                            <div className="relative shrink-0 size-[18px] mt-[10px]">
                              <svg className="block size-full" fill="none" viewBox="0 0 18 18">
                                <circle cx="9" cy="9" r="8" fill="rgba(17,24,39,0.5)" />
                              </svg>
                            </div>

                            <div className="bg-[rgba(17,24,39,0.5)] rounded-[16px] px-[16px] py-[12px] shadow-[0px_6px_18px_0px_rgba(0,0,0,0.25)]">
                              <div className="flex gap-2 items-center h-[16px]">
                                <span className="w-2 h-2 bg-gray-200 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                                <span className="w-2 h-2 bg-gray-200 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                                <span className="w-2 h-2 bg-gray-200 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Input is its own frame and always pinned */}
                <div className="mt-auto">
                  <div className={CHAT_COL}>
                    <ChatInput value={inputValue} onChange={setInputValue} onSend={handleSendMessage} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT (avatar) locked */}
          <div className="hidden lg:block lg:basis-1/2 lg:flex-none min-h-0 overflow-hidden">
            <div className="h-full min-h-0 relative overflow-hidden">
              <AvatarCharacter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
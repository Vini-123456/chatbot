import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { MessageBubble } from "./MessageBubble";
import { TypingIndicator } from "./TypingIndicator";
import type { Message } from "@/lib/chatStore";

interface Props {
  messages: Message[];
  typing: boolean;
}

const suggestions = [
  "What can you remember?",
  "Write me a Python function",
  "Explain context memory",
  "My name is Alex",
];

export const ChatWindow = ({ messages, typing }: Props) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, typing]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-xl animate-fade-up">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-glow mb-6">
            <Sparkles className="w-7 h-7 text-primary-foreground" />
          </div>
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2">
            How can I help you today?
          </h2>
          <p className="text-muted-foreground mb-8">
            I'm Aether — an AI assistant that remembers our conversation.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {suggestions.map((s) => (
              <div
                key={s}
                className="glass rounded-2xl px-4 py-3 text-sm text-left text-muted-foreground"
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6">
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        {messages.map((m) => (
          <MessageBubble key={m.id} message={m} />
        ))}
        {typing && (
          <div className="animate-fade-up">
            <TypingIndicator />
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};

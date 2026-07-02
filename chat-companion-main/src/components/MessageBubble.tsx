import ReactMarkdown from "react-markdown";
import { Bot, User } from "lucide-react";
import type { Message } from "@/lib/chatStore";

const formatTime = (ts: number) =>
  new Date(ts).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export const MessageBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === "user";
  return (
    <div className={`flex gap-3 animate-fade-up ${isUser ? "flex-row-reverse" : ""}`}>
      <div
        className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
          isUser
            ? "bg-primary/20 text-primary"
            : "bg-accent/20 text-accent"
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>
      <div className={`flex flex-col gap-1 max-w-[78%] ${isUser ? "items-end" : "items-start"}`}>
        <div
          className={`px-4 py-2.5 rounded-2xl prose-chat text-[0.95rem] leading-relaxed ${
            isUser ? "bubble-user rounded-tr-sm" : "bubble-bot rounded-tl-sm"
          }`}
        >
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
        <span className="text-[0.7rem] text-muted-foreground px-1">
          {formatTime(message.createdAt)}
        </span>
      </div>
    </div>
  );
};

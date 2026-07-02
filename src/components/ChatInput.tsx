import { useEffect, useRef, useState } from "react";
import { SendHorizonal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSend, disabled }: Props) => {
  const [value, setValue] = useState("");
  const ref = useRef<HTMLTextAreaElement>(null);

  // Auto-grow textarea
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 180) + "px";
  }, [value]);

  const submit = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue("");
  };

  return (
    <div className="glass rounded-3xl p-2 flex items-end gap-2 shadow-soft">
      <textarea
        ref={ref}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            submit();
          }
        }}
        rows={1}
        placeholder="Message Aether…"
        className="flex-1 resize-none bg-transparent outline-none px-4 py-3 text-foreground placeholder:text-muted-foreground max-h-[180px]"
      />
      <Button
        size="icon"
        onClick={submit}
        disabled={disabled || !value.trim()}
        className="rounded-2xl h-11 w-11 bg-gradient-to-br from-primary to-primary-glow hover:opacity-90 disabled:opacity-40"
        aria-label="Send message"
      >
        <SendHorizonal className="w-5 h-5" />
      </Button>
    </div>
  );
};

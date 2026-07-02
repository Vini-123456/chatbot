import { useEffect, useMemo, useState } from "react";
import { Menu } from "lucide-react";
import { ChatSidebar } from "@/components/ChatSidebar";
import { ChatWindow } from "@/components/ChatWindow";
import { ChatInput } from "@/components/ChatInput";
import {
  type Conversation,
  type Message,
  deriveTitle,
  loadActiveId,
  loadConversations,
  newConversation,
  saveActiveId,
  saveConversations,
  uid,
} from "@/lib/chatStore";
import { responseDelay, simulateReply } from "@/lib/simulateAI";
import { sendMessage } from "@/lib/api";

const Index = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Hydrate from localStorage (PostgreSQL stand-in)
  useEffect(() => {
    const stored = loadConversations();
    if (stored.length === 0) {
      const fresh = newConversation();
      setConversations([fresh]);
      setActiveId(fresh.id);
    } else {
      setConversations(stored);
      const stash = loadActiveId();
      setActiveId(stash && stored.find((c) => c.id === stash) ? stash : stored[0].id);
    }
  }, []);

  // Persist
  useEffect(() => {
    if (conversations.length) saveConversations(conversations);
  }, [conversations]);
  useEffect(() => {
    saveActiveId(activeId);
  }, [activeId]);

  const active = useMemo(
    () => conversations.find((c) => c.id === activeId) ?? null,
    [conversations, activeId]
  );

  const updateActive = (updater: (c: Conversation) => Conversation) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === activeId ? updater(c) : c))
    );
  };

  const handleNew = () => {
    const fresh = newConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveId(fresh.id);
    setSidebarOpen(false);
  };

  const handleSelect = (id: string) => {
    setActiveId(id);
    setSidebarOpen(false);
  };

  const handleDelete = (id: string) => {
    setConversations((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (id === activeId) {
        if (next.length) setActiveId(next[0].id);
        else {
          const fresh = newConversation();
          setActiveId(fresh.id);
          return [fresh];
        }
      }
      return next;
    });
  };

  const handleSend = async (text: string) => {
    if (!active) return;

    const userMsg: Message = {
      id: uid(),
      role: "user",
      content: text,
      createdAt: Date.now(),
    };

    const isFirst = active.messages.length === 0;
    const historySnapshot = [...active.messages, userMsg];

    updateActive((c) => ({
      ...c,
      title: isFirst ? deriveTitle(text) : c.title,
      messages: historySnapshot,
      updatedAt: Date.now(),
    }));

    setTyping(true);

    // Try the real backend; on failure (expected for now) simulate locally.
    let reply: string;
    try {
      const res = await sendMessage({
        conversation_id: active.id,
        message: text,
        history: historySnapshot.map((m) => ({ role: m.role, content: m.content })),
      });
      reply = res.reply;
    } catch {
      await new Promise((r) => setTimeout(r, responseDelay()));
      reply = simulateReply(text, historySnapshot);
    }

    const botMsg: Message = {
      id: uid(),
      role: "assistant",
      content: reply,
      createdAt: Date.now(),
    };

    setTyping(false);
    updateActive((c) => ({
      ...c,
      messages: [...c.messages, botMsg],
      updatedAt: Date.now(),
    }));
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={handleSelect}
        onNew={handleNew}
        onDelete={handleDelete}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-14 px-4 flex items-center gap-3 border-b border-border/50 glass">
          <button
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-sm font-medium truncate">
            {active?.title ?? "New chat"}
          </h1>
        </header>

        <ChatWindow messages={active?.messages ?? []} typing={typing} />

        <div className="px-4 pb-4 md:px-6 md:pb-6">
          <div className="max-w-3xl mx-auto">
            <ChatInput onSend={handleSend} disabled={typing} />
            <p className="text-center text-[0.7rem] text-muted-foreground mt-2">
              Aether can make mistakes. Conversations are stored locally in your browser.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;

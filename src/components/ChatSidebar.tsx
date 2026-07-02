import { MessageSquare, Plus, Sparkles, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Conversation } from "@/lib/chatStore";

interface Props {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  open: boolean;
  onClose: () => void;
}

export const ChatSidebar = ({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  open,
  onClose,
}: Props) => {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-background/60 backdrop-blur-sm z-30 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-40 w-72 bg-sidebar border-r border-sidebar-border flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center shadow-glow">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-sidebar-foreground">Aether</h1>
              <p className="text-[0.7rem] text-muted-foreground">Context-aware AI</p>
            </div>
          </div>
          <button
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3">
          <Button
            onClick={onNew}
            className="w-full justify-start gap-2 rounded-xl bg-secondary hover:bg-secondary/70 text-secondary-foreground border border-sidebar-border"
          >
            <Plus className="w-4 h-4" />
            New chat
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 mt-4 pb-4">
          <p className="px-3 text-[0.7rem] uppercase tracking-wider text-muted-foreground mb-2">
            Recent
          </p>
          {conversations.length === 0 && (
            <p className="px-3 text-xs text-muted-foreground italic">No conversations yet</p>
          )}
          <ul className="space-y-1">
            {conversations.map((c) => {
              const active = c.id === activeId;
              return (
                <li key={c.id}>
                  <div
                    className={`group flex items-center gap-2 px-3 py-2 rounded-xl cursor-pointer transition-colors ${
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : "hover:bg-sidebar-accent/50 text-sidebar-foreground"
                    }`}
                    onClick={() => onSelect(c.id)}
                  >
                    <MessageSquare className="w-4 h-4 shrink-0 opacity-70" />
                    <span className="flex-1 truncate text-sm">{c.title}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDelete(c.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive transition-opacity"
                      aria-label="Delete conversation"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <p className="text-[0.7rem] text-muted-foreground leading-relaxed">
            Memory simulated in <span className="text-foreground">localStorage</span>. Ready for
            PostgreSQL.
          </p>
        </div>
      </aside>
    </>
  );
};

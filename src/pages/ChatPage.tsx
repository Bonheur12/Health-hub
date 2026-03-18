import { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ChatBubble } from "@/components/chat/ChatBubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Loader2, MessageSquare } from "lucide-react";
import { useConversations, useMessages } from "@/hooks/useChat";
import { useAuth } from "@/contexts/AuthContext";

export default function ChatPage() {
  const { user } = useAuth();
  const { conversations, isLoading: loadingConvos } = useConversations();
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const { messages, isLoading: loadingMessages, sendMessage } = useMessages(activeConvoId);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-select first conversation
  useEffect(() => {
    if (!activeConvoId && conversations.length > 0) {
      setActiveConvoId(conversations[0].id);
    }
  }, [conversations, activeConvoId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    sendMessage.mutate(input);
    setInput("");
  };

  const activeConvo = conversations.find((c) => c.id === activeConvoId);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col px-4 py-8 lg:flex-row lg:gap-6 lg:px-8" style={{ height: "calc(100vh - 4rem)" }}>
        {/* Contacts sidebar */}
        <div className="mb-4 flex gap-3 overflow-x-auto lg:mb-0 lg:w-72 lg:shrink-0 lg:flex-col lg:overflow-x-visible">
          <h2 className="hidden text-lg font-semibold text-foreground lg:block">Conversations</h2>
          {loadingConvos ? (
            <div className="flex items-center gap-2 text-muted-foreground p-3">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading...
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-3 text-sm text-muted-foreground">No conversations yet. Book an appointment to start chatting with a doctor.</div>
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveConvoId(c.id)}
                className={`flex shrink-0 items-center gap-3 rounded-xl border p-3 transition-brand lg:w-full ${
                  activeConvoId === c.id ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-secondary"
                }`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {c.other_profile?.full_name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "?"}
                </div>
                <div className="hidden text-left lg:block">
                  <p className="text-sm font-medium text-foreground">{c.other_profile?.full_name || "Unknown"}</p>
                  <p className="text-xs text-muted-foreground">{c.other_profile?.specialization || ""}</p>
                </div>
              </button>
            ))
          )}
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col rounded-2xl border border-border bg-card">
          {activeConvo ? (
            <>
              <div className="flex items-center gap-3 border-b border-border px-5 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {activeConvo.other_profile?.full_name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "?"}
                </div>
                <div>
                  <p className="font-medium text-foreground">{activeConvo.other_profile?.full_name}</p>
                  <p className="text-xs text-muted-foreground">{activeConvo.other_profile?.specialization || ""}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5">
                {loadingMessages ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                  </div>
                ) : messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                    <MessageSquare className="h-8 w-8 mb-2" />
                    <p className="text-sm">No messages yet. Say hello!</p>
                  </div>
                ) : (
                  messages.map((m) => (
                    <ChatBubble
                      key={m.id}
                      isMe={m.sender_id === user?.id}
                      text={m.content}
                      time={new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    />
                  ))
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="flex items-center gap-2 border-t border-border p-4">
                <Input
                  placeholder="Type a message…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1"
                />
                <Button size="icon" onClick={handleSend} disabled={sendMessage.isPending}>
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-1 items-center justify-center text-muted-foreground">
              <div className="text-center">
                <MessageSquare className="mx-auto h-10 w-10 mb-3" />
                <p>Select a conversation to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

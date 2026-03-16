import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ChatBubble } from "@/components/chat/ChatBubble";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Paperclip } from "lucide-react";
import { chatMessages, doctors } from "@/data/mockData";

const contacts = doctors.slice(0, 4);

export default function ChatPage() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [activeContact, setActiveContact] = useState(0);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: String(messages.length + 1), sender: "patient", text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), avatar: "" }]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto flex max-w-6xl flex-col px-4 py-8 lg:flex-row lg:gap-6 lg:px-8" style={{ height: "calc(100vh - 4rem)" }}>
        {/* Contacts sidebar */}
        <div className="mb-4 flex gap-3 overflow-x-auto lg:mb-0 lg:w-72 lg:shrink-0 lg:flex-col lg:overflow-x-visible">
          <h2 className="hidden text-lg font-semibold text-foreground lg:block">Conversations</h2>
          {contacts.map((c, i) => (
            <button
              key={c.id}
              onClick={() => setActiveContact(i)}
              className={`flex shrink-0 items-center gap-3 rounded-xl border p-3 transition-brand lg:w-full ${
                activeContact === i ? "border-primary bg-primary/5" : "border-border bg-card hover:bg-secondary"
              }`}
            >
              <img src={c.image} alt={c.name} className="h-10 w-10 rounded-full object-cover" />
              <div className="hidden text-left lg:block">
                <p className="text-sm font-medium text-foreground">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.specialization}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Chat area */}
        <div className="flex flex-1 flex-col rounded-2xl border border-border bg-card">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-border px-5 py-3">
            <img src={contacts[activeContact].image} alt="" className="h-10 w-10 rounded-full object-cover" />
            <div>
              <p className="font-medium text-foreground">{contacts[activeContact].name}</p>
              <p className="text-xs text-success">Online</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5">
            {messages.map((m) => (
              <ChatBubble key={m.id} isMe={m.sender === "patient"} text={m.text} time={m.time} avatar={m.sender === "doctor" ? contacts[activeContact].image : undefined} />
            ))}
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-success" />
              {contacts[activeContact].name} is typing…
            </div>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-border p-4">
            <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5" /></Button>
            <Input
              placeholder="Type a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              className="flex-1"
            />
            <Button size="icon" onClick={sendMessage}><Send className="h-5 w-5" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}

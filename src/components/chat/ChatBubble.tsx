interface ChatBubbleProps {
  isMe: boolean;
  text: string;
  time: string;
  avatar?: string;
}

export function ChatBubble({ isMe, text, time, avatar }: ChatBubbleProps) {
  return (
    <div className={`flex ${isMe ? "justify-end" : "justify-start"} mb-4`}>
      {!isMe && avatar && (
        <img src={avatar} alt="" className="mr-2 h-8 w-8 shrink-0 self-end rounded-full object-cover" />
      )}
      <div
        className={`max-w-[70%] rounded-2xl px-4 py-3 ${
          isMe
            ? "rounded-br-sm bg-primary text-primary-foreground"
            : "rounded-bl-sm border border-border bg-card text-foreground"
        }`}
      >
        <p className="text-sm leading-relaxed">{text}</p>
        <span className={`mt-1 block text-[10px] ${isMe ? "text-right opacity-70" : "text-left text-muted-foreground"}`}>
          {time}
        </span>
      </div>
    </div>
  );
}

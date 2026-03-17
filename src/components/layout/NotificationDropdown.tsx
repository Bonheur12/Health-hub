import { useState } from "react";
import { Bell, CalendarDays, MessageSquare, Clock, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

const notifications = [
  {
    id: 1,
    type: "appointment" as const,
    title: "Upcoming Appointment",
    message: "You have an appointment with Dr. Thorne tomorrow at 10:30 AM.",
    time: "5 min ago",
    read: false,
  },
  {
    id: 2,
    type: "message" as const,
    title: "New Message",
    message: "Dr. Elara Voss sent you a message about your lab results.",
    time: "1 hour ago",
    read: false,
  },
  {
    id: 3,
    type: "reminder" as const,
    title: "Appointment Reminder",
    message: "Don't forget your check-up on March 20 at 2:00 PM.",
    time: "3 hours ago",
    read: false,
  },
  {
    id: 4,
    type: "appointment" as const,
    title: "Appointment Confirmed",
    message: "Your appointment with Dr. Kai Merton has been confirmed.",
    time: "Yesterday",
    read: true,
  },
  {
    id: 5,
    type: "message" as const,
    title: "New Message",
    message: "Maria Garcia sent you a follow-up question.",
    time: "2 days ago",
    read: true,
  },
];

const iconMap = {
  appointment: CalendarDays,
  message: MessageSquare,
  reminder: Clock,
};

export function NotificationDropdown() {
  const [items, setItems] = useState(notifications);
  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setItems((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
              {unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <Check className="h-3 w-3" />
              Mark all read
            </button>
          )}
        </div>
        <div className="max-h-80 overflow-y-auto">
          {items.map((n) => {
            const Icon = iconMap[n.type];
            return (
              <button
                key={n.id}
                onClick={() => markRead(n.id)}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-secondary/50 ${
                  !n.read ? "bg-primary/5" : ""
                }`}
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    !n.read
                      ? "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <p className="text-sm font-medium text-foreground">
                    {n.title}
                    {!n.read && (
                      <span className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                    )}
                  </p>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {n.message}
                  </p>
                  <p className="text-xs text-muted-foreground/70">{n.time}</p>
                </div>
              </button>
            );
          })}
        </div>
        <div className="border-t border-border px-4 py-2.5 text-center">
          <button className="text-xs font-medium text-primary hover:underline">
            View all notifications
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

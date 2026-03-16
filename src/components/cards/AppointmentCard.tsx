import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, X } from "lucide-react";

const statusStyles = {
  pending: "bg-amber-100 text-amber-700 border-amber-200",
  approved: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-success/10 text-success border-success/20",
  cancelled: "bg-muted text-muted-foreground border-border",
};

interface AppointmentCardProps {
  doctorName: string;
  doctorImage: string;
  specialization: string;
  date: string;
  time: string;
  status: "pending" | "approved" | "completed" | "cancelled";
  reason: string;
  onCancel?: () => void;
}

export function AppointmentCard({ doctorName, doctorImage, specialization, date, time, status, reason, onCancel }: AppointmentCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 shadow-soft sm:flex-row sm:items-center">
      <img src={doctorImage} alt={doctorName} className="h-16 w-16 shrink-0 rounded-xl object-cover" />
      <div className="flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="font-semibold text-foreground">{doctorName}</h4>
          <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusStyles[status]}`}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{specialization} • {reason}</p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {date}</span>
          <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {time}</span>
        </div>
      </div>
      {(status === "pending" || status === "approved") && onCancel && (
        <Button variant="ghost" size="sm" onClick={onCancel} className="text-muted-foreground hover:text-foreground">
          <X className="mr-1 h-4 w-4" /> Cancel
        </Button>
      )}
    </div>
  );
}

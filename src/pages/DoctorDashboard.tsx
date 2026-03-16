import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { LayoutDashboard, CalendarDays, Users, MessageSquare, Clock, Settings } from "lucide-react";
import { appointments } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/doctor-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/doctor-dashboard", icon: CalendarDays },
  { label: "Patients", path: "/doctor-dashboard", icon: Users },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Schedule", path: "/doctor-dashboard", icon: Clock },
  { label: "Settings", path: "/doctor-dashboard", icon: Settings },
];

const schedule = [
  { time: "9:00 AM", patient: "Alex Thompson", type: "Check-up" },
  { time: "10:30 AM", patient: "Maria Garcia", type: "Follow-up" },
  { time: "2:00 PM", patient: "James Wilson", type: "Consultation" },
  { time: "3:30 PM", patient: "Suki Nakamura", type: "Lab Review" },
];

export default function DoctorDashboard() {
  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Doctor">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Good morning, Dr. Thorne 👋</h1>
        <p className="text-muted-foreground">You have 4 appointments today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Today's Appointments" value={4} icon={CalendarDays} />
        <StatCard label="Pending Requests" value={2} icon={Clock} />
        <StatCard label="Total Patients" value={128} icon={Users} trend="+12 this month" />
        <StatCard label="Messages" value={8} icon={MessageSquare} />
      </div>

      <h2 className="text-xl font-semibold text-foreground">Today's Schedule</h2>
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        {schedule.map((s, i) => (
          <div key={i} className={`flex items-center gap-4 px-5 py-4 ${i !== schedule.length - 1 ? "border-b border-border" : ""}`}>
            <span className="w-20 shrink-0 text-sm font-medium tabular-nums text-muted-foreground">{s.time}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{s.patient}</p>
              <p className="text-sm text-muted-foreground">{s.type}</p>
            </div>
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Scheduled</span>
          </div>
        ))}
      </div>

      <h2 className="text-xl font-semibold text-foreground">Appointment Requests</h2>
      <div className="space-y-3">
        {appointments.filter(a => a.status === "pending").map((a) => (
          <AppointmentCard key={a.id} {...a} />
        ))}
      </div>
    </DashboardLayout>
  );
}

import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Search, MessageSquare, User, Settings } from "lucide-react";
import { appointments } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/patient-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/appointments", icon: CalendarDays },
  { label: "Find Doctors", path: "/find-doctors", icon: Search },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Profile", path: "/patient-dashboard", icon: User },
  { label: "Settings", path: "/patient-dashboard", icon: Settings },
];

export default function PatientDashboard() {
  const upcoming = appointments.filter((a) => a.status === "approved" || a.status === "pending");
  const completed = appointments.filter((a) => a.status === "completed");

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Patient">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, Alex! 👋</h1>
        <p className="text-muted-foreground">Here's an overview of your health journey.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Upcoming" value={upcoming.length} icon={CalendarDays} />
        <StatCard label="Completed" value={completed.length} icon={CalendarDays} />
        <StatCard label="Messages" value={5} icon={MessageSquare} />
        <StatCard label="Doctors" value={3} icon={User} />
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Upcoming Appointments</h2>
        <Link to="/book-appointment"><Button size="sm">Book New</Button></Link>
      </div>

      <div className="space-y-3">
        {upcoming.length > 0 ? upcoming.map((a) => (
          <AppointmentCard key={a.id} {...a} onCancel={() => {}} />
        )) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No upcoming appointments.</p>
            <Link to="/book-appointment"><Button className="mt-4">Book Appointment</Button></Link>
          </div>
        )}
      </div>

      <h2 className="text-xl font-semibold text-foreground">Completed Appointments</h2>
      <div className="space-y-3">
        {completed.map((a) => (
          <AppointmentCard key={a.id} {...a} />
        ))}
      </div>
    </DashboardLayout>
  );
}

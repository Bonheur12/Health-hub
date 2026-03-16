import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Users, MessageSquare, Clock, Settings, Mail, Phone, Bell, Lock, Award } from "lucide-react";
import { appointments } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/doctor-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/doctor-dashboard?tab=appointments", icon: CalendarDays },
  { label: "Patients", path: "/doctor-dashboard?tab=patients", icon: Users },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Schedule", path: "/doctor-dashboard?tab=schedule", icon: Clock },
  { label: "Settings", path: "/doctor-dashboard?tab=settings", icon: Settings },
];

const schedule = [
  { time: "9:00 AM", patient: "Alex Thompson", type: "Check-up" },
  { time: "10:30 AM", patient: "Maria Garcia", type: "Follow-up" },
  { time: "2:00 PM", patient: "James Wilson", type: "Consultation" },
  { time: "3:30 PM", patient: "Suki Nakamura", type: "Lab Review" },
];

const patients = [
  { name: "Alex Thompson", age: 35, lastVisit: "Mar 10, 2026", condition: "Heart Check-up", status: "Active" },
  { name: "Maria Garcia", age: 28, lastVisit: "Mar 8, 2026", condition: "Skin Rash", status: "Active" },
  { name: "James Wilson", age: 45, lastVisit: "Feb 28, 2026", condition: "Migraine", status: "Active" },
  { name: "Suki Nakamura", age: 32, lastVisit: "Feb 20, 2026", condition: "Annual Physical", status: "Inactive" },
  { name: "Carlos Mendez", age: 50, lastVisit: "Jan 15, 2026", condition: "Diabetes Follow-up", status: "Active" },
];

function DashboardTab() {
  return (
    <>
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
    </>
  );
}

function AppointmentsTab() {
  const pending = appointments.filter(a => a.status === "pending");
  const approved = appointments.filter(a => a.status === "approved");
  const completed = appointments.filter(a => a.status === "completed");

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
        <p className="text-muted-foreground">Manage all your patient appointments.</p>
      </div>

      <h2 className="text-lg font-semibold text-foreground">Pending Requests ({pending.length})</h2>
      <div className="space-y-3">
        {pending.map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-2xl border border-border bg-card p-4">
            <AppointmentCard {...a} />
            <div className="ml-4 flex shrink-0 gap-2">
              <Button size="sm">Approve</Button>
              <Button size="sm" variant="outline">Decline</Button>
            </div>
          </div>
        ))}
        {pending.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No pending requests.</p>
          </div>
        )}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Approved ({approved.length})</h2>
      <div className="space-y-3">
        {approved.map((a) => <AppointmentCard key={a.id} {...a} />)}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Completed ({completed.length})</h2>
      <div className="space-y-3">
        {completed.map((a) => <AppointmentCard key={a.id} {...a} />)}
      </div>
    </>
  );
}

function PatientsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
        <p className="text-muted-foreground">View and manage your patient list.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Total Patients" value={128} icon={Users} />
        <StatCard label="Active Patients" value={96} icon={Users} />
        <StatCard label="New This Month" value={12} icon={Users} trend="+12" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Patient</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Age</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Last Visit</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Condition</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{p.age}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.lastVisit}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.condition}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                      {p.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function ScheduleTab() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  const slots = [
    { start: "9:00 AM", end: "12:00 PM" },
    { start: "1:00 PM", end: "5:00 PM" },
  ];

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Schedule</h1>
        <p className="text-muted-foreground">Manage your availability and working hours.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Weekly Availability</h3>
        {days.map((day) => (
          <div key={day} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <div className="flex items-center gap-3">
              <label className="relative inline-flex cursor-pointer items-center">
                <input type="checkbox" defaultChecked className="peer sr-only" />
                <div className="peer h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full" />
              </label>
              <span className="font-medium text-foreground">{day}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              {slots.map((s, i) => (
                <span key={i} className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                  {s.start} – {s.end}
                </span>
              ))}
            </div>
          </div>
        ))}
        <Button>Save Schedule</Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Today's Appointments</h3>
        {schedule.map((s, i) => (
          <div key={i} className="flex items-center gap-4 rounded-lg bg-secondary/50 px-4 py-3">
            <span className="w-20 shrink-0 text-sm font-medium tabular-nums text-primary">{s.time}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{s.patient}</p>
              <p className="text-sm text-muted-foreground">{s.type}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function SettingsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Award className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Professional Information</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Full Name</label>
            <Input defaultValue="Dr. Aris Thorne" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue="dr.thorne@ehealth.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Phone</label>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue="+1 (555) 987-6543" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Specialization</label>
            <Input defaultValue="Cardiologist" />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
        </div>
        {["New Appointment Requests", "Patient Messages", "Appointment Reminders", "System Updates"].map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">{item}</span>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" defaultChecked={i < 3} className="peer sr-only" />
              <div className="peer h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full" />
            </label>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Security</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Current Password</label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">New Password</label>
            <Input type="password" placeholder="••••••••" />
          </div>
        </div>
        <Button>Update Password</Button>
      </div>
    </>
  );
}

export default function DoctorDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "dashboard";

  const renderContent = () => {
    switch (tab) {
      case "appointments": return <AppointmentsTab />;
      case "patients": return <PatientsTab />;
      case "schedule": return <ScheduleTab />;
      case "settings": return <SettingsTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Doctor">
      {renderContent()}
    </DashboardLayout>
  );
}

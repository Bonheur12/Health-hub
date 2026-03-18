import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Users, MessageSquare, Clock, Settings, Mail, Phone, Bell, Lock, Award, Loader2 } from "lucide-react";
import { useAppointments } from "@/hooks/useAppointments";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

const sidebarItems = [
  { label: "Dashboard", path: "/doctor-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/doctor-dashboard?tab=appointments", icon: CalendarDays },
  { label: "Patients", path: "/doctor-dashboard?tab=patients", icon: Users },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Settings", path: "/doctor-dashboard?tab=settings", icon: Settings },
];

function DashboardTab() {
  const { appointments, isLoading, updateStatus } = useAppointments();
  const { profile } = useAuth();

  const pending = appointments.filter(a => a.status === "pending");
  const todayStr = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter(a => a.date === todayStr && (a.status === "approved" || a.status === "pending"));
  const uniquePatients = new Set(appointments.map(a => a.patient_id));

  const handleApprove = async (id: string) => {
    try { await updateStatus.mutateAsync({ id, status: "approved" }); toast.success("Approved"); } catch { toast.error("Failed"); }
  };
  const handleDecline = async (id: string) => {
    try { await updateStatus.mutateAsync({ id, status: "cancelled" }); toast.success("Declined"); } catch { toast.error("Failed"); }
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Good morning, {profile?.full_name || "Doctor"} 👋</h1>
        <p className="text-muted-foreground">You have {todayAppts.length} appointments today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Today's Appointments" value={todayAppts.length} icon={CalendarDays} />
        <StatCard label="Pending Requests" value={pending.length} icon={Clock} />
        <StatCard label="Total Patients" value={uniquePatients.size} icon={Users} />
        <StatCard label="Total Appointments" value={appointments.length} icon={CalendarDays} />
      </div>

      <h2 className="text-xl font-semibold text-foreground">Pending Requests</h2>
      <div className="space-y-3">
        {pending.length > 0 ? pending.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{a.patient_profile?.full_name || "Unknown Patient"}</h4>
              <p className="text-sm text-muted-foreground">{a.date} at {a.time} • {a.reason}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => handleApprove(a.id)}>Approve</Button>
              <Button size="sm" variant="outline" onClick={() => handleDecline(a.id)}>Decline</Button>
            </div>
          </div>
        )) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No pending requests.</p>
          </div>
        )}
      </div>

      <h2 className="text-xl font-semibold text-foreground">Today's Schedule</h2>
      <div className="space-y-3">
        {todayAppts.length > 0 ? todayAppts.map((a) => (
          <div key={a.id} className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4">
            <span className="w-20 shrink-0 text-sm font-medium tabular-nums text-muted-foreground">{a.time}</span>
            <div className="flex-1">
              <p className="font-medium text-foreground">{a.patient_profile?.full_name || "Unknown"}</p>
              <p className="text-sm text-muted-foreground">{a.reason}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${a.status === "approved" ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-700"}`}>
              {a.status.charAt(0).toUpperCase() + a.status.slice(1)}
            </span>
          </div>
        )) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No appointments today.</p>
          </div>
        )}
      </div>
    </>
  );
}

function AppointmentsTab() {
  const { appointments, isLoading, updateStatus } = useAppointments();
  const pending = appointments.filter(a => a.status === "pending");
  const approved = appointments.filter(a => a.status === "approved");
  const completed = appointments.filter(a => a.status === "completed");

  const handleApprove = async (id: string) => {
    try { await updateStatus.mutateAsync({ id, status: "approved" }); toast.success("Approved"); } catch { toast.error("Failed"); }
  };
  const handleComplete = async (id: string) => {
    try { await updateStatus.mutateAsync({ id, status: "completed" }); toast.success("Completed"); } catch { toast.error("Failed"); }
  };
  const handleDecline = async (id: string) => {
    try { await updateStatus.mutateAsync({ id, status: "cancelled" }); toast.success("Declined"); } catch { toast.error("Failed"); }
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Appointments</h1>
        <p className="text-muted-foreground">Manage all your patient appointments.</p>
      </div>

      <h2 className="text-lg font-semibold text-foreground">Pending ({pending.length})</h2>
      <div className="space-y-3">
        {pending.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{a.patient_profile?.full_name || "Unknown"}</h4>
              <p className="text-sm text-muted-foreground">{a.date} at {a.time} • {a.reason}</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" onClick={() => handleApprove(a.id)}>Approve</Button>
              <Button size="sm" variant="outline" onClick={() => handleDecline(a.id)}>Decline</Button>
            </div>
          </div>
        ))}
        {pending.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No pending requests.</p></div>}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Approved ({approved.length})</h2>
      <div className="space-y-3">
        {approved.map((a) => (
          <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-foreground">{a.patient_profile?.full_name || "Unknown"}</h4>
              <p className="text-sm text-muted-foreground">{a.date} at {a.time} • {a.reason}</p>
            </div>
            <Button size="sm" variant="outline" onClick={() => handleComplete(a.id)}>Mark Complete</Button>
          </div>
        ))}
        {approved.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No approved appointments.</p></div>}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Completed ({completed.length})</h2>
      <div className="space-y-3">
        {completed.map((a) => (
          <div key={a.id} className="rounded-2xl border border-border bg-card p-4">
            <h4 className="font-semibold text-foreground">{a.patient_profile?.full_name || "Unknown"}</h4>
            <p className="text-sm text-muted-foreground">{a.date} at {a.time} • {a.reason}</p>
          </div>
        ))}
        {completed.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No completed appointments.</p></div>}
      </div>
    </>
  );
}

function PatientsTab() {
  const { appointments, isLoading } = useAppointments();
  
  // Unique patients from appointments
  const patientMap = new Map<string, { name: string; lastDate: string; reason: string }>();
  appointments.forEach(a => {
    const existing = patientMap.get(a.patient_id);
    if (!existing || a.date > existing.lastDate) {
      patientMap.set(a.patient_id, { name: a.patient_profile?.full_name || "Unknown", lastDate: a.date, reason: a.reason });
    }
  });
  const patients = Array.from(patientMap.entries());

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Patients</h1>
        <p className="text-muted-foreground">Patients who have booked appointments with you.</p>
      </div>

      <StatCard label="Total Patients" value={patients.length} icon={Users} />

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Patient</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Last Visit</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Reason</th>
              </tr>
            </thead>
            <tbody>
              {patients.map(([id, p]) => (
                <tr key={id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {p.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </div>
                      <span className="font-medium text-foreground">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{p.lastDate}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.reason}</td>
                </tr>
              ))}
              {patients.length === 0 && (
                <tr><td colSpan={3} className="px-5 py-8 text-center text-muted-foreground">No patients yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function SettingsTab() {
  const { profile } = useAuth();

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
            <Input defaultValue={profile?.full_name || ""} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue={profile?.email || ""} disabled />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Specialization</label>
            <Input defaultValue={profile?.specialization || ""} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Hospital</label>
            <Input defaultValue={profile?.hospital || ""} />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
        </div>
        {["New Appointment Requests", "Patient Messages", "Appointment Reminders"].map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">{item}</span>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" defaultChecked className="peer sr-only" />
              <div className="peer h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full" />
            </label>
          </div>
        ))}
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

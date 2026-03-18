import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Search, MessageSquare, User, Settings, Mail, Phone, MapPin, Bell, Lock, Palette, Loader2 } from "lucide-react";
import { useAppointments } from "@/hooks/useAppointments";
import { useConversations } from "@/hooks/useChat";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { useState } from "react";
import { toast } from "sonner";

const sidebarItems = [
  { label: "Dashboard", path: "/patient-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/patient-dashboard?tab=appointments", icon: CalendarDays },
  { label: "Find Doctors", path: "/find-doctors", icon: Search },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Profile", path: "/patient-dashboard?tab=profile", icon: User },
  { label: "Settings", path: "/patient-dashboard?tab=settings", icon: Settings },
];

function DashboardTab() {
  const { appointments, isLoading, updateStatus } = useAppointments();
  const { conversations } = useConversations();
  const { profile } = useAuth();

  const upcoming = appointments.filter((a) => a.status === "approved" || a.status === "pending");
  const completed = appointments.filter((a) => a.status === "completed");

  const handleCancel = async (id: string) => {
    try {
      await updateStatus.mutateAsync({ id, status: "cancelled" });
      toast.success("Appointment cancelled");
    } catch { toast.error("Failed to cancel"); }
  };

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, {profile?.full_name?.split(" ")[0] || "there"}! 👋</h1>
        <p className="text-muted-foreground">Here's an overview of your health journey.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Upcoming" value={upcoming.length} icon={CalendarDays} />
        <StatCard label="Completed" value={completed.length} icon={CalendarDays} />
        <StatCard label="Messages" value={conversations.length} icon={MessageSquare} />
        <StatCard label="Doctors" value={new Set(appointments.map(a => a.doctor_id)).size} icon={User} />
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Upcoming Appointments</h2>
        <Link to="/book-appointment"><Button size="sm">Book New</Button></Link>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
        ) : upcoming.length > 0 ? upcoming.map((a) => (
          <AppointmentCard
            key={a.id}
            doctorName={a.doctor_profile?.full_name || "Unknown"}
            doctorImage={a.doctor_profile?.avatar_url || "/placeholder.svg"}
            specialization={a.doctor_profile?.specialization || ""}
            date={a.date} time={a.time} status={a.status} reason={a.reason}
            onCancel={() => handleCancel(a.id)}
          />
        )) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No upcoming appointments.</p>
            <Link to="/book-appointment"><Button className="mt-4">Book Appointment</Button></Link>
          </div>
        )}
      </div>
    </>
  );
}

function AppointmentsTab() {
  const { appointments, isLoading, updateStatus } = useAppointments();

  const upcoming = appointments.filter((a) => a.status === "approved" || a.status === "pending");
  const completed = appointments.filter((a) => a.status === "completed");
  const cancelled = appointments.filter((a) => a.status === "cancelled");

  const handleCancel = async (id: string) => {
    try {
      await updateStatus.mutateAsync({ id, status: "cancelled" });
      toast.success("Cancelled");
    } catch { toast.error("Failed"); }
  };

  if (isLoading) return <div className="flex justify-center py-12"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>;

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Appointments</h1>
          <p className="text-muted-foreground">View and manage all your appointments.</p>
        </div>
        <Link to="/book-appointment"><Button>Book New</Button></Link>
      </div>

      <h2 className="text-lg font-semibold text-foreground">Upcoming ({upcoming.length})</h2>
      <div className="space-y-3">
        {upcoming.map((a) => (
          <AppointmentCard key={a.id} doctorName={a.doctor_profile?.full_name || "Unknown"} doctorImage={a.doctor_profile?.avatar_url || "/placeholder.svg"} specialization={a.doctor_profile?.specialization || ""} date={a.date} time={a.time} status={a.status} reason={a.reason} onCancel={() => handleCancel(a.id)} />
        ))}
        {upcoming.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No upcoming appointments.</p></div>}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Completed ({completed.length})</h2>
      <div className="space-y-3">
        {completed.map((a) => <AppointmentCard key={a.id} doctorName={a.doctor_profile?.full_name || "Unknown"} doctorImage={a.doctor_profile?.avatar_url || "/placeholder.svg"} specialization={a.doctor_profile?.specialization || ""} date={a.date} time={a.time} status={a.status} reason={a.reason} />)}
        {completed.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No completed appointments.</p></div>}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Cancelled ({cancelled.length})</h2>
      <div className="space-y-3">
        {cancelled.map((a) => <AppointmentCard key={a.id} doctorName={a.doctor_profile?.full_name || "Unknown"} doctorImage={a.doctor_profile?.avatar_url || "/placeholder.svg"} specialization={a.doctor_profile?.specialization || ""} date={a.date} time={a.time} status={a.status} reason={a.reason} />)}
        {cancelled.length === 0 && <div className="rounded-2xl border border-border bg-card p-8 text-center"><p className="text-muted-foreground">No cancelled appointments.</p></div>}
      </div>
    </>
  );
}

function ProfileTab() {
  const { profile, user } = useAuth();
  const [form, setForm] = useState({
    full_name: profile?.full_name || "",
    phone: profile?.phone || "",
    address: "",
    date_of_birth: "",
    blood_group: "",
  });
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update({
      full_name: form.full_name,
      phone: form.phone,
    }).eq("user_id", user.id);
    setSaving(false);
    if (error) toast.error(error.message);
    else toast.success("Profile updated!");
  };

  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground">Manage your personal information.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
            {profile?.full_name?.split(" ").map(n => n[0]).join("").slice(0, 2) || "?"}
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold text-foreground">{profile?.full_name || "User"}</h2>
            <p className="text-muted-foreground">{profile?.email}</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Full Name</label>
            <Input value={form.full_name} onChange={(e) => setForm({ ...form, full_name: e.target.value })} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input value={profile?.email || ""} disabled />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Phone</label>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          </div>
        </div>
        <Button onClick={handleSave} disabled={saving}>
          {saving ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Saving...</> : "Save Changes"}
        </Button>
      </div>
    </>
  );
}

function SettingsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
        </div>
        {["Email Notifications", "SMS Notifications", "Appointment Reminders"].map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">{item}</span>
            <label className="relative inline-flex cursor-pointer items-center">
              <input type="checkbox" defaultChecked className="peer sr-only" />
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
        <p className="text-sm text-muted-foreground">Password changes can be done through the password reset flow.</p>
      </div>
    </>
  );
}

export default function PatientDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "dashboard";

  const renderContent = () => {
    switch (tab) {
      case "appointments": return <AppointmentsTab />;
      case "profile": return <ProfileTab />;
      case "settings": return <SettingsTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Patient">
      {renderContent()}
    </DashboardLayout>
  );
}

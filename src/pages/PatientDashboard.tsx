import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useSearchParams } from "react-router-dom";
import { LayoutDashboard, CalendarDays, Search, MessageSquare, User, Settings, Mail, Phone, MapPin, Bell, Lock, Palette } from "lucide-react";
import { appointments } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/patient-dashboard", icon: LayoutDashboard },
  { label: "Appointments", path: "/patient-dashboard?tab=appointments", icon: CalendarDays },
  { label: "Find Doctors", path: "/find-doctors", icon: Search },
  { label: "Messages", path: "/chat", icon: MessageSquare },
  { label: "Profile", path: "/patient-dashboard?tab=profile", icon: User },
  { label: "Settings", path: "/patient-dashboard?tab=settings", icon: Settings },
];

function DashboardTab() {
  const upcoming = appointments.filter((a) => a.status === "approved" || a.status === "pending");
  const completed = appointments.filter((a) => a.status === "completed");

  return (
    <>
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
        {completed.length > 0 ? completed.map((a) => (
          <AppointmentCard key={a.id} {...a} />
        )) : (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No completed appointments yet.</p>
          </div>
        )}
      </div>
    </>
  );
}

function AppointmentsTab() {
  const upcoming = appointments.filter((a) => a.status === "approved" || a.status === "pending");
  const completed = appointments.filter((a) => a.status === "completed");
  const cancelled = appointments.filter((a) => a.status === "cancelled");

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
        {upcoming.map((a) => <AppointmentCard key={a.id} {...a} onCancel={() => {}} />)}
        {upcoming.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No upcoming appointments.</p>
          </div>
        )}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Completed ({completed.length})</h2>
      <div className="space-y-3">
        {completed.map((a) => <AppointmentCard key={a.id} {...a} />)}
        {completed.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No completed appointments.</p>
          </div>
        )}
      </div>

      <h2 className="text-lg font-semibold text-foreground">Cancelled ({cancelled.length})</h2>
      <div className="space-y-3">
        {cancelled.map((a) => <AppointmentCard key={a.id} {...a} />)}
        {cancelled.length === 0 && (
          <div className="rounded-2xl border border-border bg-card p-8 text-center">
            <p className="text-muted-foreground">No cancelled appointments.</p>
          </div>
        )}
      </div>
    </>
  );
}

function ProfileTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
        <p className="text-muted-foreground">Manage your personal information.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
            AT
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-semibold text-foreground">Alex Thompson</h2>
            <p className="text-muted-foreground">Patient since January 2025</p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <h3 className="text-lg font-semibold text-foreground">Personal Information</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Full Name</label>
            <Input defaultValue="Alex Thompson" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Email</label>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue="alex.thompson@email.com" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Phone</label>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue="+1 (555) 123-4567" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Address</label>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <Input defaultValue="123 Health St, Medical City" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Date of Birth</label>
            <Input defaultValue="1990-06-15" type="date" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Blood Group</label>
            <Input defaultValue="O+" />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-lg font-semibold text-foreground">Medical History</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">Allergies</span>
            <span className="text-sm text-muted-foreground">Penicillin</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">Chronic Conditions</span>
            <span className="text-sm text-muted-foreground">None</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
            <span className="text-sm text-foreground">Current Medications</span>
            <span className="text-sm text-muted-foreground">Vitamin D supplements</span>
          </div>
        </div>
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
        {["Email Notifications", "SMS Notifications", "Appointment Reminders", "Promotional Emails"].map((item, i) => (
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

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Palette className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Preferences</h3>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
          <span className="text-sm text-foreground">Language</span>
          <span className="text-sm text-muted-foreground">English</span>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
          <span className="text-sm text-foreground">Timezone</span>
          <span className="text-sm text-muted-foreground">UTC-5 (Eastern)</span>
        </div>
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

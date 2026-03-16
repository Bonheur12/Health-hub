import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSearchParams } from "react-router-dom";
import { LayoutDashboard, Users, UserCheck, CalendarDays, Settings, Shield, Bell, Lock, Search } from "lucide-react";
import { doctors, appointments } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
  { label: "Manage Doctors", path: "/admin-dashboard?tab=doctors", icon: UserCheck },
  { label: "Manage Patients", path: "/admin-dashboard?tab=patients", icon: Users },
  { label: "Appointments", path: "/admin-dashboard?tab=appointments", icon: CalendarDays },
  { label: "Settings", path: "/admin-dashboard?tab=settings", icon: Settings },
];

const allPatients = [
  { name: "Alex Thompson", email: "alex@email.com", joined: "Jan 2025", appointments: 8, status: "Active" },
  { name: "Maria Garcia", email: "maria@email.com", joined: "Feb 2025", appointments: 5, status: "Active" },
  { name: "James Wilson", email: "james@email.com", joined: "Mar 2025", appointments: 12, status: "Active" },
  { name: "Suki Nakamura", email: "suki@email.com", joined: "Apr 2025", appointments: 3, status: "Inactive" },
  { name: "Carlos Mendez", email: "carlos@email.com", joined: "May 2025", appointments: 7, status: "Active" },
  { name: "Fatima Al-Rashid", email: "fatima@email.com", joined: "Jun 2025", appointments: 2, status: "Active" },
];

function DashboardTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Platform overview and management.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Users" value={1284} icon={Users} trend="+84 this month" />
        <StatCard label="Total Doctors" value={doctors.length} icon={UserCheck} />
        <StatCard label="Total Appointments" value={3420} icon={CalendarDays} trend="+320 this month" />
        <StatCard label="System Health" value="99.9%" icon={Shield} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-foreground">Recent Doctors</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            {doctors.slice(0, 4).map((d, i) => (
              <div key={d.id} className={`flex items-center gap-3 px-5 py-3 ${i !== 3 ? "border-b border-border" : ""}`}>
                <img src={d.image} alt={d.name} className="h-9 w-9 rounded-lg object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{d.name}</p>
                  <p className="text-xs text-muted-foreground">{d.specialization}</p>
                </div>
                <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">Active</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-xl font-semibold text-foreground">Recent Patients</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            {allPatients.slice(0, 4).map((p, i) => (
              <div key={i} className={`flex items-center gap-3 px-5 py-3 ${i !== 3 ? "border-b border-border" : ""}`}>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                  {p.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-foreground">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.email}</p>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function ManageDoctorsTab() {
  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Manage Doctors</h1>
          <p className="text-muted-foreground">View, edit, and manage registered doctors.</p>
        </div>
        <Button>Add Doctor</Button>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search doctors..." className="pl-10" />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Doctor</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Specialization</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Rating</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">License</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {doctors.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <img src={d.image} alt={d.name} className="h-9 w-9 rounded-lg object-cover" />
                      <span className="font-medium text-foreground">{d.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{d.specialization}</td>
                  <td className="px-5 py-3 text-foreground">{d.rating}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{d.license}</td>
                  <td className="px-5 py-3">
                    <span className="rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success">Active</span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Edit</Button>
                      <Button size="sm" variant="outline" className="text-destructive">Remove</Button>
                    </div>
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

function ManagePatientsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Manage Patients</h1>
        <p className="text-muted-foreground">View and manage registered patients.</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search patients..." className="pl-10" />
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-secondary/50">
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Patient</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Email</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Joined</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Appointments</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Status</th>
                <th className="px-5 py-3 text-left font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {allPatients.map((p, i) => (
                <tr key={i} className="border-b border-border last:border-0">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {p.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <span className="font-medium text-foreground">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-muted-foreground">{p.email}</td>
                  <td className="px-5 py-3 text-muted-foreground">{p.joined}</td>
                  <td className="px-5 py-3 text-foreground">{p.appointments}</td>
                  <td className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.status === "Active" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">View</Button>
                      <Button size="sm" variant="outline" className="text-destructive">Suspend</Button>
                    </div>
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

function AppointmentsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Appointments</h1>
        <p className="text-muted-foreground">Monitor and manage platform appointments.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        <StatCard label="Total" value={appointments.length} icon={CalendarDays} />
        <StatCard label="Pending" value={appointments.filter(a => a.status === "pending").length} icon={CalendarDays} />
        <StatCard label="Approved" value={appointments.filter(a => a.status === "approved").length} icon={CalendarDays} />
        <StatCard label="Completed" value={appointments.filter(a => a.status === "completed").length} icon={CalendarDays} />
      </div>

      <div className="space-y-3">
        {appointments.map((a) => (
          <AppointmentCard key={a.id} {...a} />
        ))}
      </div>
    </>
  );
}

function SettingsTab() {
  return (
    <>
      <div>
        <h1 className="text-2xl font-bold text-foreground">Platform Settings</h1>
        <p className="text-muted-foreground">Configure system-wide settings.</p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">General</h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Platform Name</label>
            <Input defaultValue="eHealth Appointment System" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-muted-foreground">Support Email</label>
            <Input defaultValue="support@ehealth.com" />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Notifications</h3>
        </div>
        {["User Registration Alerts", "New Appointment Alerts", "System Error Alerts", "Weekly Reports"].map((item, i) => (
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
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
          <span className="text-sm text-foreground">Two-Factor Authentication</span>
          <label className="relative inline-flex cursor-pointer items-center">
            <input type="checkbox" defaultChecked className="peer sr-only" />
            <div className="peer h-6 w-11 rounded-full bg-muted after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all peer-checked:bg-primary peer-checked:after:translate-x-full" />
          </label>
        </div>
        <div className="flex items-center justify-between rounded-lg bg-secondary/50 px-4 py-3">
          <span className="text-sm text-foreground">Session Timeout (minutes)</span>
          <Input defaultValue="30" className="w-20" />
        </div>
      </div>
    </>
  );
}

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("tab") || "dashboard";

  const renderContent = () => {
    switch (tab) {
      case "doctors": return <ManageDoctorsTab />;
      case "patients": return <ManagePatientsTab />;
      case "appointments": return <AppointmentsTab />;
      case "settings": return <SettingsTab />;
      default: return <DashboardTab />;
    }
  };

  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Admin">
      {renderContent()}
    </DashboardLayout>
  );
}

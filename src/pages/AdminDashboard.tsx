import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/cards/StatCard";
import { LayoutDashboard, Users, UserCheck, CalendarDays, Settings, Shield } from "lucide-react";
import { doctors } from "@/data/mockData";

const sidebarItems = [
  { label: "Dashboard", path: "/admin-dashboard", icon: LayoutDashboard },
  { label: "Manage Doctors", path: "/admin-dashboard", icon: UserCheck },
  { label: "Manage Patients", path: "/admin-dashboard", icon: Users },
  { label: "Appointments", path: "/admin-dashboard", icon: CalendarDays },
  { label: "Settings", path: "/admin-dashboard", icon: Settings },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout sidebarItems={sidebarItems} title="Admin">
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

      {/* Doctors table */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Manage Doctors</h2>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Patients overview */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-foreground">Recent Patients</h2>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {["Alex Thompson", "Maria Garcia", "James Wilson", "Suki Nakamura", "Carlos Mendez"].map((name, i) => (
            <div key={i} className={`flex items-center justify-between px-5 py-4 ${i !== 4 ? "border-b border-border" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {name.split(" ").map(n => n[0]).join("")}
                </div>
                <span className="font-medium text-foreground">{name}</span>
              </div>
              <span className="text-sm text-muted-foreground">Joined Mar 2026</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

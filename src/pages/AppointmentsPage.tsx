import { Navbar } from "@/components/layout/Navbar";
import { AppointmentCard } from "@/components/cards/AppointmentCard";
import { appointments } from "@/data/mockData";
import { useState } from "react";

const tabs = ["All", "Pending", "Approved", "Completed", "Cancelled"] as const;

export default function AppointmentsPage() {
  const [tab, setTab] = useState<string>("All");

  const filtered = tab === "All" ? appointments : appointments.filter((a) => a.status === tab.toLowerCase());

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground">My Appointments</h1>
        <p className="mt-1 text-muted-foreground">View and manage all your appointments.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-brand ${
                tab === t ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:bg-secondary"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {filtered.length > 0 ? (
            filtered.map((a) => (
              <AppointmentCard key={a.id} {...a} onCancel={() => {}} />
            ))
          ) : (
            <div className="rounded-2xl border border-border bg-card p-12 text-center">
              <p className="text-muted-foreground">No {tab.toLowerCase()} appointments.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

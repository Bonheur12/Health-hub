import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { doctors } from "@/data/mockData";
import { CalendarDays, Clock, CheckCircle } from "lucide-react";

export default function BookAppointmentPage() {
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [booked, setBooked] = useState(false);

  const doctor = doctors.find((d) => d.id === selectedDoctor);

  if (booked) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex flex-col items-center justify-center px-4 py-20">
          <div className="rounded-2xl border border-border bg-card p-10 text-center shadow-soft">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-success/10">
              <CheckCircle className="h-8 w-8 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground">Appointment Booked!</h2>
            <p className="mt-2 text-muted-foreground">
              Your appointment with {doctor?.name} on {selectedDate} at {selectedTime} has been confirmed.
            </p>
            <Button className="mt-6" onClick={() => setBooked(false)}>Book Another</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-8 lg:px-8">
        <h1 className="text-3xl font-bold text-foreground">Book Appointment</h1>
        <p className="mt-1 text-muted-foreground">Schedule a visit with one of our doctors.</p>

        <div className="mt-8 space-y-6">
          {/* Doctor selection */}
          <div>
            <Label>Select Doctor</Label>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {doctors.map((d) => (
                <button
                  key={d.id}
                  onClick={() => { setSelectedDoctor(d.id); setSelectedTime(""); }}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-brand ${
                    selectedDoctor === d.id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  <img src={d.image} alt={d.name} className="h-12 w-12 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium text-foreground">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.specialization}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div>
            <Label className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> Select Date</Label>
            <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="mt-1.5 max-w-xs" />
          </div>

          {/* Time slots */}
          {doctor && (
            <div>
              <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> Available Time Slots</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {doctor.available.map((t) => (
                  <button
                    key={t}
                    onClick={() => setSelectedTime(t)}
                    className={`rounded-lg border px-4 py-2 text-sm font-medium transition-brand ${
                      selectedTime === t ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-secondary"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reason */}
          <div>
            <Label>Reason for Visit</Label>
            <Textarea placeholder="Briefly describe your symptoms or reason…" value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1.5" rows={3} />
          </div>

          <Button
            size="lg"
            className="w-full sm:w-auto"
            disabled={!selectedDoctor || !selectedDate || !selectedTime}
            onClick={() => setBooked(true)}
          >
            Confirm Appointment
          </Button>
        </div>
      </div>
    </div>
  );
}

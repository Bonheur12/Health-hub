import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useDoctors } from "@/hooks/useDoctors";
import { useAppointments } from "@/hooks/useAppointments";
import { CalendarDays, Clock, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM"];

export default function BookAppointmentPage() {
  const { data: doctors = [], isLoading: loadingDoctors } = useDoctors();
  const { createAppointment } = useAppointments();
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [reason, setReason] = useState("");
  const [booked, setBooked] = useState(false);

  const doctor = doctors.find((d) => d.user_id === selectedDoctor);

  const handleBook = async () => {
    try {
      await createAppointment.mutateAsync({
        doctor_id: selectedDoctor,
        date: selectedDate,
        time: selectedTime,
        reason,
      });
      setBooked(true);
      toast.success("Appointment booked successfully!");
    } catch (err: any) {
      toast.error(err.message || "Failed to book appointment");
    }
  };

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
              Your appointment with {doctor?.full_name} on {selectedDate} at {selectedTime} has been submitted.
            </p>
            <Button className="mt-6" onClick={() => { setBooked(false); setSelectedDoctor(""); setSelectedDate(""); setSelectedTime(""); setReason(""); }}>
              Book Another
            </Button>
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
          <div>
            <Label>Select Doctor</Label>
            {loadingDoctors ? (
              <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading doctors...
              </div>
            ) : doctors.length === 0 ? (
              <p className="mt-2 text-muted-foreground">No doctors available yet.</p>
            ) : (
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {doctors.map((d) => (
                  <button
                    key={d.user_id}
                    onClick={() => { setSelectedDoctor(d.user_id); setSelectedTime(""); }}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-brand ${
                      selectedDoctor === d.user_id ? "border-primary bg-primary/5 shadow-soft" : "border-border bg-card hover:bg-secondary"
                    }`}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                      {d.full_name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{d.full_name}</p>
                      <p className="text-xs text-muted-foreground">{d.specialization || "General"}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <Label className="flex items-center gap-2"><CalendarDays className="h-4 w-4" /> Select Date</Label>
            <Input type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} className="mt-1.5 max-w-xs" />
          </div>

          {selectedDoctor && (
            <div>
              <Label className="flex items-center gap-2"><Clock className="h-4 w-4" /> Available Time Slots</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {timeSlots.map((t) => (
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

          <div>
            <Label>Reason for Visit</Label>
            <Textarea placeholder="Briefly describe your symptoms or reason…" value={reason} onChange={(e) => setReason(e.target.value)} className="mt-1.5" rows={3} />
          </div>

          <Button
            size="lg"
            className="w-full sm:w-auto"
            disabled={!selectedDoctor || !selectedDate || !selectedTime || createAppointment.isPending}
            onClick={handleBook}
          >
            {createAppointment.isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Booking...</> : "Confirm Appointment"}
          </Button>
        </div>
      </div>
    </div>
  );
}

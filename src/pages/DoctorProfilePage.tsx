import { useParams, Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { doctors } from "@/data/mockData";
import { Star, Clock, Award, Building2, CalendarDays } from "lucide-react";

export default function DoctorProfilePage() {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === id) || doctors[0];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-8 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
          <div className="h-40 bg-gradient-to-r from-primary/20 to-accent/20" />
          <div className="relative px-6 pb-8">
            <img src={doctor.image} alt={doctor.name} className="-mt-16 h-32 w-32 rounded-2xl border-4 border-card object-cover shadow-elevated" />
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground">{doctor.name}</h1>
                <p className="text-primary font-medium">{doctor.specialization}</p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {doctor.rating} rating</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {doctor.experience}</span>
                  <span className="flex items-center gap-1"><Building2 className="h-4 w-4" /> {doctor.hospital}</span>
                  <span className="flex items-center gap-1"><Award className="h-4 w-4" /> {doctor.license}</span>
                </div>
              </div>
              <Link to={`/book-appointment`}>
                <Button variant="hero" size="lg">Book Appointment</Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="text-lg font-semibold text-foreground">About</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{doctor.bio}</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <CalendarDays className="h-5 w-5 text-primary" /> Available Slots
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {doctor.available.map((t) => (
                <span key={t} className="rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

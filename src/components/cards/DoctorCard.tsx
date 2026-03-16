import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface DoctorCardProps {
  id: string;
  name: string;
  specialization: string;
  rating: number;
  experience: string;
  image: string;
}

export function DoctorCard({ id, name, specialization, rating, experience, image }: DoctorCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-border bg-card p-4 shadow-soft transition-all hover:shadow-elevated">
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-secondary">
        <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="mt-4 space-y-1">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">{specialization}</span>
          <div className="flex items-center gap-1 text-sm font-medium text-amber-500">
            <Star className="h-4 w-4 fill-current" /> {rating}
          </div>
        </div>
        <h3 className="text-lg font-semibold text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{experience} experience</p>
      </div>
      <Link to={`/doctor/${id}`}>
        <Button className="mt-4 w-full" variant="default">Book Appointment</Button>
      </Link>
    </div>
  );
}

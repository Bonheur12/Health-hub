import { Link } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { CalendarCheck, Shield, UserCheck, Star, ArrowRight, Heart, Phone, Mail, MapPin } from "lucide-react";
import heroImage from "@/assets/hero-healthcare.jpg";
import { testimonials } from "@/data/mockData";

const features = [
  { icon: CalendarCheck, title: "Easy Booking", desc: "Book appointments with top doctors in just a few clicks. No waiting, no hassle." },
  { icon: Shield, title: "Secure Communication", desc: "End-to-end encrypted messaging between you and your healthcare provider." },
  { icon: UserCheck, title: "Trusted Doctors", desc: "All doctors are verified and reviewed. Find the perfect match for your needs." },
];

const steps = [
  { num: "01", title: "Search", desc: "Find a doctor by specialization, location, or availability." },
  { num: "02", title: "Book", desc: "Pick a convenient date and time slot that works for you." },
  { num: "03", title: "Consult", desc: "Meet your doctor in-person or via secure video call." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Doctor consultation" className="h-full w-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        </div>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Trusted by 50,000+ patients
          </span>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-7xl">
            Healthcare that feels{" "}
            <span className="text-accent">human.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Welcome to eHealth Appointment System — connect with world-class doctors in minutes. Secure, encrypted, and designed to put your health first.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/book-appointment">
              <Button variant="hero" size="xl">Book Appointment</Button>
            </Link>
            <Link to="/find-doctors">
              <Button variant="heroOutline" size="xl">Find Doctors <ArrowRight className="ml-1 h-5 w-5" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Why choose eHealth?</h2>
            <p className="mt-3 text-muted-foreground">Everything you need for a seamless healthcare experience.</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-card p-8 shadow-soft transition-all hover:shadow-elevated">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-card px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">How it works</h2>
            <p className="mt-3 text-muted-foreground">Three simple steps to quality healthcare.</p>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <span className="text-5xl font-bold text-primary/20">{s.num}</span>
                <h3 className="mt-2 text-xl font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">What patients say</h2>
          </div>
          <div className="mt-14 grid gap-8 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="mb-3 flex gap-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="leading-relaxed text-muted-foreground">"{t.text}"</p>
                <p className="mt-4 text-sm font-semibold text-foreground">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card px-4 py-12">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">eHealth</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">Your trusted partner for online healthcare.</p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/find-doctors" className="hover:text-foreground">Find Doctors</Link>
              <Link to="/appointments" className="hover:text-foreground">Appointments</Link>
              <Link to="/chat" className="hover:text-foreground">Messages</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">For Doctors</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/doctor-dashboard" className="hover:text-foreground">Dashboard</Link>
              <Link to="/register" className="hover:text-foreground">Join as Doctor</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> +1 (555) 123-4567</span>
              <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> support@ehealth.com</span>
              <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 123 Health St, NYC</span>
            </div>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-6xl border-t border-border pt-6 text-center text-sm text-muted-foreground">
          © 2026 eHealth Appointment System. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

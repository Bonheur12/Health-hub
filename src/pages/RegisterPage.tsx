import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Eye, EyeOff } from "lucide-react";
import authBg from "@/assets/auth-background.jpg";

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("patient");

  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 lg:block">
        <img src={authBg} alt="Hospital" className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-1 items-center justify-center bg-background px-4 py-8">
        <div className="w-full max-w-md space-y-6">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">eHealth</span>
            </Link>
            <h1 className="mt-6 text-2xl font-bold text-foreground">Create an account</h1>
            <p className="mt-1 text-muted-foreground">Join eHealth today</p>
          </div>

          <div className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input placeholder="John Doe" className="mt-1.5" />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="you@example.com" className="mt-1.5" />
            </div>
            <div>
              <Label>Phone</Label>
              <Input type="tel" placeholder="+1 (555) 000-0000" className="mt-1.5" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Password</Label>
                <div className="relative mt-1.5">
                  <Input type={showPass ? "text" : "password"} placeholder="••••••" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <Label>Confirm Password</Label>
                <Input type="password" placeholder="••••••" className="mt-1.5" />
              </div>
            </div>

            <div>
              <Label>I am a</Label>
              <div className="mt-1.5 flex gap-2">
                {["patient", "doctor"].map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
                    className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium capitalize transition-brand ${
                      role === r ? "border-primary bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {role === "doctor" && (
              <div className="space-y-4 rounded-xl border border-border bg-secondary/50 p-4">
                <div>
                  <Label>Specialization</Label>
                  <Input placeholder="e.g. Cardiologist" className="mt-1.5" />
                </div>
                <div>
                  <Label>Hospital / Clinic</Label>
                  <Input placeholder="e.g. City Heart Center" className="mt-1.5" />
                </div>
                <div>
                  <Label>License Number</Label>
                  <Input placeholder="e.g. MC-XXXXXXX" className="mt-1.5" />
                </div>
              </div>
            )}

            <Button className="w-full" size="lg">Create Account</Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

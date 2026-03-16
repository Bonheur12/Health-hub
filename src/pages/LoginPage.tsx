import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Eye, EyeOff } from "lucide-react";
import authBg from "@/assets/auth-background.jpg";

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("patient");

  return (
    <div className="flex min-h-screen">
      {/* Left image */}
      <div className="hidden w-1/2 lg:block">
        <img src={authBg} alt="Hospital" className="h-full w-full object-cover" />
      </div>

      {/* Form */}
      <div className="flex flex-1 items-center justify-center bg-background px-4">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <Heart className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">eHealth</span>
            </Link>
            <h1 className="mt-6 text-2xl font-bold text-foreground">Welcome back</h1>
            <p className="mt-1 text-muted-foreground">Sign in to your account</p>
          </div>

          <div className="space-y-5">
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="you@example.com" className="mt-1.5" />
            </div>
            <div>
              <Label>Password</Label>
              <div className="relative mt-1.5">
                <Input type={showPass ? "text" : "password"} placeholder="••••••••" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <Label>Role</Label>
              <div className="mt-1.5 flex gap-2">
                {["patient", "doctor", "admin"].map((r) => (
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

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-muted-foreground">
                <input type="checkbox" className="rounded border-border" /> Remember me
              </label>
              <a href="#" className="font-medium text-primary hover:underline">Forgot password?</a>
            </div>

            <Link to={role === "doctor" ? "/doctor-dashboard" : role === "admin" ? "/admin-dashboard" : "/patient-dashboard"}>
              <Button className="w-full" size="lg">Sign In</Button>
            </Link>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="font-medium text-primary hover:underline">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

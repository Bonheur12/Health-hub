import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, Eye, EyeOff, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import authBg from "@/assets/auth-background.jpg";

export default function RegisterPage() {
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("patient");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [hospital, setHospital] = useState("");
  const [licenseNumber, setLicenseNumber] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !password) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    const metadata: Record<string, string> = {
      full_name: fullName,
      role,
      phone,
    };
    if (role === "doctor") {
      metadata.specialization = specialization;
      metadata.hospital = hospital;
      metadata.license_number = licenseNumber;
    }

    const { error } = await signUp(email, password, metadata);
    setIsLoading(false);

    if (error) {
      toast.error(error);
      return;
    }

    toast.success("Account created! Check your email to confirm, or sign in now.");
    navigate("/login");
  };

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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label>Full Name</Label>
              <Input placeholder="John Doe" className="mt-1.5" value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={isLoading} />
            </div>
            <div>
              <Label>Email</Label>
              <Input type="email" placeholder="you@example.com" className="mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} disabled={isLoading} />
            </div>
            <div>
              <Label>Phone</Label>
              <Input type="tel" placeholder="+1 (555) 000-0000" className="mt-1.5" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={isLoading} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Password</Label>
                <div className="relative mt-1.5">
                  <Input type={showPass ? "text" : "password"} placeholder="••••••" value={password} onChange={(e) => setPassword(e.target.value)} disabled={isLoading} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
              <div>
                <Label>Confirm Password</Label>
                <Input type="password" placeholder="••••••" className="mt-1.5" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} disabled={isLoading} />
              </div>
            </div>

            <div>
              <Label>I am a</Label>
              <div className="mt-1.5 flex gap-2">
                {["patient", "doctor"].map((r) => (
                  <button
                    key={r}
                    type="button"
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
                  <Input placeholder="e.g. Cardiologist" className="mt-1.5" value={specialization} onChange={(e) => setSpecialization(e.target.value)} disabled={isLoading} />
                </div>
                <div>
                  <Label>Hospital / Clinic</Label>
                  <Input placeholder="e.g. City Heart Center" className="mt-1.5" value={hospital} onChange={(e) => setHospital(e.target.value)} disabled={isLoading} />
                </div>
                <div>
                  <Label>License Number</Label>
                  <Input placeholder="e.g. MC-XXXXXXX" className="mt-1.5" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} disabled={isLoading} />
                </div>
              </div>
            )}

            <Button className="w-full" size="lg" type="submit" disabled={isLoading}>
              {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Creating account...</> : "Create Account"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Brain, Stethoscope, Users, ShieldCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type RoleTab = "patient" | "doctor" | "admin";

const LandingPage = () => {
  const [activeRole, setActiveRole] = useState<RoleTab>("patient");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [goal, setGoal] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const resetFields = () => {
    setEmail("");
    setPassword("");
    setFullName("");
    setSpecialization("");
    setAge("");
    setGender("");
    setGoal("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (mode === "login") {
      const { error } = await signIn(email, password);
      if (error) {
        toast({ title: "Login failed", description: error, variant: "destructive" });
      } else {
        // Navigate will be handled by auth state change + route protection
        navigate("/dashboard");
      }
    } else {
      if (activeRole === "admin") {
        toast({ title: "Admin signup disabled", description: "Admin accounts cannot be created via signup.", variant: "destructive" });
        setSubmitting(false);
        return;
      }
      const metadata: Record<string, string> = {
        full_name: fullName,
        role: activeRole,
      };
      if (activeRole === "doctor") {
        metadata.specialization = specialization;
      } else {
        if (age) metadata.age = age;
        metadata.gender = gender;
        metadata.goal = goal;
      }
      const { error } = await signUp(email, password, metadata);
      if (error) {
        toast({ title: "Signup failed", description: error, variant: "destructive" });
      } else {
        toast({ title: "Account created!", description: "You can now sign in." });
        setMode("login");
        resetFields();
      }
    }
    setSubmitting(false);
  };

  const roleIcons = {
    patient: <Users className="h-5 w-5" />,
    doctor: <Stethoscope className="h-5 w-5" />,
    admin: <ShieldCheck className="h-5 w-5" />,
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      {/* Header */}
      <div className="mb-8 text-center animate-fade-in">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
          <Brain className="h-8 w-8 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-bold text-foreground">Smart Therapy</h1>
        <p className="mt-2 text-muted-foreground">Your mental health companion — with Doctor</p>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-md animate-fade-in">
        <div className="rounded-xl border bg-card p-6 shadow-sm">
          <Tabs
            value={activeRole}
            onValueChange={(v) => {
              setActiveRole(v as RoleTab);
              resetFields();
              if (v === "admin") setMode("login");
            }}
          >
            <TabsList className="mb-6 w-full">
              <TabsTrigger value="patient" className="flex-1 gap-2">
                {roleIcons.patient} Patient
              </TabsTrigger>
              <TabsTrigger value="doctor" className="flex-1 gap-2">
                {roleIcons.doctor} Doctor
              </TabsTrigger>
              <TabsTrigger value="admin" className="flex-1 gap-2">
                {roleIcons.admin} Admin
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeRole}>
              {/* Mode toggle (not for admin) */}
              {activeRole !== "admin" && (
                <div className="mb-5 flex gap-2">
                  <Button
                    type="button"
                    variant={mode === "login" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => { setMode("login"); resetFields(); }}
                  >
                    Sign In
                  </Button>
                  <Button
                    type="button"
                    variant={mode === "signup" ? "default" : "outline"}
                    className="flex-1"
                    onClick={() => { setMode("signup"); resetFields(); }}
                  >
                    Sign Up
                  </Button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && activeRole !== "admin" && (
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" required />
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={activeRole === "admin" ? "admin@smarttherapy.com" : "you@example.com"}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required minLength={6} />
                </div>

                {/* Doctor signup fields */}
                {mode === "signup" && activeRole === "doctor" && (
                  <div className="space-y-2">
                    <Label>Specialization</Label>
                    <Input value={specialization} onChange={(e) => setSpecialization(e.target.value)} placeholder="e.g. Cognitive Behavioral Therapy" required />
                  </div>
                )}

                {/* Patient signup fields */}
                {mode === "signup" && activeRole === "patient" && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-2">
                        <Label>Age</Label>
                        <Input type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="25" />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select value={gender} onValueChange={setGender}>
                          <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Mental Health Goal</Label>
                      <Input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g. Manage Anxiety" />
                    </div>
                  </>
                )}

                <Button type="submit" className="w-full gap-2" disabled={submitting}>
                  {submitting ? "Please wait..." : (
                    <>
                      {mode === "login" ? "Sign In" : "Create Account"}
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>

              {activeRole === "admin" && (
                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Admin login only. Contact system administrator for access.
                </p>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

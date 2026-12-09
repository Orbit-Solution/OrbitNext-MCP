import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { SESSION_KEY, validateDemoCredentials } from "@/lib/demo";
import { useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import {
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  ShieldCheck,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { Brand } from "./shared";
type Session = {
  ready: boolean;
  signedIn: boolean;
  signIn: (email: string, password: string) => boolean;
  logout: () => void;
};
const SessionContext = createContext<Session>({
  ready: false,
  signedIn: false,
  signIn: () => false,
  logout: () => {},
});
export const useSession = () => useContext(SessionContext);
export function SessionProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    setSignedIn(localStorage.getItem(SESSION_KEY) === "active");
    setReady(true);
  }, []);
  function signIn(email: string, password: string) {
    if (!validateDemoCredentials(email, password)) return false;
    localStorage.setItem(SESSION_KEY, "active");
    setSignedIn(true);
    return true;
  }
  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setSignedIn(false);
  }
  return (
    <SessionContext.Provider value={{ ready, signedIn, signIn, logout }}>
      {children}
    </SessionContext.Provider>
  );
}
export function Login() {
  const { signIn } = useSession();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    await new Promise((r) => setTimeout(r, 650));
    if (!signIn(email, password)) setError("Invalid email or password. Please try again.");
    else await navigate({ to: "/" });
    setBusy(false);
  }
  return (
    <div className="login-page">
      <section className="login-brand-panel">
        <Brand />
        <div>
          <div className="mb-5 flex items-center gap-2 text-xs font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" /> THE CONNECTED BUSINESS PLATFORM
          </div>
          <h2 className="login-statement">
            Your whole business.
            <br />
            <span>One clear view.</span>
          </h2>
          <p className="mt-6 max-w-sm leading-7 text-muted-foreground">
            Finance, people, inventory and possibilities. Everything comes together with OrbitNext
            ERP.
          </p>
          <div className="login-preview">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium">Business at a glance</span>
              <BarChart3 className="size-4 text-primary" />
            </div>
            <div className="mt-6 grid grid-cols-3 gap-5">
              {[
                ["Revenue", "LKR 4.2M"],
                ["Orders", "1,284"],
                ["Net profit", "LKR 1.24M"],
              ].map(([l, v]) => (
                <div key={l}>
                  <div className="text-[10px] text-muted-foreground">{l}</div>
                  <div className="mt-2 text-lg font-semibold">{v}</div>
                  <div className="mt-2 flex gap-1 text-[10px] text-success">
                    <TrendingUp className="size-3" /> Growing together
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="login-brand-footer text-xs text-muted-foreground">
          © 2026 Orbit Solution. All rights reserved.
        </p>
      </section>
      <section className="login-form-panel">
        <form className="login-form" onSubmit={submit}>
          <span className="status mb-7">Demo Environment</span>
          <h1>Welcome back.</h1>
          <p className="mt-3 mb-9 text-sm text-muted-foreground">
            Sign in to your OrbitNext workspace.
          </p>
          <label className="field-label" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            className="field mb-5"
            placeholder="you@company.com"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <label className="field-label" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={show ? "text" : "password"}
              className="field pr-12"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff /> : <Eye />}
            </Button>
          </div>
          {error && (
            <p role="alert" className="mt-3 text-xs text-destructive">
              {error}
            </p>
          )}
          <Button className="mt-7 h-11 w-full" disabled={busy}>
            {busy ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              <>
                Sign in to workspace
                <ArrowRight className="ml-auto" />
              </>
            )}
          </Button>
          <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-muted-foreground">
            <ShieldCheck className="size-3.5" /> Frontend prototype · Simulated sign-in
          </div>
          <p className="mt-16 text-center text-xs text-muted-foreground">
            OrbitNext ERP <span className="mx-2">/</span> by Orbit Solution
          </p>
        </form>
      </section>
    </div>
  );
}

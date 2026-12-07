"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { TbAperture } from "react-icons/tb";
import { authClient } from "@/lib/auth-client";

function checkPassword(p) {
  if (p.length < 6) return "Password must be at least 6 characters long";
  if (!/[A-Z]/.test(p)) return "Password must contain an uppercase letter";
  if (!/[a-z]/.test(p)) return "Password must contain a lowercase letter";
  return "";
}

export default function RegisterPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [pwError, setPwError] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const f = new FormData(e.target);
    const pwErr = checkPassword(f.get("password"));
    setPwError(pwErr);
    if (pwErr) return toast.error(pwErr);
    setBusy(true);
    const { error: err } = await authClient.signUp.email({
      name: f.get("name"),
      email: f.get("email"),
      password: f.get("password"),
      image: f.get("photo") || undefined,
    });
    setBusy(false);
    if (err) {
      const msg = err.message || "Registration failed. Please try again.";
      setError(msg);
      return toast.error(msg);
    }
    toast.success("Account created! Please log in.");
    router.push("/login");
  };

  const google = async () => {
    const { error: err } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (err) toast.error(err.message || "Google sign-in failed");
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl bg-base-200 p-8 shadow-sm">
        <TbAperture className="mx-auto h-10 w-10 text-primary" />
        <h1 className="section-title mt-2 text-center">Create your account</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Name</span>
            <input name="name" required className="input w-full" placeholder="Your full name" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Email</span>
            <input name="email" type="email" required className="input w-full" placeholder="you@email.com" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Photo URL</span>
            <input name="photo" type="url" className="input w-full" placeholder="https://..." />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Password</span>
            <input name="password" type="password" required className={`input w-full ${pwError ? "input-error" : ""}`} placeholder="Uppercase, lowercase, 6+ characters" />
            {pwError && <span role="alert" className="mt-1 block text-sm text-error">{pwError}</span>}
          </label>
          {error && <p role="alert" className="rounded-lg bg-error/15 p-3 text-sm font-medium text-error">{error}</p>}
          <button className="btn-brand w-full" disabled={busy}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Register"}
          </button>
        </form>
        <div className="divider my-6">or</div>
        <button onClick={google} className="btn w-full rounded-full"><FcGoogle className="h-5 w-5" /> Continue with Google</button>
        <p className="mt-6 text-center text-sm">
          Already have an account? <Link href="/login" className="font-semibold text-primary hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

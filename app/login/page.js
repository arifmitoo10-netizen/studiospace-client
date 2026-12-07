"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/auth-client";
import { TbAperture } from "react-icons/tb";

function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirect = params.get("redirect") || "/";
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    const f = new FormData(e.target);
    setBusy(true);
    const { error: err } = await authClient.signIn.email({ email: f.get("email"), password: f.get("password") });
    setBusy(false);
    if (err) {
      const msg = err.message || "Incorrect email or password";
      setError(msg);
      return toast.error(msg);
    }
    toast.success("Welcome back to StudioSpace!");
    router.replace(redirect);
  };

  const google = async () => {
    const { error: err } = await authClient.signIn.social({ provider: "google", callbackURL: redirect });
    if (err) toast.error(err.message || "Google sign-in failed");
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-12">
      <div className="w-full rounded-2xl bg-base-200 p-8 shadow-sm">
        <TbAperture className="mx-auto h-10 w-10 text-primary" />
        <h1 className="section-title mt-2 text-center">Login to StudioSpace</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Email</span>
            <input name="email" type="email" required className="input w-full" placeholder="you@email.com" />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-semibold">Password</span>
            <input name="password" type="password" required className="input w-full" placeholder="Your password" />
          </label>
          <button type="button" onClick={() => toast("Password reset is coming soon.", { icon: "🔧" })} className="text-sm font-medium text-primary hover:underline">
            Forgot password?
          </button>
          {error && <p role="alert" className="rounded-lg bg-error/15 p-3 text-sm font-medium text-error">{error}</p>}
          <button className="btn-brand w-full" disabled={busy}>
            {busy ? <span className="loading loading-spinner loading-sm" /> : "Login"}
          </button>
        </form>
        <div className="divider my-6">or</div>
        <button onClick={google} className="btn w-full rounded-full"><FcGoogle className="h-5 w-5" /> Continue with Google</button>
        <p className="mt-6 text-center text-sm">
          New to StudioSpace? <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}

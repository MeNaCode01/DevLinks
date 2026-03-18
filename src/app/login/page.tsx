"use client";

import { login } from "@/actions/auth";
import SubmitButton from "@/components/SubmitButton";
import { useSearchParams } from "next/navigation";

export default function LoginPage() {
  const params = useSearchParams();
  const error = params.get("error");

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="panel-dark w-full max-w-md p-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">Login</h1>
          <p className="text-sm text-white/60">
            Access your dashboard and manage your profile links.
          </p>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <form action={login} className="mt-6 space-y-4">
          <div>
            <input name="email" placeholder="Email" className="field-dark" />
          </div>

          <div>
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="field-dark"
            />
          </div>

          <SubmitButton
            text="Login"
            className="w-full"
            status="Logging in..."
          />
        </form>
      </div>
    </div>
  );
}

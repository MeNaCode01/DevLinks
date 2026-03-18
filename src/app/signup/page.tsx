"use client";

import { useState } from "react";
import { signup } from "@/actions/auth";
import SubmitButton from "@/components/SubmitButton";
import { useSearchParams } from "next/navigation";

export default function SignupPage() {
  const params = useSearchParams();
  const error = params.get("error");
  const [available, setAvailable] = useState<boolean | null>(null);
  async function checkUsername(username: string) {
    if (!username) return;

    const res = await fetch(`/api/username-check?username=${username}`);
    const data = await res.json();
    setAvailable(data.available);
  }
  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="panel-dark w-full max-w-md p-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-white">Signup</h1>
          <p className="text-sm text-white/60">
            Create an account to publish and edit your profile links.
          </p>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <form action={signup} className="mt-6 space-y-4">
          <div>
            <input name="email" placeholder="Email" className="field-dark" />
          </div>

          <div>
            <input
              name="username"
              placeholder="Username"
              className="field-dark"
              onChange={(e) => checkUsername(e.target.value)}
            />
            {available === true && (
              <p className="text-green-600 text-sm">Username available</p>
            )}

            {available === false && (
              <p className="text-red-600 text-sm">Username already taken</p>
            )}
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
            text="Create account"
            className="w-full"
            status="Signing in..."
          />
        </form>
      </div>
    </div>
  );
}

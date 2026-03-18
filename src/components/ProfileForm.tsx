"use client";

import { updateProfile } from "@/actions/profile";
import { useState } from "react";
import SubmitButton from "./SubmitButton";

type Props = {
  name: string | null;
  bio: string | null;
  username: string;
  className?: string;
};

function ProfileForm({ name, bio, username, className }: Props) {
  const [available, setAvailable] = useState<boolean | null>(null);
  async function checkUsername(userName: string) {
    if (!userName) return;
    if (userName == username) {
      return;
    }
    const res = await fetch(`/api/username-check?username=${userName}`);
    const data = await res.json();
    setAvailable(data.available);
  }
  return (
    <form
      action={updateProfile}
      className={`panel-dark space-y-5 p-6 ${className ?? ""}`}
    >
      <div className="space-y-1">
        <h2 className="text-xl font-semibold text-white">Profile</h2>
        <p className="text-sm text-white/60">
          Update how your profile appears on your public page.
        </p>
      </div>

      <input
        name="name"
        placeholder="Name"
        defaultValue={name ?? ""}
        className="field-dark"
      />

      <div>
        <input
          name="username"
          placeholder="Username"
          defaultValue={username}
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

      <textarea
        name="bio"
        placeholder="Bio"
        defaultValue={bio ?? ""}
        rows={4}
        className="field-dark resize-none"
      />

      <SubmitButton text="Update Profile" className="w-full" />
    </form>
  );
}

export default ProfileForm;

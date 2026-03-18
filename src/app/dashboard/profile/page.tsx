import { getCurrentUser } from "@/lib/auth";
import ProfileForm from "@/components/ProfileForm";

export default async function ProfilePage() {
  const user = await getCurrentUser();

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white">Edit Profile</h1>

      <ProfileForm
        name={user?.name ?? null}
        bio={user?.bio ?? null}
        username={user!.username}
      />
    </div>
  );
}

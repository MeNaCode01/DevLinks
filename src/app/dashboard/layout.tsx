import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";
import { logout } from "@/actions/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <div className="w-60 shrink-0 flex flex-col border-r border-white/10 bg-black/40 p-6 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white">DevLinks</h2>

        <nav className="flex flex-col space-y-1">
          <Link
            href="/dashboard"
            className="rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Overview
          </Link>
          <Link
            href="/dashboard/profile"
            className="rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Profile
          </Link>
          <Link
            href="/dashboard/links"
            className="rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Links
          </Link>
          <Link
            href="/dashboard/projects"
            className="rounded-lg px-3 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            Projects
          </Link>
          <Link
            href={`/${user.username}`}
            className="rounded-lg px-3 py-2 text-sm text-emerald-400 transition hover:bg-white/10 hover:text-emerald-300"
          >
            Public Page ↗
          </Link>
        </nav>

        <div className="mt-5 pt-6 border-t border-white/10">
          <form action={logout}>
            <button
              type="submit"
              className="button-secondary-dark w-full hover:scale-105 hover:bg-red-600"
            >
              Logout
            </button>
          </form>
        </div>
      </div>

      {/* Page Content */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10">
        <div className="mx-auto w-full max-w-4xl">{children}</div>
      </div>
    </div>
  );
}

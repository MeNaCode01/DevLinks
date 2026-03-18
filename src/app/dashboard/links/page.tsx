import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import LinksEditor from "@/components/LinksEditor";

export default async function LinksPage() {
  const user = await getCurrentUser();

  const links = await prisma.link.findMany({
    where: { userId: user!.id },
  });

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold text-white">Manage Links</h1>

      <LinksEditor links={links} />
    </div>
  );
}

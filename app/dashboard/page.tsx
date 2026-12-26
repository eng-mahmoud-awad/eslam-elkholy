import DashboardClient from "./DashboardClients";
import { prisma } from "@/lib/prisma";
import { getSocialProof } from "@/lib/social";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [categories, { clientPhotos, clientReviews }] = await Promise.all([
    prisma.category.findMany({
      orderBy: { order: "asc" },
      include: {
        products: {
          orderBy: { order: "asc" },
        },
      },
    }),
    getSocialProof(),
  ]);

  return (
    <DashboardClient
      categories={categories}
      clientPhotos={clientPhotos}
      clientReviews={clientReviews}
    />
  );
}

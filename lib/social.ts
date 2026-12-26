import { prisma } from "@/lib/prisma";
import { optimizeUrl } from "@/lib/cloudinary-url";

export type ClientPhotoItem = {
  id: string;
  caption: string;
  clientName: string;
  location: string;
  imageUrl: string;
  publicId: string;
  order: number;
  createdAt: string;
};

export type ClientReviewItem = {
  id: string;
  clientName: string;
  city: string;
  rating: number;
  comment: string;
  product: string;
  order: number;
  createdAt: string;
};

export async function getSocialProof(): Promise<{
  clientPhotos: ClientPhotoItem[];
  clientReviews: ClientReviewItem[];
}> {
  try {
    const [photoRows, reviewRows] = await Promise.all([
      prisma.clientPhoto.findMany({
        where: { isActive: true },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
      prisma.clientReview.findMany({
        where: { isActive: true },
        orderBy: [{ order: "asc" }, { createdAt: "desc" }],
      }),
    ]);

    const clientPhotos: ClientPhotoItem[] = photoRows.map((p) => ({
      id: p.id,
      caption: p.caption ?? "",
      clientName: p.clientName ?? "",
      location: p.location ?? "",
      imageUrl: optimizeUrl(p.imageUrl, 1200),
      publicId: p.publicId ?? "",
      order: p.order,
      createdAt: p.createdAt.toISOString(),
    }));

    const clientReviews: ClientReviewItem[] = reviewRows.map((r) => ({
      id: r.id,
      clientName: r.clientName,
      city: r.city ?? "",
      rating: Math.min(5, Math.max(1, Math.round(r.rating))),
      comment: r.comment,
      product: r.product ?? "",
      order: r.order,
      createdAt: r.createdAt.toISOString(),
    }));

    return { clientPhotos, clientReviews };
  } catch (error) {
    console.error("Error fetching social proof:", error);
    return { clientPhotos: [], clientReviews: [] };
  }
}

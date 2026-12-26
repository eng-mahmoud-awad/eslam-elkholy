"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { cloudinary } from "@/lib/cloudinary";

type ActionResult = { ok: boolean; error?: string };

function revalidateSocial() {
  revalidatePath("/");
  revalidatePath("/dashboard");
}

function extractPublicId(url: string): string | null {
  try {
    const match = url.match(/\/upload\/(?:.*?\/)?v\d+\/(.+)$/);
    const path = match ? match[1] : url.split("/upload/")[1];
    if (!path) return null;
    return path.replace(/\.[^./]+$/, "");
  } catch {
    return null;
  }
}

function readTrimmed(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function clampRating(raw: string): number {
  const parsed = Number(raw);
  if (!Number.isFinite(parsed)) return 5;
  return Math.min(5, Math.max(1, Math.round(parsed)));
}

export async function createClientPhoto(
  formData: FormData
): Promise<ActionResult> {
  try {
    const imageUrl = readTrimmed(formData, "imageUrl");
    if (!imageUrl) {
      return { ok: false, error: "رابط الصورة مطلوب" };
    }

    const rawPublicId = readTrimmed(formData, "publicId");
    const publicId =
      !rawPublicId || rawPublicId.startsWith("http")
        ? extractPublicId(imageUrl) ?? ""
        : rawPublicId;

    const clientName = readTrimmed(formData, "clientName") || null;
    const caption = readTrimmed(formData, "caption") || null;
    const location = readTrimmed(formData, "location") || null;

    await prisma.clientPhoto.create({
      data: {
        imageUrl,
        publicId,
        clientName,
        caption,
        location,
      },
    });

    revalidateSocial();
    return { ok: true };
  } catch (error) {
    console.error("Error creating client photo:", error);
    return { ok: false, error: "فشل إضافة صورة العميل" };
  }
}

export async function deleteClientPhoto(id: string): Promise<ActionResult> {
  try {
    if (!id) {
      return { ok: false, error: "معرّف الصورة مطلوب" };
    }

    const existing = await prisma.clientPhoto.findUnique({
      where: { id },
      select: { imageUrl: true, publicId: true },
    });

    if (!existing) {
      return { ok: false, error: "الصورة غير موجودة" };
    }

    await prisma.clientPhoto.delete({ where: { id } });

    const cloudinaryId =
      existing.publicId || extractPublicId(existing.imageUrl);
    if (cloudinaryId) {
      try {
        await cloudinary.uploader.destroy(cloudinaryId);
      } catch (cloudError) {
        console.error(
          "Error deleting client photo from Cloudinary:",
          cloudinaryId,
          cloudError
        );
      }
    }

    revalidateSocial();
    return { ok: true };
  } catch (error) {
    console.error("Error deleting client photo:", error);
    return { ok: false, error: "فشل حذف صورة العميل" };
  }
}

export async function createClientReview(
  formData: FormData
): Promise<ActionResult> {
  try {
    const clientName = readTrimmed(formData, "clientName");
    const comment = readTrimmed(formData, "comment");

    if (!clientName) {
      return { ok: false, error: "اسم العميل مطلوب" };
    }
    if (!comment) {
      return { ok: false, error: "نص التقييم مطلوب" };
    }

    const city = readTrimmed(formData, "city") || null;
    const product = readTrimmed(formData, "product") || null;
    const rating = clampRating(readTrimmed(formData, "rating"));

    await prisma.clientReview.create({
      data: {
        clientName,
        comment,
        city,
        product,
        rating,
      },
    });

    revalidateSocial();
    return { ok: true };
  } catch (error) {
    console.error("Error creating client review:", error);
    return { ok: false, error: "فشل إضافة تقييم العميل" };
  }
}

export async function updateClientReview(
  id: string,
  formData: FormData
): Promise<ActionResult> {
  try {
    if (!id) {
      return { ok: false, error: "معرّف التقييم مطلوب" };
    }

    const clientName = readTrimmed(formData, "clientName");
    const comment = readTrimmed(formData, "comment");

    if (!clientName) {
      return { ok: false, error: "اسم العميل مطلوب" };
    }
    if (!comment) {
      return { ok: false, error: "نص التقييم مطلوب" };
    }

    const city = readTrimmed(formData, "city") || null;
    const product = readTrimmed(formData, "product") || null;
    const rating = clampRating(readTrimmed(formData, "rating"));

    await prisma.clientReview.update({
      where: { id },
      data: {
        clientName,
        comment,
        city,
        product,
        rating,
      },
    });

    revalidateSocial();
    return { ok: true };
  } catch (error) {
    console.error("Error updating client review:", error);
    return { ok: false, error: "فشل تعديل تقييم العميل" };
  }
}

export async function deleteClientReview(id: string): Promise<ActionResult> {
  try {
    if (!id) {
      return { ok: false, error: "معرّف التقييم مطلوب" };
    }

    await prisma.clientReview.delete({ where: { id } });

    revalidateSocial();
    return { ok: true };
  } catch (error) {
    console.error("Error deleting client review:", error);
    return { ok: false, error: "فشل حذف تقييم العميل" };
  }
}

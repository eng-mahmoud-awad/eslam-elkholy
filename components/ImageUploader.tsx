"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";
import { optimizeUrl } from "@/lib/cloudinary-url";
import { deleteImageFromCloudinary } from "@/app/dashboard/actions";
import { siteConfig } from "@/site.config";

const t = siteConfig.texts.uploader;

export type UploadedImage = { url: string; publicId: string };

const MAX_MB = 10;

async function uploadOne(file: File): Promise<UploadedImage> {
  const signRes = await fetch("/api/cloudinary/sign", { method: "POST" });
  if (!signRes.ok) throw new Error(t.signFailed);
  const { signature, timestamp, apiKey, cloudName, folder } =
    await signRes.json();

  const form = new FormData();
  form.append("file", file);
  form.append("api_key", apiKey);
  form.append("timestamp", String(timestamp));
  form.append("signature", signature);
  form.append("folder", folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    {
      method: "POST",
      body: form,
    }
  );
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error?.message ?? `${t.uploadFailed} (${res.status})`);
  }
  return { url: data.secure_url, publicId: data.public_id };
}

export default function ImageUploader({
  value,
  onChange,
  max = 8,
}: {
  value: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0) return;

    const files = Array.from(list)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, Math.max(max - value.length, 0));

    if (files.some((f) => f.size > MAX_MB * 1024 * 1024)) {
      toast.error(t.maxSize(MAX_MB));
      return;
    }
    if (files.length === 0) {
      toast.error(value.length >= max ? t.maxCount(max) : t.imagesOnly);
      return;
    }

    setBusy(true);
    const tid = toast.loading(t.uploading);
    try {
      const uploaded = await Promise.all(files.map(uploadOne));
      onChange([...value, ...uploaded]);
      toast.success(uploaded.length > 1 ? t.uploadedMany : t.uploadedOne, {
        id: tid,
      });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : t.uploadError, { id: tid });
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const remove = async (i: number) => {
    const imageToDelete = value[i];
    onChange(value.filter((_, idx) => idx !== i));

    if (!imageToDelete.publicId || imageToDelete.publicId.startsWith("http")) {
      toast.success(t.deleted);
      return;
    }

    const tid = toast.loading(t.deleting);
    try {
      await deleteImageFromCloudinary(imageToDelete.publicId);
      toast.success(t.deleted, { id: tid });
    } catch {
      toast.error(t.deleteFailed, { id: tid });
    }
  };

  const makeMain = (i: number) =>
    onChange([value[i], ...value.filter((_, idx) => idx !== i)]);

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 min-[560px]:grid-cols-3">
        {value.map((img, i) => (
          <div
            key={`${img.publicId}-${i}`}
            className="relative overflow-hidden rounded-none border border-champagne/20 bg-charcoal"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              src={optimizeUrl(img.url, 300)}
              alt=""
              className="block aspect-[4/3] w-full object-cover"
            />
            {i === 0 && (
              <span className="absolute top-2 start-2 rounded-none bg-champagne px-2 py-0.5 text-[11px] font-semibold text-charcoal">
                {t.main}
              </span>
            )}
            <div className="flex items-center justify-between gap-1 border-t border-champagne/15 bg-panel px-2.5 py-2 text-xs">
              {i !== 0 ? (
                <button
                  type="button"
                  onClick={() => makeMain(i)}
                  className="font-medium text-champagne hover:text-champagne-bright transition-colors cursor-pointer"
                >
                  {t.makeMain}
                </button>
              ) : (
                <span className="text-[11px] text-stone-muted">الغلاف</span>
              )}
              <button
                type="button"
                onClick={() => remove(i)}
                className="font-medium text-[#F2B8B5] hover:text-alabaster transition-colors cursor-pointer"
              >
                {t.remove}
              </button>
            </div>
          </div>
        ))}

        {value.length < max && (
          <button
            type="button"
            disabled={busy}
            onClick={() => inputRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              if (!busy) handleFiles(e.dataTransfer.files);
            }}
            className={`flex aspect-[4/3] flex-col items-center justify-center gap-1.5 rounded-none border border-dashed p-4 text-center transition-colors disabled:opacity-55 cursor-pointer ${
              dragActive
                ? "border-champagne bg-surface text-champagne-bright"
                : "border-champagne/40 bg-charcoal text-champagne hover:border-champagne hover:bg-surface/60"
            }`}
          >
            <span className="text-xs sm:text-sm font-semibold">
              {busy ? t.busy : t.add}
            </span>
            <span className="text-[11px] text-stone-muted">
              حتى <span dir="ltr">{MAX_MB}MB</span> ·{" "}
              <span dir="ltr">
                {value.length}/{max}
              </span>
            </span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={max > 1}
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />
    </div>
  );
}

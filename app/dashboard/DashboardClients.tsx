"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  addCategory,
  addProduct,
  deleteCategory,
  deleteProduct,
  editCategory,
  editProduct,
} from "./actions";
import {
  createClientPhoto,
  createClientReview,
  deleteClientPhoto,
  deleteClientReview,
  updateClientReview,
} from "@/app/dashboard/social-actions";
import type { ClientPhotoItem, ClientReviewItem } from "@/lib/social";
import ImageUploader, { type UploadedImage } from "@/components/ImageUploader";
import BrandLogo from "@/components/BrandLogo";
import { ArrowUpLeftIcon, CloseIcon } from "@/components/Icons";
import { siteConfig } from "@/site.config";

const d = siteConfig.texts.dashboard;

type DashboardSection = "catalog" | "photos" | "reviews";

type ProductImage = {
  url: string;
  publicId: string;
};

type Product = {
  id: string;
  name: string;
  material: string | null;
  dimensions: string | null;
  color: string | null;
  description: string | null;
  image: string | null;
  images?: ProductImage[];
};

type Category = {
  id: string;
  name: string;
  kind: string | null;
  products: Product[];
};

function AdminThumb({ src, alt }: { src: string | null; alt: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (!src || failedSrc === src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-surface via-panel to-charcoal p-4 text-center">
        <span className="mb-1.5 flex h-8 w-8 items-center justify-center border border-champagne/25 font-display-en text-xs text-champagne/70">
          ES
        </span>
        <span className="text-[11px] text-stone-muted line-clamp-1">{alt}</span>
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      loading="lazy"
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function DashboardClient({
  categories,
  clientPhotos = [],
  clientReviews = [],
}: {
  categories: Category[];
  clientPhotos?: ClientPhotoItem[];
  clientReviews?: ClientReviewItem[];
}) {
  const [isPending, startTransition] = useTransition();
  const [activeSection, setActiveSection] =
    useState<DashboardSection>("catalog");
  const [activeFilter, setActiveFilter] = useState<string>("ALL");

  // Catalog CRUD states
  const [catModal, setCatModal] = useState<{
    isOpen: boolean;
    data?: Category | null;
  }>({ isOpen: false });

  const [prodModal, setProdModal] = useState<{
    isOpen: boolean;
    catId?: string;
    data?: Product | null;
  }>({ isOpen: false });

  const [productImages, setProductImages] = useState<UploadedImage[]>([]);

  // Client Photos CRUD states
  const [clientPhotoFiles, setClientPhotoFiles] = useState<UploadedImage[]>([]);

  // Client Reviews CRUD states
  const [editingReview, setEditingReview] = useState<ClientReviewItem | null>(
    null
  );
  const [reviewRating, setReviewRating] = useState<number>(5);

  const totalProducts = useMemo(
    () => categories.reduce((sum, c) => sum + c.products.length, 0),
    [categories]
  );

  const visibleCategories = useMemo(() => {
    if (activeFilter === "ALL") return categories;
    return categories.filter((c) => c.id === activeFilter);
  }, [categories, activeFilter]);

  // --- Catalog Handlers (Untouched Contracts) ---
  const openProductModal = (catId?: string, product?: Product | null) => {
    if (product) {
      if (product.images && product.images.length > 0) {
        setProductImages(
          product.images.map((img) => ({
            url: img.url,
            publicId: img.publicId,
          }))
        );
      } else if (product.image) {
        setProductImages([{ url: product.image, publicId: product.image }]);
      } else {
        setProductImages([]);
      }
    } else {
      setProductImages([]);
    }
    setProdModal({ isOpen: true, catId, data: product });
  };

  const handleDeleteCategory = (id: string) => {
    if (!confirm(d.confirmDeleteCategory)) return;
    startTransition(async () => {
      const t = toast.loading(d.deletingCategory);
      try {
        await deleteCategory(id);
        if (activeFilter === id) setActiveFilter("ALL");
        toast.success(d.deletedCategory, { id: t });
      } catch {
        toast.error(d.deleteCategoryFailed, { id: t });
      }
    });
  };

  const handleDeleteProduct = (id: string) => {
    if (!confirm(d.confirmDeleteProduct)) return;
    startTransition(async () => {
      const t = toast.loading(d.deletingProduct);
      try {
        await deleteProduct(id);
        toast.success(d.deletedProduct, { id: t });
      } catch {
        toast.error(d.deleteProductFailed, { id: t });
      }
    });
  };

  const handleCategorySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const isEdit = Boolean(catModal.data);

    startTransition(async () => {
      const t = toast.loading(d.saving);
      try {
        if (catModal.data) await editCategory(catModal.data.id, formData);
        else await addCategory(formData);
        toast.success(isEdit ? d.categoryEdited : d.categoryAdded, { id: t });
        setCatModal({ isOpen: false });
      } catch {
        toast.error(d.saveCategoryFailed, { id: t });
      }
    });
  };

  const handleProductSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const isEdit = Boolean(prodModal.data);

    if (prodModal.catId) formData.append("categoryId", prodModal.catId);
    if (productImages.length > 0 || isEdit) {
      formData.append("images", JSON.stringify(productImages));
    }

    startTransition(async () => {
      const t = toast.loading(d.saving);
      try {
        if (prodModal.data) await editProduct(prodModal.data.id, formData);
        else await addProduct(formData);
        toast.success(isEdit ? d.productEdited : d.productAdded, { id: t });
        setProdModal({ isOpen: false });
      } catch {
        toast.error(d.saveProductFailed, { id: t });
      }
    });
  };

  // --- Client Photos Handlers ---
  const handleClientPhotoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (clientPhotoFiles.length === 0) {
      toast.error("يرجى رفع صورة مع العميل أولاً");
      return;
    }

    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    formData.set("imageUrl", clientPhotoFiles[0].url);
    formData.set("publicId", clientPhotoFiles[0].publicId || "");

    startTransition(async () => {
      const t = toast.loading("جاري حفظ الصورة...");
      try {
        const res = await createClientPhoto(formData);
        if (!res.ok) {
          toast.error(res.error || "تعذر حفظ الصورة، حاول مرة أخرى", {
            id: t,
          });
          return;
        }
        toast.success("تمت إضافة الصورة بنجاح", { id: t });
        setClientPhotoFiles([]);
        formEl.reset();
      } catch {
        toast.error("تعذر حفظ الصورة، حاول مرة أخرى", { id: t });
      }
    });
  };

  const handleDeleteClientPhoto = (id: string) => {
    if (!confirm("هل تريد حذف هذه الصورة نهائياً؟")) return;
    startTransition(async () => {
      const t = toast.loading("جاري حذف الصورة...");
      try {
        const res = await deleteClientPhoto(id);
        if (!res.ok) {
          toast.error(res.error || "تعذر حذف الصورة", { id: t });
          return;
        }
        toast.success("تم حذف الصورة", { id: t });
      } catch {
        toast.error("تعذر حذف الصورة، حاول مرة أخرى", { id: t });
      }
    });
  };

  // --- Client Reviews Handlers ---
  const startEditReview = (review: ClientReviewItem) => {
    setEditingReview(review);
    setReviewRating(Math.min(5, Math.max(1, review.rating || 5)));
    requestAnimationFrame(() => {
      document
        .getElementById("review-form-panel")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const cancelEditReview = () => {
    setEditingReview(null);
    setReviewRating(5);
  };

  const handleClientReviewSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const formData = new FormData(formEl);
    formData.set("rating", String(reviewRating));
    const targetEdit = editingReview;

    startTransition(async () => {
      const t = toast.loading("جاري حفظ رأي العميل...");
      try {
        const res = targetEdit
          ? await updateClientReview(targetEdit.id, formData)
          : await createClientReview(formData);

        if (!res.ok) {
          toast.error(res.error || "تعذر حفظ رأي العميل", { id: t });
          return;
        }

        toast.success(
          targetEdit ? "تم تحديث رأي العميل" : "تمت إضافة رأي العميل",
          { id: t }
        );
        setEditingReview(null);
        setReviewRating(5);
        formEl.reset();
      } catch {
        toast.error("تعذر حفظ رأي العميل، حاول مرة أخرى", { id: t });
      }
    });
  };

  const handleDeleteClientReview = (id: string) => {
    if (!confirm("هل تريد حذف رأي العميل هذا؟")) return;
    startTransition(async () => {
      const t = toast.loading("جاري حذف الرأي...");
      try {
        const res = await deleteClientReview(id);
        if (!res.ok) {
          toast.error(res.error || "تعذر حذف الرأي", { id: t });
          return;
        }
        if (editingReview?.id === id) {
          setEditingReview(null);
          setReviewRating(5);
        }
        toast.success("تم حذف الرأي", { id: t });
      } catch {
        toast.error("تعذر حذف الرأي، حاول مرة أخرى", { id: t });
      }
    });
  };

  return (
    <div
      dir={siteConfig.brand.dir}
      className="min-h-screen bg-background text-alabaster"
    >
      {/* Sticky Luxury Admin Header */}
      <header className="sticky top-0 z-30 border-b border-champagne/15 bg-charcoal/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-10">
          <div className="flex items-center gap-4">
            <BrandLogo variant="monogram" theme="dark" showArabicName />
            <span className="hidden h-6 w-px bg-champagne/20 sm:block" />
            <div className="hidden sm:block">
              <h1 className="font-display-ar text-lg font-semibold text-alabaster leading-tight">
                {d.title}
              </h1>
              <p className="text-xs text-stone-muted">{d.subtitle}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs text-stone-muted px-3 py-2 border border-champagne/15 bg-panel">
              <span
                dir="ltr"
                className="tabular-nums text-champagne font-semibold"
              >
                {categories.length}
              </span>
              <span>أقسام</span>
              <span className="mx-1 text-champagne/30">·</span>
              <span
                dir="ltr"
                className="tabular-nums text-champagne font-semibold"
              >
                {totalProducts}
              </span>
              <span>قطعة</span>
              <span className="mx-1 text-champagne/30">·</span>
              <span
                dir="ltr"
                className="tabular-nums text-champagne font-semibold"
              >
                {clientPhotos.length}
              </span>
              <span>صور عملاء</span>
              <span className="mx-1 text-champagne/30">·</span>
              <span
                dir="ltr"
                className="tabular-nums text-champagne font-semibold"
              >
                {clientReviews.length}
              </span>
              <span>آراء</span>
            </span>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-none border border-champagne/30 bg-surface/80 px-3.5 py-2.5 text-xs font-medium text-alabaster-soft hover:border-champagne hover:text-alabaster transition-colors [&_svg]:size-3.5"
            >
              <span>عرض المعرض</span>
              <ArrowUpLeftIcon />
            </Link>

            <button
              type="button"
              onClick={() => {
                setActiveSection("catalog");
                setCatModal({ isOpen: true, data: null });
              }}
              className="rounded-none bg-champagne px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright cursor-pointer"
            >
              {d.addCategory}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-10 sm:py-12">
        {/* Top 3-Section Luxury Tab Switcher (0px radius) */}
        <div
          role="tablist"
          aria-label="أقسام لوحة التحكم"
          className="mb-8 flex flex-wrap items-center gap-2.5 border-b border-champagne/15 pb-6"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "catalog"}
            onClick={() => setActiveSection("catalog")}
            className={`rounded-none px-5 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeSection === "catalog"
                ? "bg-champagne text-charcoal"
                : "border border-champagne/20 bg-panel text-stone hover:border-champagne/50 hover:text-alabaster"
            }`}
          >
            الأقسام والمنتجات{" "}
            <span dir="ltr" className="tabular-nums opacity-85">
              ({totalProducts})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "photos"}
            onClick={() => setActiveSection("photos")}
            className={`rounded-none px-5 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeSection === "photos"
                ? "bg-champagne text-charcoal"
                : "border border-champagne/20 bg-panel text-stone hover:border-champagne/50 hover:text-alabaster"
            }`}
          >
            صور مع العملاء{" "}
            <span dir="ltr" className="tabular-nums opacity-85">
              ({clientPhotos.length})
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeSection === "reviews"}
            onClick={() => setActiveSection("reviews")}
            className={`rounded-none px-5 py-3 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeSection === "reviews"
                ? "bg-champagne text-charcoal"
                : "border border-champagne/20 bg-panel text-stone hover:border-champagne/50 hover:text-alabaster"
            }`}
          >
            آراء العملاء{" "}
            <span dir="ltr" className="tabular-nums opacity-85">
              ({clientReviews.length})
            </span>
          </button>
        </div>

        {/* ================================================================
         * TAB 1 — الأقسام والمنتجات (Existing Catalog CRUD)
         * ================================================================ */}
        {activeSection === "catalog" && (
          <>
            {categories.length > 0 && (
              <div className="mb-8 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <button
                  type="button"
                  onClick={() => setActiveFilter("ALL")}
                  className={`shrink-0 rounded-none px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeFilter === "ALL"
                      ? "bg-champagne text-charcoal"
                      : "border border-champagne/15 bg-surface text-stone hover:text-alabaster"
                  }`}
                >
                  جميع الأقسام{" "}
                  <span dir="ltr" className="tabular-nums">
                    ({categories.length})
                  </span>
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveFilter(cat.id)}
                    className={`shrink-0 rounded-none px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      activeFilter === cat.id
                        ? "bg-champagne text-charcoal"
                        : "border border-champagne/15 bg-surface text-stone hover:text-alabaster"
                    }`}
                  >
                    {cat.name}{" "}
                    <span dir="ltr" className="tabular-nums">
                      ({cat.products.length})
                    </span>
                  </button>
                ))}
              </div>
            )}

            {categories.length === 0 ? (
              <div className="rounded-none border border-champagne/20 bg-panel p-12 text-center">
                <h2 className="font-display-ar text-2xl font-semibold text-alabaster">
                  لا توجد أقسام مضافة بعد
                </h2>
                <p className="mt-2 text-sm text-stone">
                  ابدأ بإضافة قسم جديد لتنظيم معروضات إسلام الخولي للأثاث الفاخر.
                </p>
                <button
                  type="button"
                  onClick={() => setCatModal({ isOpen: true, data: null })}
                  className="mt-6 rounded-none bg-champagne px-6 py-3 text-sm font-semibold text-charcoal hover:bg-champagne-bright transition-colors cursor-pointer"
                >
                  {d.addCategory}
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {visibleCategories.map((category) => (
                  <section
                    key={category.id}
                    className="rounded-none border border-champagne/15 bg-panel p-5 sm:p-7"
                  >
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-champagne/15 pb-5">
                      <div className="flex flex-wrap items-baseline gap-3">
                        <h2 className="font-display-ar text-2xl sm:text-3xl font-semibold text-alabaster">
                          {category.name}
                        </h2>
                        <span className="text-xs text-champagne">
                          <span dir="ltr" className="tabular-nums">
                            {category.products.length}
                          </span>{" "}
                          قطعة
                        </span>
                        {category.kind && (
                          <span className="rounded-none border border-champagne/20 bg-charcoal px-2.5 py-0.5 text-[11px] font-medium text-stone-muted">
                            {category.kind}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2.5">
                        <button
                          type="button"
                          onClick={() => openProductModal(category.id, null)}
                          className="rounded-none border border-champagne/45 bg-champagne/15 px-4 py-2 text-xs sm:text-sm font-semibold text-champagne transition-colors hover:bg-champagne hover:text-charcoal cursor-pointer"
                        >
                          {d.addProduct}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setCatModal({ isOpen: true, data: category })
                          }
                          className="rounded-none border border-champagne/20 bg-surface px-4 py-2 text-xs sm:text-sm font-medium text-alabaster-soft transition-colors hover:border-champagne/50 hover:text-alabaster cursor-pointer"
                        >
                          {d.editCategory}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCategory(category.id)}
                          disabled={isPending}
                          className="rounded-none border border-[#8A3A3D]/45 bg-[#291718] px-4 py-2 text-xs sm:text-sm font-medium text-[#F2B8B5] transition-colors hover:border-[#B85054] hover:bg-[#381E20] disabled:opacity-50 cursor-pointer"
                        >
                          {d.deleteCategory}
                        </button>
                      </div>
                    </div>

                    {category.products.length === 0 ? (
                      <div className="rounded-none border border-dashed border-champagne/20 bg-charcoal/50 py-10 text-center">
                        <p className="text-sm text-stone">{d.noProducts}</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {category.products.map((product) => {
                          const primaryImage =
                            product.images?.[0]?.url ?? product.image;
                          const imgCount = product.images?.length ?? 0;

                          return (
                            <article
                              key={product.id}
                              className="group flex flex-col justify-between overflow-hidden rounded-none border border-champagne/15 bg-charcoal transition-colors hover:border-champagne/40"
                            >
                              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                                <AdminThumb
                                  src={primaryImage}
                                  alt={product.name}
                                />
                                {imgCount > 1 && (
                                  <span className="absolute top-2.5 start-2.5 rounded-none border border-champagne/25 bg-charcoal/85 px-2 py-0.5 text-[11px] text-champagne">
                                    <span dir="ltr" className="tabular-nums">
                                      {imgCount}
                                    </span>{" "}
                                    صور
                                  </span>
                                )}
                              </div>

                              <div className="space-y-2.5 p-4">
                                <h3 className="text-base font-semibold text-alabaster">
                                  {product.name}
                                </h3>

                                <div className="space-y-1 text-xs text-stone">
                                  {product.material && (
                                    <p>
                                      <span className="text-stone-muted">
                                        {d.material}
                                      </span>{" "}
                                      <span className="text-alabaster-soft">
                                        {product.material}
                                      </span>
                                    </p>
                                  )}
                                  {product.dimensions && (
                                    <p>
                                      <span className="text-stone-muted">
                                        {d.dimensions}
                                      </span>{" "}
                                      <span
                                        dir="ltr"
                                        className="tabular-nums text-alabaster-soft"
                                      >
                                        {product.dimensions}
                                      </span>
                                    </p>
                                  )}
                                  {product.color && (
                                    <p>
                                      <span className="text-stone-muted">
                                        {d.color}
                                      </span>{" "}
                                      <span className="text-alabaster-soft">
                                        {product.color}
                                      </span>
                                    </p>
                                  )}
                                </div>

                                {product.description && (
                                  <p className="mt-2 text-xs text-stone-muted line-clamp-2 leading-relaxed">
                                    {product.description}
                                  </p>
                                )}
                              </div>

                              <div className="mt-auto flex gap-2 border-t border-champagne/10 p-3.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    openProductModal(undefined, product)
                                  }
                                  className="flex-1 rounded-none border border-champagne/20 bg-surface py-2 text-xs font-semibold text-alabaster transition-colors hover:border-champagne hover:text-champagne cursor-pointer"
                                >
                                  {d.edit}
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteProduct(product.id)
                                  }
                                  disabled={isPending}
                                  className="flex-1 rounded-none border border-[#8A3A3D]/45 bg-[#291718] py-2 text-xs font-semibold text-[#F2B8B5] transition-colors hover:bg-[#381E20] disabled:opacity-50 cursor-pointer"
                                >
                                  {d.delete}
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    )}
                  </section>
                ))}
              </div>
            )}
          </>
        )}

        {/* ================================================================
         * TAB 2 — صور مع العملاء (Client Photos Upload + Gallery)
         * ================================================================ */}
        {activeSection === "photos" && (
          <div className="space-y-10">
            {/* Upload New Client Photo Panel */}
            <section className="rounded-none border border-champagne/15 bg-panel p-6 sm:p-8">
              <div className="mb-6 border-b border-champagne/15 pb-4">
                <p className="text-xs font-medium text-champagne mb-1">
                  توثيق لحظات التسليم وزيارات المعرض
                </p>
                <h2 className="font-display-ar text-2xl sm:text-3xl font-semibold text-alabaster">
                  إضافة صورة جديدة مع العملاء
                </h2>
              </div>

              <form
                onSubmit={handleClientPhotoSubmit}
                className="grid grid-cols-1 gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <label className="mb-2 block text-xs sm:text-sm font-medium text-stone">
                    الصورة المرفوعة (مطلوب)
                  </label>
                  <ImageUploader
                    value={clientPhotoFiles}
                    onChange={setClientPhotoFiles}
                    max={1}
                  />
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                        اسم العميل (اختياري)
                      </label>
                      <input
                        name="clientName"
                        placeholder="مثال: أ. محمد عبد الرحمن"
                        className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                        المدينة / الموقع (اختياري)
                      </label>
                      <input
                        name="location"
                        placeholder="مثال: القاهرة الجديدة / دمياط"
                        className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                      تعليق أو نبذة عن التسليم (اختياري)
                    </label>
                    <textarea
                      name="caption"
                      rows={3}
                      placeholder="مثال: تسليم غرفة نوم ماستر وصالون زان طبيعي"
                      className="w-full resize-none rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isPending || clientPhotoFiles.length === 0}
                      className="rounded-none bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright disabled:opacity-50 cursor-pointer"
                    >
                      {isPending ? d.saving : "+ نشر الصورة في المعرض"}
                    </button>
                  </div>
                </div>
              </form>
            </section>

            {/* Client Photos Gallery Grid */}
            <section className="rounded-none border border-champagne/15 bg-panel p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-champagne/15 pb-4">
                <h2 className="font-display-ar text-2xl font-semibold text-alabaster">
                  أرشيف صور العملاء المنشورة
                </h2>
                <span className="text-xs text-champagne">
                  <span dir="ltr" className="tabular-nums">
                    {clientPhotos.length}
                  </span>{" "}
                  صورة
                </span>
              </div>

              {clientPhotos.length === 0 ? (
                <div className="rounded-none border border-dashed border-champagne/20 bg-charcoal/50 py-12 text-center">
                  <p className="text-sm text-stone">
                    لا توجد صور مع العملاء منشورة حالياً. ارفع أول صورة من
                    النموذج أعلاه لتظهر مباشرة في الواجهة الرئيسية.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {clientPhotos.map((photo) => (
                    <article
                      key={photo.id}
                      className="group flex flex-col justify-between overflow-hidden rounded-none border border-champagne/15 bg-charcoal transition-colors hover:border-champagne/40"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                        <AdminThumb
                          src={photo.imageUrl}
                          alt={
                            photo.caption ||
                            photo.clientName ||
                            "صورة مع عميل"
                          }
                        />
                      </div>

                      <div className="space-y-1.5 p-4">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-sm font-semibold text-alabaster truncate">
                            {photo.clientName || "عميل معرض إسلام الخولي"}
                          </h3>
                          {photo.location && (
                            <span className="shrink-0 text-xs text-champagne">
                              {photo.location}
                            </span>
                          )}
                        </div>
                        {photo.caption && (
                          <p className="text-xs text-stone-muted line-clamp-2 leading-relaxed">
                            {photo.caption}
                          </p>
                        )}
                      </div>

                      <div className="mt-auto border-t border-champagne/10 p-3.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteClientPhoto(photo.id)}
                          disabled={isPending}
                          className="w-full rounded-none border border-[#8A3A3D]/45 bg-[#291718] py-2 text-xs font-semibold text-[#F2B8B5] transition-colors hover:bg-[#381E20] disabled:opacity-50 cursor-pointer"
                        >
                          حذف الصورة
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {/* ================================================================
         * TAB 3 — آراء العملاء (Client Reviews Add/Edit + Cards)
         * ================================================================ */}
        {activeSection === "reviews" && (
          <div className="space-y-10">
            {/* Add / Edit Client Review Form */}
            <section
              id="review-form-panel"
              className="scroll-mt-24 rounded-none border border-champagne/15 bg-panel p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-champagne/15 pb-4">
                <div>
                  <p className="text-xs font-medium text-champagne mb-1">
                    شهادات الثقة وجودة التنفيذ
                  </p>
                  <h2 className="font-display-ar text-2xl sm:text-3xl font-semibold text-alabaster">
                    {editingReview
                      ? `تعديل رأي العميل: ${editingReview.clientName}`
                      : "إضافة رأي عميل جديد"}
                  </h2>
                </div>

                {editingReview && (
                  <button
                    type="button"
                    onClick={cancelEditReview}
                    className="rounded-none border border-champagne/25 bg-surface px-4 py-2 text-xs font-medium text-stone hover:text-alabaster transition-colors cursor-pointer"
                  >
                    إلغاء التعديل
                  </button>
                )}
              </div>

              <form
                key={editingReview?.id ?? "new-review"}
                onSubmit={handleClientReviewSubmit}
                className="space-y-5"
              >
                <input type="hidden" name="rating" value={reviewRating} />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                      اسم العميل (مطلوب)
                    </label>
                    <input
                      name="clientName"
                      defaultValue={editingReview?.clientName || ""}
                      required
                      placeholder="مثال: م. أحمد الشناوي"
                      className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                      المدينة / المحافظة (اختياري)
                    </label>
                    <input
                      name="city"
                      defaultValue={editingReview?.city || ""}
                      placeholder="مثال: المنصورة / الإسكندرية"
                      className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                      القطعة أو الغرفة المنفذة (اختياري)
                    </label>
                    <input
                      name="product"
                      defaultValue={editingReview?.product || ""}
                      placeholder="مثال: غرفة نوم ماستر وسفرة"
                      className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs sm:text-sm font-medium text-stone">
                    التقييم (من 1 إلى 5 نجوم)
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const active = star <= reviewRating;
                      return (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          aria-label={`${star} نجوم`}
                          className={`flex h-10 w-10 items-center justify-center rounded-none border text-lg transition-colors cursor-pointer ${
                            active
                              ? "border-champagne bg-champagne/15 text-champagne"
                              : "border-champagne/15 bg-charcoal text-stone-dim hover:text-stone"
                          }`}
                        >
                          ★
                        </button>
                      );
                    })}
                    <span
                      dir="ltr"
                      className="ms-2 text-xs text-stone-muted tabular-nums"
                    >
                      {reviewRating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                    نص رأي العميل (مطلوب)
                  </label>
                  <textarea
                    name="comment"
                    defaultValue={editingReview?.comment || ""}
                    required
                    rows={3}
                    placeholder="اكتب شهادة العميل حول جودة الخشب والتشطيب والالتزام بالمواعيد..."
                    className="w-full resize-none rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={isPending}
                    className="rounded-none bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright disabled:opacity-50 cursor-pointer"
                  >
                    {isPending
                      ? d.saving
                      : editingReview
                      ? "حفظ التعديلات"
                      : "+ إضافة رأي العميل"}
                  </button>

                  {editingReview && (
                    <button
                      type="button"
                      onClick={cancelEditReview}
                      className="rounded-none border border-champagne/20 bg-surface px-6 py-3 text-sm font-medium text-stone hover:text-alabaster transition-colors cursor-pointer"
                    >
                      {d.cancel}
                    </button>
                  )}
                </div>
              </form>
            </section>

            {/* Existing Client Reviews Cards */}
            <section className="rounded-none border border-champagne/15 bg-panel p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3 border-b border-champagne/15 pb-4">
                <h2 className="font-display-ar text-2xl font-semibold text-alabaster">
                  آراء العملاء المسجلة
                </h2>
                <span className="text-xs text-champagne">
                  <span dir="ltr" className="tabular-nums">
                    {clientReviews.length}
                  </span>{" "}
                  رأي مسجل
                </span>
              </div>

              {clientReviews.length === 0 ? (
                <div className="rounded-none border border-dashed border-champagne/20 bg-charcoal/50 py-12 text-center">
                  <p className="text-sm text-stone">
                    لا توجد آراء مسجلة في قاعدة البيانات بعد (يعرض الموقع حالياً
                    نماذج افتراضية أنيقة لحين إضافة أول رأي من النموذج أعلاه).
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {clientReviews.map((review) => {
                    const stars = Math.min(5, Math.max(1, review.rating || 5));
                    return (
                      <article
                        key={review.id}
                        className={`flex flex-col justify-between rounded-none border bg-charcoal p-5 transition-colors ${
                          editingReview?.id === review.id
                            ? "border-champagne ring-1 ring-champagne"
                            : "border-champagne/15 hover:border-champagne/40"
                        }`}
                      >
                        <div>
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <div
                              dir="ltr"
                              aria-label={`${stars} من 5 نجوم`}
                              className="flex items-center gap-0.5 text-sm text-champagne"
                            >
                              {Array.from({ length: 5 }).map((_, idx) => (
                                <span
                                  key={idx}
                                  className={
                                    idx < stars
                                      ? "text-champagne"
                                      : "text-stone-dim/40"
                                  }
                                >
                                  ★
                                </span>
                              ))}
                            </div>

                            {review.product && (
                              <span className="rounded-none border border-champagne/20 bg-panel px-2.5 py-0.5 text-[11px] text-champagne truncate max-w-[160px]">
                                {review.product}
                              </span>
                            )}
                          </div>

                          <p className="text-sm text-alabaster-soft leading-relaxed">
                            &ldquo;{review.comment}&rdquo;
                          </p>

                          <div className="mt-4 border-t border-champagne/10 pt-3 flex items-baseline justify-between gap-2">
                            <h3 className="text-sm font-semibold text-alabaster">
                              {review.clientName}
                            </h3>
                            {review.city && (
                              <span className="text-xs text-stone-muted">
                                {review.city}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex gap-2 border-t border-champagne/10 pt-3.5">
                          <button
                            type="button"
                            onClick={() => startEditReview(review)}
                            className="flex-1 rounded-none border border-champagne/20 bg-surface py-2 text-xs font-semibold text-alabaster transition-colors hover:border-champagne hover:text-champagne cursor-pointer"
                          >
                            {d.edit}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteClientReview(review.id)}
                            disabled={isPending}
                            className="flex-1 rounded-none border border-[#8A3A3D]/45 bg-[#291718] py-2 text-xs font-semibold text-[#F2B8B5] transition-colors hover:bg-[#381E20] disabled:opacity-50 cursor-pointer"
                          >
                            {d.delete}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </main>

      {/* Category Modal */}
      {catModal.isOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setCatModal({ isOpen: false });
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-md"
        >
          <div className="w-full max-w-md rounded-none border border-champagne/25 bg-popover p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-champagne/15 pb-4">
              <h3 className="font-display-ar text-xl sm:text-2xl font-semibold text-alabaster">
                {catModal.data ? d.editCategoryTitle : d.newCategoryTitle}
              </h3>
              <button
                type="button"
                onClick={() => setCatModal({ isOpen: false })}
                aria-label={d.cancel}
                className="flex h-9 w-9 items-center justify-center rounded-none border border-champagne/20 bg-charcoal text-stone hover:border-champagne hover:text-alabaster transition-colors cursor-pointer [&_svg]:size-4"
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleCategorySubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                  {d.categoryName}
                </label>
                <input
                  name="name"
                  defaultValue={catModal.data?.name}
                  required
                  className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                  {d.categoryKind}
                </label>
                <input
                  name="kind"
                  list="category-kind-options"
                  defaultValue={catModal.data?.kind || ""}
                  placeholder="sofa | bed | dining | kids"
                  className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                />
                <datalist id="category-kind-options">
                  <option value="sofa" />
                  <option value="bed" />
                  <option value="dining" />
                  <option value="kids" />
                </datalist>
              </div>

              <div className="mt-6 flex gap-3 border-t border-champagne/15 pt-5">
                <button
                  type="submit"
                  disabled={isPending}
                  className="flex-1 rounded-none bg-champagne py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? d.saving : d.save}
                </button>
                <button
                  type="button"
                  onClick={() => setCatModal({ isOpen: false })}
                  className="flex-1 rounded-none border border-champagne/20 bg-surface py-2.5 text-sm font-medium text-stone transition-colors hover:text-alabaster cursor-pointer"
                >
                  {d.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {prodModal.isOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setProdModal({ isOpen: false });
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/90 p-4 backdrop-blur-md"
        >
          <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-none border border-champagne/25 bg-popover p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-champagne/15 pb-4">
              <h3 className="font-display-ar text-xl sm:text-2xl font-semibold text-alabaster">
                {prodModal.data ? d.editProductTitle : d.newProductTitle}
              </h3>
              <button
                type="button"
                onClick={() => setProdModal({ isOpen: false })}
                aria-label={d.cancel}
                className="flex h-9 w-9 items-center justify-center rounded-none border border-champagne/20 bg-charcoal text-stone hover:border-champagne hover:text-alabaster transition-colors cursor-pointer [&_svg]:size-4"
              >
                <CloseIcon />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="space-y-4">
              <div>
                <label className="mb-2 block text-xs sm:text-sm font-medium text-stone">
                  {d.productImage}
                </label>
                <ImageUploader
                  value={productImages}
                  onChange={setProductImages}
                  max={8}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                  {d.productName}
                </label>
                <input
                  name="name"
                  defaultValue={prodModal.data?.name}
                  required
                  className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                    {d.productMaterial}
                  </label>
                  <input
                    name="material"
                    defaultValue={prodModal.data?.material || ""}
                    className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                    {d.productColor}
                  </label>
                  <input
                    name="color"
                    defaultValue={prodModal.data?.color || ""}
                    className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                  {d.productDimensions}
                </label>
                <input
                  name="dimensions"
                  defaultValue={prodModal.data?.dimensions || ""}
                  className="w-full rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs sm:text-sm font-medium text-stone">
                  {d.productDescription}
                </label>
                <textarea
                  name="description"
                  defaultValue={prodModal.data?.description || ""}
                  rows={3}
                  className="w-full resize-none rounded-none border border-champagne/20 bg-charcoal px-3.5 py-2.5 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
                />
              </div>

              <div className="mt-6 flex gap-3 border-t border-champagne/15 pt-5">
                <button
                  type="submit"
                  disabled={isPending}
                  className="flex-1 rounded-none bg-champagne py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-champagne-bright disabled:opacity-50 cursor-pointer"
                >
                  {isPending ? d.saving : d.save}
                </button>
                <button
                  type="button"
                  onClick={() => setProdModal({ isOpen: false })}
                  className="flex-1 rounded-none border border-champagne/20 bg-surface py-2.5 text-sm font-medium text-stone transition-colors hover:text-alabaster cursor-pointer"
                >
                  {d.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

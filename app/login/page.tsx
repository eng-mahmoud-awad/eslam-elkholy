"use client";

import { useActionState } from "react";
import Link from "next/link";
import { loginAction } from "./actions";
import BrandLogo from "@/components/BrandLogo";
import { siteConfig } from "@/site.config";

const t = siteConfig.texts.login;

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  return (
    <div
      dir={siteConfig.brand.dir}
      className="relative flex min-h-screen flex-col items-center justify-center bg-background p-5 text-alabaster overflow-hidden"
    >
      {/* Subtle ambient champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/3 h-[380px] w-[380px] bg-champagne/10 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 end-1/4 h-[320px] w-[320px] bg-champagne/8 blur-[120px]"
      />

      <div className="relative z-10 w-full max-w-md rounded-none border border-champagne/20 bg-panel p-8 sm:p-10">
        <div className="mb-8 flex flex-col items-center text-center">
          <BrandLogo variant="lockup" theme="dark" className="mb-6" />
          <div className="mb-5 h-px w-12 bg-champagne/35" />
          <h1 className="font-display-ar text-2xl sm:text-3xl font-semibold leading-[1.3] text-alabaster">
            {t.title}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-stone">{t.subtitle}</p>
        </div>

        <form action={formAction} className="space-y-5">
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-xs sm:text-sm font-medium text-stone"
            >
              {t.username}
            </label>
            <input
              type="text"
              id="username"
              name="username"
              required
              autoComplete="username"
              className="w-full rounded-none border border-champagne/20 bg-charcoal px-4 py-3 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
              placeholder={t.usernamePlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs sm:text-sm font-medium text-stone"
            >
              {t.password}
            </label>
            <input
              type="password"
              id="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full rounded-none border border-champagne/20 bg-charcoal px-4 py-3 text-sm text-alabaster placeholder:text-stone-dim focus:border-champagne focus:outline-none transition-colors"
              placeholder={t.passwordPlaceholder}
            />
          </div>

          {state?.error && (
            <p className="rounded-none border border-[#8A3A3D]/50 bg-[#291718] px-4 py-3 text-center text-xs sm:text-sm text-[#F2B8B5]">
              {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full rounded-none bg-champagne py-3.5 text-sm font-semibold text-charcoal transition-colors duration-200 hover:bg-champagne-bright disabled:opacity-55 cursor-pointer"
          >
            {isPending ? t.submitting : t.submit}
          </button>
        </form>

        <div className="mt-7 border-t border-champagne/15 pt-5 text-center">
          <Link
            href="/"
            className="text-xs text-stone-muted hover:text-champagne transition-colors"
          >
            العودة إلى صالة العرض الرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

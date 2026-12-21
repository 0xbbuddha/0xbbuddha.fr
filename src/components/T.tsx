"use client";

import { useLanguage } from "@/components/LanguageProvider";

// Picks the French or English version of a piece of content. Works inside server pages too.
export function T({ fr, en }: { fr: React.ReactNode; en: React.ReactNode }) {
  const { lang } = useLanguage();
  return <>{lang === "fr" ? fr : en}</>;
}

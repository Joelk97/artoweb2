// app/[lang]/page.tsx
import Home from "./client-page";
import { notFound } from "next/navigation";

const LOCALES = ["it", "en"] as const;
type Locale = (typeof LOCALES)[number];

export const dynamicParams = false;

export function generateStaticParams() {
    return LOCALES.map((l) => ({ lang: l }));
}

export default async function Page({
                                       params,
                                   }: {
    params: Promise<{ lang: string }>;
}) {
    // In Next 15, params è una Promise: va atteso
    const { lang } = await params;
    if (!LOCALES.includes(lang as Locale)) {
        notFound();
    }
    return <Home lang={lang as Locale} />;
}

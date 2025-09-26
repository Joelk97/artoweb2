import Contatto from "./client-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contatto",
  description: "Contatto page description",
  keywords: ["Contatto", "Contact", "Artonext"],
};

const allowedLangs = ["en", "it", "fr", "de"] as const;
type Lang = typeof allowedLangs[number];

function isLang(x: string): x is Lang {
  return (allowedLangs as readonly string[]).includes(x);
}

export default async function Page({
                                     params,
                                   }: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const safeLang: Lang = isLang(lang) ? lang : "en";
  return <Contatto lang={safeLang} />;
}

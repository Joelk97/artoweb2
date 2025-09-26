// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { IBM_Plex_Sans } from "next/font/google";
import { cookies } from "next/headers";

const ibmPlexSans = IBM_Plex_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    style: ["normal", "italic"],
    display: "swap",
});

export const metadata: Metadata = {
    title: "Artonext",
    description: "Artonext",
    keywords: ["Artonext", "Artonext Sagl", "Artonext Sàrl", "Artonext S.A.R.L."],
};

export default async function RootLayout({
                                             children,
                                         }: Readonly<{ children: React.ReactNode }>) {
    // In Next 15 le API dinamiche sono asincrone: serve await
    const cookieStore = await cookies();
    const cookieLocale = cookieStore.get("NEXT_LOCALE")?.value;
    const lang = cookieLocale === "en" ? "en" : "it";

    return (
        <html lang={lang} className={ibmPlexSans.className}>
        <body className="antialiased">{children}</body>
        </html>
    );
}

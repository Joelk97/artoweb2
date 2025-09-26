"use client";
import { useRef, useEffect, useState } from "react";
import DottedPathPage from "@/components/SqaresSection";
import Footer from "@/components/Footer";
import bgLines from "../../public/full_bg_lines.svg";
import bgLinesSm from "../../public/full_bg_lines_sm.svg";
import artonex from "../../public/artonex.svg";
import Image from "next/image";
import ImageCarousel from "@/components/ImageCarousel";

const allowedLangs = ["en", "it", "fr", "de"] as const;
type Lang = typeof allowedLangs[number];

function isLang(x: string): x is Lang {
    return (allowedLangs as readonly string[]).includes(x);
}

export default function Home({ lang }: { lang: string }) {
    const headerRef = useRef<HTMLDivElement | null>(null);
    const [headerHeight, setHeaderHeight] = useState(0);

    useEffect(() => {
        const update = () => {
            if (headerRef.current) setHeaderHeight(headerRef.current.offsetHeight);
        };
        update();
        window.addEventListener("resize", update);
        return () => window.removeEventListener("resize", update);
    }, []);

    const safeLang: Lang = isLang(lang) ? lang : "en";

    return (
        <div className="bg-white relative overflow-hidden">
            <div
                className="w-full bg-[#002B22] flex flex-col justify-end h-[220px] p-6 md:p-10 z-10"
                ref={headerRef}
            >
                <Image
                    src={artonex}
                    alt="Artonex"
                    className="z-50 md:scale-100 scale-75"
                    width={500}
                    height={200}
                    priority
                />
            </div>

            {/* Background images (responsive). Use Image with fill instead of deprecated layout/objectFit */}
            <Image
                src={bgLinesSm}
                alt="Background Lines"
                fill
                className="z-0 scale-110 -top-[100px] md:hidden"
                priority
                aria-hidden
            />
            <Image
                src={bgLines}
                alt="Background Lines"
                fill
                className="z-0 scale-110 -top-[100px] hidden md:block"
                aria-hidden
            />

            <div className="relative z-10">
                <DottedPathPage headerHeight={headerHeight} lang={safeLang} />
                <ImageCarousel />
                <Footer lang={safeLang} />
                {/* Barra finale per il copyright */}
                <div className="w-full bg-black py-2 text-center text-[#FE8E44] text-sm">
                    © {new Date().getFullYear()} Artonext. All rights reserved.
                </div>
            </div>
        </div>
    );
}

// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Con App Router la localizzazione si gestisce via segmenti (app/[lang]).
    // NON usare i18n qui, per evitare conflitti col middleware.
};

export default nextConfig;

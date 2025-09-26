"use client";
import { useRouter } from "next/navigation";
import footerLogo from "../public/footer-logo.svg";
import inLogo from "../public/IN-logo.svg";
import Image from "next/image";
import { contattoTranslations } from "./contatto";

const allowedLangs = ["en", "it", "fr", "de"] as const;
type Lang = typeof allowedLangs[number];

export default function Footer({
                                 lang,
                                 className,
                               }: {
  lang: Lang; // restringiamo il tipo per poter indicizzare contattoTranslations
  className?: string;
}) {
  const router = useRouter();

  const changeLanguage = (newLang: Lang) => {
    const currentPath = window.location.pathname.split("/").slice(2).join("/");
    router.push(`/${newLang}/${currentPath}`);
  };

  return (
      <div
          className={`flex flex-col items-center bg-[#DEE3DB] text-[#002B22] py-10 px-4 sm:px-10 md:px-20 ${className ?? ""}`}
      >
        <div className="flex flex-col md:flex-row items-start justify-between w-full max-w-[1200px]">
          <div className="flex flex-col items-start gap-2 py-6">
            <h1 className="text-xl md:text-2xl">
              {contattoTranslations[lang]?.contact}
            </h1>
            <p className="flex flex-col items-start">
              <span>Artonext Sagl</span>
              <span>Via Pozzaracchia 16</span>
              <span>6647 Minusio</span>
            </p>
            <div className="flex flex-row items-center gap-2">
              <button
                  className="cursor-pointer px-4 md:px-8 py-0.5 text-[#DEE3DB] bg-[#002B22] rounded-full"
                  onClick={() => {
                    router.push(`/${lang}/contatto`);
                  }}
              >
                {contattoTranslations[lang]?.contattaci || "Contattaci"}
              </button>
            </div>
          </div>
          <div className="flex flex-col items-start gap-2 py-6">
            <h1 className="text-xl md:text-2xl">{contattoTranslations[lang]?.connect}</h1>{" "}
            <a
                href="https://www.linkedin.com/company/artonext/"
                target="_blank"
                rel="noopener noreferrer"
            >
              <Image src={inLogo} alt="LinkedIn logo" />
            </a>
          </div>
          <div className="flex flex-col items-start gap-2 py-6">
            <Image src={footerLogo} alt="footer logo" />
          </div>
        </div>
        <div className="flex flex-row items-center gap-2 text-xs md:text-sm mb-10">
          {allowedLangs.map((language) => (
              <span
                  key={language}
                  onClick={() => changeLanguage(language)}
                  className={`cursor-pointer font-medium w-[28px] md:w-[32px] h-[28px] md:h-[32px] flex items-center justify-center p-1 rounded-full ${
                      lang === language
                          ? "bg-[#002B22] text-[#DEE3DB]"
                          : "text-[#002B22] hover:bg-[#002B22] hover:text-[#DEE3DB]"
                  }`}
              >
            {language.toUpperCase()}
          </span>
          ))}
        </div>
      </div>
  );
}

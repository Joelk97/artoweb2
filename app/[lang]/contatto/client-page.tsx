"use client";

import { contattoTranslations } from "@/components/contatto";
import Image from "next/image";
import artonex from "../../../public/artonex.svg";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

type Lang = keyof typeof contattoTranslations;

type FormDataShape = {
  interest: string;
  name: string;
  email: string;
  message: string;
};

export default function Contatto({ lang }: { lang: Lang }) {
  const router = useRouter();

  const [formData, setFormData] = useState<FormDataShape>({
    interest: "",
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);

  // reCAPTCHA
  const recaptchaRef = useRef<ReCAPTCHA | null>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;

  // Terms / Privacy
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);

  const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.interest || !formData.name || !formData.email || !formData.message) {
      setMessage(contattoTranslations[lang]?.["compila tutti i campi"]);
      return;
    }

    if (!acceptedTerms) {
      setMessage(
          contattoTranslations[lang]?.["acceptTermsError"] ??
          "Devi accettare Termini e Privacy Policy."
      );
      return;
    }

    if (!captchaToken) {
      setMessage("Verifica reCAPTCHA necessaria.");
      return;
    }

    setSending(true);
    setMessage(null);

    try {
      const response = await fetch("/api/contatto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken: captchaToken, acceptedTerms }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        // eslint-disable-next-line no-console
        console.error("Invio fallito:", data);
        throw new Error(data?.error || "Network response was not ok");
      }

      setMessage(contattoTranslations[lang]?.["submit successful"]);

      // reset form & captcha & terms
      setFormData({ interest: "", name: "", email: "", message: "" });
      setAcceptedTerms(false);
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    } catch (err: unknown) {
      // eslint-disable-next-line no-console
      console.error("There was a problem with the fetch operation:", err);
      setMessage(contattoTranslations[lang]?.["submit failed"]);
      recaptchaRef.current?.reset();
      setCaptchaToken(null);
    } finally {
      setSending(false);
    }
  };

  return (
      <div className="bg-[#DEE3DB] min-h-screen flex flex-col justify-between w-full items-center">
        <div className="bg-[#002B22] w-full py-10 px-4 sm:px-10 md:px-20 flex flex-row items-center justify-between">
          <Image
              onClick={() => router.push("/" + lang)}
              src={artonex}
              alt="Artonex"
              className="cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-[1200px] w-full py-20 text-[#002B22] px-4 sm:px-10 md:px-20 space-y-10">
          <div className="flex flex-col gap-4 items-start">
            <h1 className="text-2xl font-bold whitespace-nowrap">
              {contattoTranslations[lang]?.["contattaci"]}
            </h1>
            <p className="text-[#68746e] text-2xl max-w-[450px]">
              {contattoTranslations[lang]?.["description"]}
            </p>
            <div className="flex flex-col items-start gap-2">
            <span className="flex flex-row items-center gap-2">
              <div className="w-2 h-2 bg-[#FEAC76]"></div>
              {contattoTranslations[lang]?.["ufficio"]}
            </span>
              <p className="flex flex-col items-start">
                <span>Artonext Sagl</span>
                <span>Contrada S. Giorgio 7</span>
                <span>6616 Losone</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center">
                  {contattoTranslations[lang]?.["interest"] ?? "Interest"}:
                </label>
                <select
                    required
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="border p-2 rounded-md"
                >
                  <option value="">
                    {contattoTranslations[lang]?.["selectOption"] ?? "Select an option"}
                  </option>
                  <option value="option1">
                    {contattoTranslations[lang]?.["option1"] ?? "Option 1"}
                  </option>
                  <option value="option2">
                    {contattoTranslations[lang]?.["option2"] ?? "Option 2"}
                  </option>
                  <option value="option3">
                    {contattoTranslations[lang]?.["option3"] ?? "Option 3"}
                  </option>
                  <option value="option4">
                    {contattoTranslations[lang]?.["option4"] ?? "Option 4"}
                  </option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center">
                  {contattoTranslations[lang]?.["name"] ?? "Name"}:
                </label>
                <input
                    required
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="border p-2 rounded-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center">
                  {contattoTranslations[lang]?.["email"] ?? "Email"}:
                </label>
                <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="border p-2 rounded-md"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center">
                  {contattoTranslations[lang]?.["message"] ?? "Message"}:
                </label>
                <textarea
                    required
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="border p-2 rounded-md"
                />
              </div>

              {/* reCAPTCHA visibile */}
              <div className="my-2">
                <ReCAPTCHA
                    ref={recaptchaRef}
                    sitekey={SITE_KEY}
                    onChange={(token: string | null) => setCaptchaToken(token)}
                    onExpired={() => setCaptchaToken(null)}
                    onErrored={() => setCaptchaToken(null)}
                />
                <p className="text-xs opacity-70 mt-1">
                  Protetto da reCAPTCHA.{" "}
                  <a className="underline" href="https://policies.google.com/privacy">Privacy</a>{" "}
                  ·{" "}
                  <a className="underline" href="https://policies.google.com/terms">Termini</a>
                </p>
              </div>

              {/* Checkbox Termini & Privacy */}
              <div className="flex items-start gap-2">
                <input
                    type="checkbox"
                    id="terms"
                    required
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                    className="mt-1"
                />
                <label htmlFor="terms" className="text-sm">
                  {contattoTranslations[lang]?.["acceptTerms"]}
                  <a
                      href={`/${lang}/terms`}
                      className="underline"
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                    {contattoTranslations[lang]?.["terms"] ?? "Termini di servizio"}
                  </a>{" "}
                  &{" "}
                  <a
                      href={`/${lang}/privacy`}
                      className="underline"
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                    {contattoTranslations[lang]?.["privacy"] ?? "Privacy Policy"}
                  </a>
                </label>
              </div>

              {/* Pulsante INVIA allineato a destra, senza Annulla */}
              <div className="mt-4 w-full flex justify-end">
                <button
                    type="submit"
                    disabled={sending}
                    className="cursor-pointer px-4 md:px-8 py-0.5 bg-[#DEE3DB] text-[#002B22] border-2 border-[#002B22] rounded-full"
                >
                  {sending
                      ? contattoTranslations[lang]?.["sending"]
                      : contattoTranslations[lang]?.["submit"] ?? "Submit"}
                </button>
              </div>

              {message && <div className="mt-2">{message}</div>}
            </form>
          </div>
        </div>

        <Footer className="w-full" lang={lang} />
      </div>
  );
}

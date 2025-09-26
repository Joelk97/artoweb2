import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs"; // assicura l'ambiente Node (necessario per nodemailer)

// Tipi utili
type RecaptchaResponse = {
  success: boolean;
  hostname?: string;
  "error-codes"?: string[];
  challenge_ts?: string;
};

type ContactBody = {
  name: string;
  email: string;
  message: string;
  interest?: string;
  recaptchaToken: string;
  acceptedTerms: boolean;
};

// Verifica reCAPTCHA (v2 checkbox)
async function verifyRecaptcha(token: string, remoteIp?: string) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) throw new Error("Missing RECAPTCHA_SECRET_KEY");

  const params = new URLSearchParams();
  params.append("secret", secret);
  params.append("response", token);
  if (remoteIp) params.append("remoteip", remoteIp);

  const resp = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params.toString(),
  });

  if (!resp.ok) throw new Error(`reCAPTCHA HTTP ${resp.status}`);
  const data = (await resp.json()) as RecaptchaResponse;
  return data;
}

export async function POST(req: Request) {
  try {
    // IP del client (se passato da Vercel/Reverse proxy)
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0];

    const json = (await req.json()) as Partial<ContactBody>;
    const {
      name,
      email,
      message,
      interest,
      recaptchaToken,
      acceptedTerms,
    } = json;

    // validazioni minime
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    if (acceptedTerms !== true) {
      return NextResponse.json(
          { error: "Devi accettare i Termini e la Privacy Policy" },
          { status: 400 }
      );
    }
    if (!recaptchaToken) {
      return NextResponse.json({ error: "Captcha mancante" }, { status: 400 });
    }

    // verifica reCAPTCHA prima di procedere
    const rec = await verifyRecaptcha(recaptchaToken, ip);
    if (!rec.success) {
      return NextResponse.json(
          { error: "Verifica reCAPTCHA fallita", details: rec["error-codes"] ?? null },
          { status: 400 }
      );
    }
    // opzionale: controlla l'hostname restituito da Google (abilita quando pubblichi)
    // const allowedHosts = new Set(["localhost", "artonext.com", "www.artonext.com"]);
    // if (rec.hostname && !allowedHosts.has(rec.hostname)) {
    //   return NextResponse.json({ error: "Hostname reCAPTCHA non valido" }, { status: 400 });
    // }

    // ENV SMTP
    const {
      SMTP_HOST,
      SMTP_PORT,
      SMTP_SECURE,
      SMTP_USER,
      SMTP_PASS,
      SENDER_EMAIL,
      RECEIVER_EMAIL,
      REPLY_TO_FALLBACK,
    } = process.env as Record<string, string | undefined>;

    if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !SENDER_EMAIL || !RECEIVER_EMAIL) {
      // eslint-disable-next-line no-console
      console.error("SMTP config missing:", {
        SMTP_HOST,
        SMTP_PORT,
        SMTP_USER,
        SENDER_EMAIL,
        RECEIVER_EMAIL,
      });
      return NextResponse.json({ error: "SMTP not configured" }, { status: 500 });
    }

    // Transporter SMTP (Infomaniak: 587 + secure=false, oppure 465 + secure=true)
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: String(SMTP_SECURE).toLowerCase() === "true", // true=465, false=587
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      // logger/debug utili in dev; valuta se rimuoverli in prod
      logger: true,
      debug: true,
    });

    // Email all’amministrazione
    const adminMail = await transporter.sendMail({
      from: SENDER_EMAIL, // di solito deve combaciare con l'account autenticato
      to: RECEIVER_EMAIL,
      subject: `Nuovo contatto dal sito: ${name}`,
      text:
          `Interesse: ${interest || "-"}\n` +
          `Nome: ${name}\n` +
          `Email: ${email}\n\n` +
          `Messaggio:\n${message}`,
      replyTo: email || REPLY_TO_FALLBACK,
    });

    // Email di conferma all’utente
    const userMail = await transporter.sendMail({
      from: SENDER_EMAIL,
      to: email,
      subject: "Abbiamo ricevuto il tuo messaggio",
      text: `Ciao ${name},\n\nGrazie per averci scritto. Ti risponderemo al più presto.\n\n— Artonext`,
      replyTo: RECEIVER_EMAIL,
    });

    return NextResponse.json({
      ok: true,
      adminMessageId: adminMail.messageId,
      userMessageId: userMail.messageId,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    // eslint-disable-next-line no-console
    console.error("Errore invio email:", err);
    return NextResponse.json(
        { error: "Invio fallito", details: message },
        { status: 500 }
    );
  }
}

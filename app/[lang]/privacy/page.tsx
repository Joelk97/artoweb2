import { policiesTranslations } from "@/components/policiesTranslations";

// In questo progetto Next genera tipi che richiedono `params` come Promise
export default async function PrivacyPage({
                                              params,
                                          }: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const key = (lang ?? "en") as keyof typeof policiesTranslations;
    const t = policiesTranslations[key] ?? policiesTranslations.en;

    return (
        <main className="min-h-screen bg-[#DEE3DB] text-[#002B22] px-6 py-12 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{t.privacyTitle}</h1>
            <p className="opacity-70 mb-8">{t.updatedOn}: 19/08/2025</p>

            <section className="space-y-6 leading-relaxed">
                <h2 className="text-xl font-semibold">1. {t.privacy.sec1}</h2>
                <p>{t.privacy.sec1p}</p>

                <h2 className="text-xl font-semibold">2. Tipologia di dati raccolti</h2>
                <p>
                    Attraverso il modulo di contatto raccogliamo: Nome, email, oggetto e
                    contenuto del messaggio, oltre a eventuali altri dati forniti
                    volontariamente.
                </p>

                <h2 className="text-xl font-semibold">3. Finalità del trattamento</h2>
                <p>
                    I dati vengono utilizzati esclusivamente per rispondere alle richieste,
                    fornire informazioni sui servizi e adempiere a obblighi legali.
                </p>

                <h2 className="text-xl font-semibold">4. Base giuridica</h2>
                <p>
                    Il trattamento si basa sul consenso dell’utente, espresso al momento
                    dell’invio del modulo, ai sensi del GDPR e della LPD svizzera.
                </p>

                <h2 className="text-xl font-semibold">5. Conservazione</h2>
                <p>
                    I dati sono conservati per il tempo strettamente necessario e non oltre
                    12 mesi, salvo obblighi legali.
                </p>

                <h2 className="text-xl font-semibold">6. Comunicazione a terzi</h2>
                <p>
                    I dati non saranno venduti o ceduti a terzi. Potranno essere condivisi
                    solo con fornitori tecnici essenziali, vincolati da riservatezza.
                </p>

                <h2 className="text-xl font-semibold">7. Diritti degli interessati</h2>
                <p>
                    L’utente può chiedere accesso, rettifica, cancellazione, limitazione,
                    opposizione o portabilità dei dati scrivendo a info@artonext.com.
                </p>

                <h2 className="text-xl font-semibold">8. Sicurezza</h2>
                <p>
                    Artonext adotta misure tecniche e organizzative adeguate per proteggere
                    i dati personali da accessi non autorizzati o perdite.
                </p>

                <h2 className="text-xl font-semibold">9. Aggiornamenti</h2>
                <p>
                    La presente policy può essere modificata in qualsiasi momento. La
                    versione aggiornata sarà sempre disponibile su questa pagina.
                </p>
            </section>
        </main>
    );
}

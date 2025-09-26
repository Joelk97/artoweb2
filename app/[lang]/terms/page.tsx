import { policiesTranslations } from "@/components/policiesTranslations";

// Questo progetto usa una tipizzazione dove `params` arriva come Promise
// (coerente con altre pagine come /contatto). Rendiamo quindi il component async
// e attendiamo `params` prima di leggere `lang`.
export default async function TermsPage({
                                            params,
                                        }: {
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    const key = (lang ?? "en") as keyof typeof policiesTranslations;
    const t = policiesTranslations[key] ?? policiesTranslations.en;

    return (
        <main className="min-h-screen bg-[#DEE3DB] text-[#002B22] px-6 py-12 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4">{t.termsTitle}</h1>
            <p className="opacity-70 mb-8">{t.updatedOn}: 19/08/2025</p>

            <section className="space-y-6 leading-relaxed">
                <h2 className="text-xl font-semibold">1. {t.terms.sec1}</h2>
                <p>{t.terms.sec1p}</p>

                <h2 className="text-xl font-semibold">2. Servizi offerti</h2>
                <p>
                    Artonext Sagl mette a disposizione informazioni sui propri servizi, nonché
                    un modulo di contatto per richieste commerciali e informative. Ci
                    riserviamo il diritto di modificare o interrompere, temporaneamente o
                    permanentemente, il sito o parte di esso, con o senza preavviso.
                </p>

                <h2 className="text-xl font-semibold">3. Uso corretto del sito</h2>
                <p>
                    L’utente si impegna a non utilizzare il sito per scopi illeciti, a non
                    inviare contenuti offensivi o dannosi e a non compromettere la
                    sicurezza o il funzionamento del sito.
                </p>

                <h2 className="text-xl font-semibold">4. Proprietà intellettuale</h2>
                <p>
                    Tutti i contenuti (testi, immagini, loghi, design, codice) presenti su
                    questo sito sono di proprietà di Artonext Sagl o dei rispettivi
                    titolari e sono protetti dalle leggi vigenti in materia di diritto
                    d’autore e proprietà intellettuale.
                </p>

                <h2 className="text-xl font-semibold">5. Limitazione di responsabilità</h2>
                <p>
                    Pur impegnandoci a mantenere informazioni accurate e aggiornate,
                    Artonext Sagl non garantisce l’assenza di errori o interruzioni. Non
                    siamo responsabili di eventuali danni derivanti dall’uso del sito.
                </p>

                <h2 className="text-xl font-semibold">6. Legge applicabile</h2>
                <p>
                    I presenti Termini sono disciplinati dal diritto svizzero. Eventuali
                    controversie saranno di competenza esclusiva del Foro di Locarno.
                </p>
            </section>
        </main>
    );
}

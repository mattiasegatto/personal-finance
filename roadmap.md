# Roadmap tecnico

## Stato corrente

Il branch operativo è `migration/standalone-stack`. Il database usa Supabase PostgreSQL e la cronologia ufficiale delle modifiche è mantenuta esclusivamente in `supabase/migrations/`.

### Completato

- [x] Autenticazione e spazi personali/condivisi con controlli di membership lato database.
- [x] Conti, categorie e movimenti personali con saldi derivati dai movimenti.
- [x] Trasferimenti atomici tra conti, con due movimenti collegati e validazione differita.
- [x] Spese condivise e regolamenti come entità distinte dai movimenti personali.
- [x] Investimenti, debiti, ricorrenze e scadenze.
- [x] Protezioni di archiviazione e serializzazione delle scritture concorrenti.
- [x] Integrità dei collegamenti tra movimenti personali, spese condivise e rimborsi.
- [x] Protezione delle funzioni di membership e degli inviti.
- [x] Predicato degli spazi personali limitato al proprietario autenticato, con regressione contro l'enumerazione degli spazi altrui.
- [x] Scrittura delle spese condivise consentita solo tramite RPC validate.
- [x] Verifiche RLS, privilegi anonimi, isolamento e integrità per le aree finanziarie.
- [x] Test di concorrenza con sessioni PostgreSQL indipendenti.
- [x] Deadlock tra accettazione inviti, nuovi inviti e modifica delle membership coperti da test di concorrenza.
- [x] Audit dei privilegi codificato in `supabase/tests/privileges.sql`: allowlist delle RPC esposte ad `authenticated` e delle scritture dirette consentite, nessun accesso `anon`/`PUBLIC`, funzioni trigger non invocabili, `search_path` sicuro sulle funzioni `SECURITY DEFINER`, RLS su tutte le tabelle, viste `security_invoker`.
- [x] Stack applicativo autonomo basato su React, TanStack Start, Supabase e Bun.
- [x] Rimozione dei metadati e dei riferimenti operativi della piattaforma precedente.
- [x] Rimozione di Drizzle: Supabase SQL è l'unica fonte autorevole per lo schema.
- [x] Lockfile Bun aggiornato e dipendenze Cloudflare Workers aggiunte.
- [x] Cloudflare Vite plugin integrato e Worker configurato con entrypoint personalizzato `src/server.ts`.
- [x] Bundle Cloudflare validato con `wrangler deploy --dry-run`, senza pubblicare l'applicazione.
- [x] Workflow manuale di deploy Cloudflare predisposto.
- [x] Script di backup cifrato con age e script di ripristino dati predisposti.
- [x] Workflow manuale per backup cifrati su Cloudflare R2 predisposto, con verifica del download byte-per-byte.
- [x] Separazione dei token Cloudflare tra deploy Worker e backup R2.
- [x] Documentata l'architettura a basso costo: Workers Paid, Supabase Free, R2 EU, Cloudflare Access e SMTP transazionale gratuito.
- [x] CLI Supabase fissata a una versione stabile nei workflow CI.
- [x] Pipeline frontend resa read-only e ampliata con controlli di compatibilità Worker e sintassi degli script operativi.

## Validazione tecnica

- [x] Frontend CI verde con Supabase CLI 3.1.0, Bun frozen install, formattazione, sintassi script backup/restore, ESLint, Vitest, build produzione e dry-run Cloudflare Worker.
- [x] Database CI verde con Supabase CLI 3.1.0: ricostruzione completa, isolamento spazi/membership, finanza personale, trasferimenti, spese condivise, scadenze, ricorrenze, investimenti/debiti e test di concorrenza.
- [x] Regressione aggiunta e verificata: un utente autenticato non può interrogare l'esistenza dello spazio personale di un altro utente.
- [x] La verifica è stata eseguita senza collegarsi a un database remoto e senza effettuare deploy.
- [x] Verifica funzionale interfaccia ↔ database su stack locale (17/11/2026): 5 difetti corretti con regressioni, 3 decisioni di prodotto aperte. Dettagli in `docs/verification/2026-11-17-verifica-funzionale.md`.
- [x] Categorie fisse: set predefinito uguale per ogni spazio (gli spazi condivisi ricevono solo le spese), creato automaticamente e non modificabile dai client. Sostituisce la personalizzazione delle categorie prevista in origine.
- [x] Elenco definitivo delle categorie (v1, 18/11/2026): 4 gruppi di entrate e 13 di spese, 63 sottocategorie. Le categorie provvisorie sono state trasformate al loro posto, senza toccare movimenti, ricorrenze, scadenze e spese condivise. La rata di mutuo e finanziamenti si registra interamente come spesa.
- [x] Conto titoli con acquisto e vendita di quote (18-23/11/2026): la liquidità non investita conta nella "Liquidità"; acquisti e vendite non sono entrate né spese.
- [x] Osservazioni minori della verifica funzionale chiuse (29/12/2026): testi, formati numerici, conferme di annullamento. Zero errori TypeScript, con controllo dei tipi nella CI.

## Lavori in corso

- [ ] Provare conto titoli, acquisti e vendite dall'interfaccia sullo stack Supabase locale.
- [ ] Eseguire una revisione indipendente finale di trigger, policy RLS, grant, RPC e vincoli cross-space.
- [ ] Verificare il ripristino end-to-end su un progetto Supabase separato.

## Provisioning e rilascio

- [ ] Creare il progetto Supabase di produzione in una regione UE.
- [ ] Creare il Worker Cloudflare e attivare Cloudflare Access prima di inserire dati reali.
- [ ] Creare il bucket R2 con giurisdizione EU e lifecycle di 35 giorni.
- [ ] Configurare il mittente SMTP e testare registrazione, conferma email e recupero password.
- [ ] Generare la chiave age, conservarne la parte privata offline e configurare i segreti GitHub.
- [ ] Eseguire il primo backup remoto e verificare decifratura e integrità.
- [ ] Eseguire un ripristino completo su un progetto di prova.
- [ ] Attivare la schedulazione quotidiana dei backup dopo il primo test riuscito.
- [ ] Eseguire il deploy di staging e testare accessi, autorizzazioni e flussi finanziari.
- [ ] Completare revisione e approvazione del rilascio.
- [ ] Promuovere le modifiche a `main` solo dopo validazione completa e approvazione esplicita.

## Regole operative

- I dati finanziari restano a inserimento e aggiornamento manuale.
- Non introdurre sincronizzazioni bancarie senza approvazione esplicita.
- Non applicare migrazioni al database remoto durante sviluppo o CI.
- Ogni modifica al database deve essere accompagnata da test di regressione.
- Non eseguire deploy reali o backup su account remoti prima del provisioning e dell'approvazione.
- Non modificare `main` prima della conclusione della revisione e dell'approvazione del rilascio.

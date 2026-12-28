# Herzfaden – Familiencoaching mit Fatima

> Familiencoaching, das verbindet.

Moderne, warme Landingpage für Fatimas Einzel-Familiencoaching. Alle Gespräche
finden per Video oder Telefon statt. Deutsch ist die Standardsprache, Englisch
ist per Flagge umschaltbar. Helle Ansicht ist Standard, Dunkelmodus per
Sonne/Mond. Die Seite ist für GitHub Pages gebaut und liegt unter
<https://baastighgminecraft-ship-it.github.io/familien-coaching-2/>.

## Was drin ist

- **Marke:** „Herzfaden“ mit eigenem Logo (ein Herz aus einem durchgehenden
  Faden), Favicon, Apple-Touch-Icon und OG-Vorschaubild.
- **Sektionen:** Hero, Angebot, Ablauf, Über mich (echtes Porträt von Fatima),
  Einblicke, Zahlen, Stimmen, Preise, FAQ, Kontaktformular, Footer.
- **Kontaktformular mit echter Speicherung:** Name, E-Mail, optional Telefon,
  Anliegen und Nachricht gehen an einen Cloudflare Worker (Freebuff Sites,
  `https://herzfaden-api-7ubb9c.freebuff.site/api/leads`). Der Worker speichert
  jede Anfrage als JSON-Datei im **privaten** GitHub-Repo
  `baastighgminecraft-ship-it/familien-coaching-leads` unter
  `leads/JJJJ/MM/`. Der GitHub-Zugriffsschlüssel liegt nur als Worker-Secret
  `GITHUB_TOKEN` beim Hosting, nie im Code. Spam-Schutz: Honeypot, Zeitprüfung,
  CORS-Whitelist, Rate-Limit.
- **Rechtliches:** Impressum, Datenschutzerklärung, AGB inkl.
  Widerrufsbelehrung und Muster-Widerrufsformular sowie Cookie-Hinweis als
  eigene Seiten (`impressum.html`, `datenschutz.html`, `agb.html`,
  `cookies.html`). Dazu ein ehrlicher Cookie-Hinweis (keine Tracking-Cookies,
  nur essenzielles localStorage) und Hinweise zu Preisen, AGB und
  Datenschutz direkt am Formular und an den Preisen.
- **Datenschutzfreundlich:** keine Google Fonts (Figtree wird selbst
  ausgeliefert), keine Analytik, keine externen Einbettungen.
- **Barrierefreiheit & Robustheit:** Skip-Link, Fokusführung im mobilen Menü,
  reduzierte Bewegung, Fehlertexte am Formular, Fehlergrenze, `noscript`-Hinweis.

## Entwicklung

```sh
bun install
bun run dev         # http://localhost:5173 (Vite + Worker lokal)
bun run typecheck
bun test tests      # Tests für den Lead-Worker
bun run build       # dist/client (Seite + Rechtstexte) + dist/familien_coaching_2/index.js (Worker)
```

## Aufbau

- `src/content.ts` – alle Texte auf Deutsch und Englisch, Preise, Links.
- `src/legalConfig.ts` – **zentrale Pflichtangaben** für Impressum,
  Datenschutz und AGB (Name, Anschrift, E-Mail, Telefon, Umsatzsteuer).
- `src/legal/*` – Rechtstexte (Impressum, Datenschutz, AGB, Cookies).
- `src/sections/*` – die Abschnitte der Startseite; `src/App.tsx` stapelt sie.
- `src/components/*` – Logo, Buttons, Cookie-Hinweis, Theme-Umschalter usw.
- `src/worker/index.ts` – Worker: `/api/leads`, `/api/subscribe` (Alias),
  `/api/health`; speichert Anfragen über die GitHub Contents API.
- `src/theme.tsx`, `src/i18n.tsx` – hell/dunkel und Deutsch/Englisch; Schlüssel
  `herzfaden:theme`, `herzfaden:locale`, `herzfaden:cookie-notice`.
- `src/assets/photos/*` – Bilder; das Porträt in „Über mich“ ist Fatimas echtes
  Foto, alle übrigen Fotos sind illustrative Szenen.
- `scripts/postbuild.mjs` – erzeugt die vier Rechtsseiten aus dem gebauten
  `index.html` und entfernt versteckte Dateien/Source Maps aus `dist/`.
- `deploy.json` – Manifest für Freebuff Sites (Worker + statische Dateien).

## Deployment

**GitHub Pages:** Jeder Push auf `main` startet
`.github/workflows/deploy.yml`: `bun install --frozen-lockfile`, Typecheck,
Tests, Build mit `--base=/<repo-name>/`, Postbuild, Upload und Deploy. Der
Basis-Pfad kommt automatisch aus dem Repository-Namen; die Rechtstexte nutzen
`import.meta.env.BASE_URL`. Hinweis: `scripts/postbuild.mjs` enthält die
kanonischen URLs für `familien-coaching-2` – bei einem weiteren Repo-Namen dort
anpassen.

**Formular-Endpunkt (Freebuff Sites):** Der Worker wird mit `deploy.json` auf
Freebuff Sites veröffentlicht. Nötig ist das Secret `GITHUB_TOKEN`; empfohlen
ist ein fein abgestufter Token (Fine-grained PAT), der **nur** auf
`familien-coaching-leads` beschränkt ist und dort `Contents: Read and write`
darf. Der alte klassische Token mit `repo`-Zugriff sollte in Freebuff Sites →
Secrets durch einen solchen ersetzt werden. Optional: `GITHUB_LEADS_OWNER`,
`GITHUB_LEADS_REPO`, `ALLOWED_ORIGINS`. Die Preview-Umgebung braucht keinen
gültigen Token. Die Adresse des Endpunkts steht in `src/lib/links.ts`
(`LEADS_ENDPOINT`); mit `VITE_LEADS_ENDPOINT` lässt sich beim Build ein anderer
Endpunkt setzen. Der Pages-Workflow setzt `SITE_BASE` für die kanonischen URLs
aus dem Repository-Namen; lokal gilt `familien-coaching-2`.

**Automatisches Löschen alter Anfragen:** Im privaten Repo
`familien-coaching-leads` löscht der Workflow `.github/workflows/cleanup-leads.yml`
jeden Montag Anfragen, die älter als 180 Tage sind (auch manuell startbar).
Damit wird die Zusage aus der Datenschutzerklärung technisch abgesichert.

**Alte Seite:** Das frühere Repo `familien-coaching` heißt jetzt
`familien-coaching-archiv`; GitHub Pages ist dort deaktiviert, die alte URL
`/familien-coaching/` liefert 404.

## Vor dem öffentlichen Teilen unbedingt erledigen

1. **Pflichtangaben in `src/legalConfig.ts` vollständig machen:** Name und
   Anschrift von Fatima sind eingetragen, die E-Mail-Adresse fehlt noch.
   Die Telefonnummer ist optional; bleibt `phone` leer, wird sie auf den
   Rechtsseiten nicht angezeigt. Solange ein Pflichtfeld als Platzhalter in
   eckigen Klammern steht, zeigen die Rechtsseiten einen gelben Warnhinweis.
   Ein Impressum mit Platzhaltern ist nicht rechtskonform (§ 5 DDG).
2. **Umsatzsteuer prüfen:** `smallBusinessUnderSection19` ist auf `true`
   (Kleinunternehmerin nach § 19 UStG) gestellt. Wenn Fatima Umsatzsteuer
   berechnet, auf `false` setzen; Preise und Texte passen sich an. Eine
   vorhandene USt-IdNr. in `vatId` eintragen.
3. **AGB-Punkte bestätigen:** Zahlung per Rechnung/Überweisung innerhalb von
   14 Tagen, kostenfreie Absage bis 24 Stunden vorher und 50 % Ausfallpauschale
   bei kurzfristiger Absage sind übliche Standardregelungen, müssen aber
   Fatimas tatsächlichen Bedingungen entsprechen.
4. **Zahlen und Stimmen prüfen:** 4,9/5, 250+ Familien, 96 %, 12 Jahre sowie
   die sechs Testimonials sind werbliche Aussagen (§ 5 UWG). Sie müssen wahr
   und belegbar sein; für Testimonials sollte eine Einwilligung der Personen
   vorliegen (Namen sind auf Initialen gekürzt).
5. **Rechtstexte sind sorgfältig recherchiert, aber keine anwaltliche
   Beratung.** Bei Bedarf vor dem Livegang juristisch prüfen lassen.
6. **Hosting-Hinweis:** GitHub Pages ist laut GitHub nicht für kommerzielle
   Websites gedacht; für GitHub Free/Pro ist kein öffentlich veröffentlichtes
   Datenverarbeitungsabkommen (Art. 28 DSGVO) ausgewiesen. Für einen
   rechtssicheren Produktivbetrieb kann ein Hosting mit AVV (z. B. über
   Freebuff Sites/Cloudflare mit eigenem Formular-Endpunkt) sinnvoll sein.

## Lead-Speicherung prüfen

Neue Anfragen erscheinen als JSON-Datei unter
`https://github.com/baastighgminecraft-ship-it/familien-coaching-leads/tree/main/leads`
(nur mit dem GitHub-Konto der Inhaberin sichtbar). Der Endpunkt antwortet auf
`GET /api/health` mit `{ "ok": true }`. Zum Testen kann eine Anfrage mit
`Origin: https://baastighgminecraft-ship-it.github.io` an `/api/leads`
geschickt werden; danach die Testdatei wieder löschen.

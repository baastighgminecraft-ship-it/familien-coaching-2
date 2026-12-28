import { legalConfig } from '../legalConfig'
import { legalHref } from '../lib/links'
import { B, Box, H2, H3, P, UL, linkClass } from './ui'

const storageRows = [
  {
    key: 'herzfaden:locale',
    purpose: 'Merkt sich die gewählte Sprache (Deutsch oder Englisch).',
    example: '„de“ oder „en“',
  },
  {
    key: 'herzfaden:theme',
    purpose: 'Merkt sich die gewählte Darstellung (hell oder dunkel).',
    example: '„light“ oder „dark“',
  },
  {
    key: 'herzfaden:cookie-notice',
    purpose: 'Merkt sich, dass dieser Hinweis geschlossen wurde.',
    example: '„1“',
  },
]

export function Cookies() {
  return (
    <>
      <P>
        Diese Website möchte so wenig Daten wie möglich verarbeiten. Deshalb setzt sie <B>keine Tracking-, Werbe- oder
        Analyse-Cookies</B> ein. Es gibt keine Anmeldefunktion, keine Werbenetzwerke, keine Karten, keine Videos von
        Drittanbietern und keine extern geladenen Schriftarten.
      </P>

      <H2>1. Cookies</H2>
      <P>
        Die Website von {legalConfig.brand} setzt keine eigenen Cookies. Auch Cloudflare als technischer Betreiber des
        Formular-Endpunkts setzt für die reine Übermittlung des Formulars keine Cookies zur Wiedererkennung. Technische
        Verbindungsdaten, die beim Aufruf der Website anfallen, werden ausschließlich zur sicheren und stabilen
        Bereitstellung verarbeitet. Mehr dazu steht in der{' '}
        <a href={legalHref('datenschutz')} className={linkClass}>
          Datenschutzerklärung
        </a>
        .
      </P>

      <H2>2. Lokale Speicherung im Browser</H2>
      <P>
        Für Komfort und Funktion speichert die Website drei kleine Einstellungen im sogenannten <B>localStorage</B> Ihres
        Browsers. Diese Daten bleiben auf Ihrem Gerät, werden nicht an einen Server übertragen und enthalten keine
        personenbezogenen Daten.
      </P>
      <div className="mt-5 overflow-x-auto rounded-card-sm bg-surface-2">
        <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-line text-[13px] uppercase tracking-wide text-faint">
              <th scope="col" className="px-5 py-3.5 font-medium">
                Schlüssel
              </th>
              <th scope="col" className="px-5 py-3.5 font-medium">
                Zweck
              </th>
              <th scope="col" className="px-5 py-3.5 font-medium">
                Gespeicherter Wert
              </th>
            </tr>
          </thead>
          <tbody>
            {storageRows.map((row) => (
              <tr key={row.key} className="border-b border-line last:border-0">
                <th scope="row" className="px-5 py-4 align-top font-mono text-[13px] font-medium text-fg">
                  {row.key}
                </th>
                <td className="px-5 py-4 align-top leading-relaxed text-muted">{row.purpose}</td>
                <td className="px-5 py-4 align-top leading-relaxed text-muted">{row.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>
        Diese Speicherung ist für die von Ihnen ausdrücklich gewünschte Funktion (Sprache, Darstellung und Ausblenden
        dieses Hinweises) unbedingt erforderlich und daher ohne Einwilligung zulässig (§ 25 Abs. 2 Nr. 2 TDDDG). Sie
        bleibt so lange bestehen, bis Sie sie löschen oder die Website-Daten in Ihrem Browser entfernen.
      </P>

      <H2>3. Warum Sie keine Auswahl treffen müssen</H2>
      <P>
        Eine Einwilligung ist nur nötig, wenn optionale Cookies oder ähnliche Technologien eingesetzt werden. Das ist
        hier nicht der Fall. Deshalb finden Sie auf dieser Website keinen Zustimmungsdialog mit „Alle akzeptieren“ und
        „Nur notwendige“ – er würde eine Wahlmöglichkeit vortäuschen, die es tatsächlich nicht gibt. Der kleine Hinweis
        am unteren Bildschirmrand informiert Sie transparent und lässt sich mit einem Klick schließen.
      </P>
      <Box>
        <p className="text-[14.5px] text-fg">
          <B>Sollte sich das ändern:</B> Wenn künftig Analyse- oder Marketing-Dienste hinzukommen, werden wir vorher
          Ihre ausdrückliche Einwilligung einholen, die Ablehnung genauso einfach machen wie die Zustimmung und diese
          Seite aktualisieren. Ohne Ihre Einwilligung werden solche Dienste nicht geladen.
        </p>
      </Box>

      <H2>4. Speicherung löschen</H2>
      <H3>Website-Daten in Ihrem Browser entfernen</H3>
      <UL>
        <li>
          <B>Chrome (Desktop):</B> Schloss-Symbol links in der Adressleiste → „Websitedaten“ → „Löschen“.
        </li>
        <li>
          <B>Firefox:</B> Schloss-Symbol in der Adressleiste → „Website-Daten löschen“ → „Löschen“.
        </li>
        <li>
          <B>Safari (Mac):</B> Safari → Einstellungen → Datenschutz → „Websitedaten verwalten“ → Website auswählen →
          „Entfernen“.
        </li>
        <li>
          <B>Edge:</B> Schloss-Symbol in der Adressleiste → „Cookies und Websitedaten“ → „Alle anzeigen“ → Website
          entfernen.
        </li>
        <li>
          <B>Auf dem Smartphone:</B> In den Browser-Einstellungen unter „Website-Daten“ bzw. „Gespeicherte Daten“ die
          Einträge für diese Website löschen.
        </li>
      </UL>
      <P>
        Alternativ können Sie den privaten Modus Ihres Browsers nutzen; dann werden die Einstellungen beim Schließen
        automatisch verworfen. Nach dem Löschen startet die Website wieder auf Deutsch, im hellen Design und mit
        sichtbarem Cookie-Hinweis.
      </P>

      <H2>5. Kontakt</H2>
      <P>
        Fragen zu diesem Hinweis oder zur Verarbeitung Ihrer Daten richten Sie bitte an {legalConfig.email}. Die
        vollständigen Angaben der Anbieterin finden Sie im{' '}
        <a href={legalHref('impressum')} className={linkClass}>
          Impressum
        </a>
        .
      </P>
    </>
  )
}

import { legalConfig } from '../legalConfig'
import { legalHref } from '../lib/links'
import { B, ExtA, H2, H3, P, ProviderBlock, UL, linkClass } from './ui'

export function Datenschutz() {
  return (
    <>
      <P>
        Der Schutz Ihrer persönlichen Daten ist {legalConfig.brand} ein wichtiges Anliegen. Diese Datenschutzerklärung
        informiert Sie gemäß Art. 13 DSGVO über die Verarbeitung personenbezogener Daten beim Besuch dieser Website und
        bei einer Anfrage über das Kontaktformular.
      </P>

      <H2>1. Verantwortliche Stelle</H2>
      <P>Verantwortliche im Sinne von Art. 4 Nr. 7 DSGVO ist:</P>
      <ProviderBlock />
      <P>
        Eine Datenschutzbeauftragte oder ein Datenschutzbeauftragter ist nicht bestellt, da die Voraussetzungen des
        Art. 37 DSGVO nicht vorliegen. Fragen zum Datenschutz richten Sie bitte an die oben genannte E-Mail-Adresse.
      </P>

      <H2>2. Überblick und Grundsätze</H2>
      <P>
        Diese Website kommt ohne Tracking aus: Es gibt keine Analyse- oder Marketingwerkzeuge, keine Werbenetzwerke,
        keine Social-Media-Plugins und keine Karten, Videos oder Schriftarten von Drittanbietern. Personenbezogene Daten
        werden nur verarbeitet, soweit dies für die sichere Bereitstellung der Website und die Bearbeitung Ihrer
        Anfragen erforderlich ist. Eine Nutzung zu Werbezwecken oder ein Verkauf von Daten findet nicht statt.
      </P>

      <H2>3. Hosting der Website (GitHub Pages)</H2>
      <P>
        Die Website wird bei GitHub Pages gehostet. Anbieter ist die GitHub, Inc., 88 Colin P. Kelly Jr. Street, San
        Francisco, CA 94107, USA (Unternehmen der Microsoft Corporation).
      </P>
      <P>
        Beim Aufruf der Website verarbeitet GitHub automatisch Informationen, die Ihr Browser übermittelt. Dazu gehören
        insbesondere Ihre IP-Adresse, Datum und Uhrzeit des Zugriffs, die aufgerufene Seite und Datei, die zuvor
        besuchte Seite (Referrer, soweit übermittelt), Browsertyp und Betriebssystem sowie Angaben zum verwendeten
        Gerät. GitHub protokolliert die IP-Adresse von Besucherinnen und Besuchern nach eigenen Angaben zu
        Sicherheitszwecken – unabhängig davon, ob Sie bei GitHub angemeldet sind.
      </P>
      <P>
        <B>Zweck und Rechtsgrundlage:</B> Die Verarbeitung dient der sicheren, stabilen und fehlerfreien Bereitstellung
        der Website sowie der Abwehr von Angriffen und Missbrauch. Rechtsgrundlage ist das berechtigte Interesse der
        Anbieterin gemäß Art. 6 Abs. 1 lit. f DSGVO. Sie haben das Recht, dieser Verarbeitung aus Gründen Ihrer
        besonderen Situation zu widersprechen (Art. 21 DSGVO).
      </P>
      <P>
        <B>Empfänger und Drittlandübermittlung:</B> Empfänger der Daten ist GitHub, Inc. in den USA. Die Übermittlung
        stützt sich auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework
        (Durchführungsbeschluss (EU) 2023/1795); GitHub, Inc. ist als teilnehmendes Unternehmen zertifiziert. Im
        Übrigen stützt sich GitHub nach eigenen Angaben auf die EU-Standardvertragsklauseln. Weitere Informationen
        finden Sie in der{' '}
        <ExtA href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
          Datenschutzerklärung von GitHub
        </ExtA>
        .
      </P>
      <P>
        <B>Speicherdauer:</B> Auf die konkrete Speicherdauer der Protokolldaten bei GitHub besteht kein Einfluss.
        GitHub löscht Protokolldaten nach eigenen Angaben, sobald sie für den jeweiligen Zweck nicht mehr benötigt
        werden. Einzelheiten regelt die Datenschutzerklärung von GitHub.
      </P>

      <H2>4. Kontaktformular und Anfragen per E-Mail oder Telefon</H2>
      <H3>Welche Daten werden verarbeitet?</H3>
      <P>
        Wenn Sie das Formular am Seitenende nutzen oder uns per E-Mail oder Telefon kontaktieren, verarbeiten wir die
        von Ihnen angegebenen Daten. Pflichtfelder sind Name und E-Mail-Adresse; freiwillig sind Telefonnummer,
        Anliegen und Nachricht. Zusätzlich werden der Zeitpunkt der Anfrage und die gewählte Sprache erfasst.
      </P>
      <H3>Wo werden die Daten gespeichert?</H3>
      <P>
        Das Formular wird über einen geschützten Endpunkt (Cloudflare Worker) an die Anbieterin übermittelt und
        anschließend über die GitHub-API in einem <B>privaten Repository</B> im GitHub-Konto der Anbieterin im Ordner{' '}
        <span className="font-mono text-[13.5px]">leads</span> gespeichert. Das Repository ist nicht öffentlich; auf die
        Daten haben nur die Inhaberin des GitHub-Kontos und von ihr autorisierte Personen Zugriff. Eine Übermittlung
        per unverschlüsselter E-Mail erfolgt nur, wenn Sie selbst diesen Weg wählen.
      </P>
      <P>
        <B>Beteiligte Dienstleister:</B> Der Formular-Endpunkt wird über den Dienst Freebuff Sites auf der
        Infrastruktur von Cloudflare Workers betrieben (Cloudflare Germany GmbH, Rosenheimer Straße 143C, 81671
        München, Deutschland; Muttergesellschaft Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA). Die
        Speicherung erfolgt bei GitHub, Inc., USA. Cloudflare und GitHub verarbeiten die Daten zur Bereitstellung ihrer
        Dienste (Auftragsverarbeitung bzw. eigenständige Verantwortung für die Plattformbereitstellung). Cloudflare, Inc.
        und GitHub, Inc. sind nach eigenen Angaben unter dem EU-US Data Privacy Framework zertifiziert; ergänzend
        gelten die EU-Standardvertragsklauseln.
      </P>
      <H3>Zweck und Rechtsgrundlage</H3>
      <P>
        Die Verarbeitung dient ausschließlich der Bearbeitung Ihrer Anfrage, der Kontaktaufnahme mit Ihnen und der
        Vorbereitung eines möglichen Coaching-Vertrags. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (Durchführung
        vorvertraglicher Maßnahmen auf Ihre Anfrage). Handelt es sich um eine allgemeine Anfrage ohne Bezug zu einem
        Vertragsschluss, stützt sich die Verarbeitung auf das berechtigte Interesse an der Beantwortung Ihrer Anfrage
        (Art. 6 Abs. 1 lit. f DSGVO). Eine Nutzung Ihrer Daten für Werbung oder einen Newsletter findet nicht statt.
      </P>
      <P>
        Die Checkbox im Formular bestätigt die Kenntnisnahme dieser Datenschutzerklärung (Art. 13 DSGVO). Sie ist
        keine Einwilligung im Sinne von Art. 6 Abs. 1 lit. a DSGVO; die Verarbeitung stützt sich auf die oben genannten
        Rechtsgrundlagen.
      </P>
      <H3>Missbrauchsschutz</H3>
      <P>
        Beim Absenden des Formulars werden Ihre IP-Adresse und ein Zeitstempel kurzzeitig verarbeitet, um automatisierte
        Spam-Anfragen zu erkennen und abzuwehren. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Interesse an einem
        sicheren und missbrauchsfreien Formular). Die Daten werden für diesen Zweck nicht dauerhaft gespeichert.
      </P>
      <H3>Speicherdauer</H3>
      <P>
        Wir speichern Ihre Anfrage so lange, wie es für die Bearbeitung erforderlich ist. Nach abschließender
        Bearbeitung löschen wir die Anfrage spätestens nach sechs Monaten, es sei denn, es bestehen gesetzliche
        Aufbewahrungspflichten (z. B. nach § 14b UStG oder § 147 AO für Rechnungen) oder aus der Anfrage entsteht ein
        Vertragsverhältnis. In diesem Fall gilt die gesetzliche Aufbewahrungsfrist.
      </P>
      <H3>Freiwilligkeit und besondere Daten</H3>
      <P>
        Die Angabe Ihrer Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Ohne Name und E-Mail-Adresse
        können wir Ihre Anfrage jedoch nicht beantworten. Bitte senden Sie über das Formular <B>keine besonderen
        Kategorien personenbezogener Daten</B> (insbesondere keine Gesundheitsdaten im Sinne von Art. 9 DSGVO). Das
        Formular richtet sich an Eltern und erwachsene Bezugspersonen; Jugendliche sollten es nur mit Zustimmung ihrer
        Erziehungsberechtigten nutzen.
      </P>

      <H2>5. Cookies und lokale Speicherung</H2>
      <P>
        Die Website setzt keine Tracking-, Werbe- oder Analyse-Cookies. Für Sprache, Darstellung und den Cookie-Hinweis
        werden drei Einträge im localStorage Ihres Browsers gespeichert:{' '}
        <span className="font-mono text-[13.5px]">herzfaden:locale</span>,{' '}
        <span className="font-mono text-[13.5px]">herzfaden:theme</span> und{' '}
        <span className="font-mono text-[13.5px]">herzfaden:cookie-notice</span>. Diese Angaben bleiben auf Ihrem Gerät,
        werden nicht an einen Server übertragen und sind für die von Ihnen gewünschte Funktion unbedingt erforderlich
        (§ 25 Abs. 2 Nr. 2 TDDDG). Eine Einwilligung ist dafür nicht erforderlich. Details und Löschhinweise finden Sie
        im{' '}
        <a href={legalHref('cookies')} className={linkClass}>
          Cookie-Hinweis
        </a>
        .
      </P>

      <H2>6. Schriftarten und externe Inhalte</H2>
      <P>
        Die verwendete Schriftart wird als Teil der Website von unserem Hosting ausgeliefert. Beim Aufruf der Website
        wird keine Verbindung zu Google Fonts oder anderen externen Anbietern hergestellt. Externe Links (etwa in
        diesen Rechtstexten) werden von Ihrem Browser erst aufgerufen, wenn Sie sie anklicken; für die Datenverarbeitung
        auf verlinkten Seiten ist deren Betreiber verantwortlich.
      </P>

      <H2>7. Verschlüsselung</H2>
      <P>
        Diese Website nutzt aus Sicherheitsgründen eine TLS-/SSL-Verschlüsselung (HTTPS). Die Übertragung Ihrer
        Formulardaten erfolgt verschlüsselt. Der Versand herkömmlicher E-Mails kann Sicherheitslücken aufweisen; für
        vertrauliche Inhalte wählen Sie bitte einen sicheren Weg oder fragen Sie nach einem passenden Kanal.
      </P>

      <H2>8. Ihre Rechte</H2>
      <UL>
        <li>
          <B>Auskunft</B> (Art. 15 DSGVO): Sie können erfahren, welche Daten wir über Sie verarbeiten.
        </li>
        <li>
          <B>Berichtigung</B> (Art. 16 DSGVO): Sie können unrichtige Daten korrigieren lassen.
        </li>
        <li>
          <B>Löschung</B> (Art. 17 DSGVO): Sie können die Löschung Ihrer Daten verlangen, soweit keine gesetzlichen
          Aufbewahrungspflichten entgegenstehen.
        </li>
        <li>
          <B>Einschränkung der Verarbeitung</B> (Art. 18 DSGVO).
        </li>
        <li>
          <B>Datenübertragbarkeit</B> (Art. 20 DSGVO): Sie können die Herausgabe Ihrer Daten in einem gängigen
          maschinenlesbaren Format verlangen.
        </li>
        <li>
          <B>Widerspruch</B> (Art. 21 DSGVO): Sie können der Verarbeitung widersprechen, die auf einem berechtigten
          Interesse beruht.
        </li>
        <li>
          <B>Widerruf einer Einwilligung</B> (Art. 7 Abs. 3 DSGVO): Soweit Sie eine Einwilligung erteilt haben, können
          Sie diese jederzeit mit Wirkung für die Zukunft widerrufen.
        </li>
        <li>
          <B>Beschwerde bei einer Aufsichtsbehörde</B> (Art. 77 DSGVO): Sie können sich bei der
          Datenschutzaufsichtsbehörde Ihres gewöhnlichen Aufenthaltsorts oder der für die Anbieterin zuständigen
          Behörde beschweren.
        </li>
      </UL>
      <P>
        Zur Ausübung Ihrer Rechte genügt eine Nachricht an {legalConfig.email}. Wir bitten um Verständnis, dass wir zur
        Identitätsprüfung Rückfragen stellen können.
      </P>

      <H2>9. Keine automatisierte Entscheidungsfindung</H2>
      <P>
        Eine automatisierte Entscheidungsfindung einschließlich Profiling nach Art. 22 DSGVO findet nicht statt.
      </P>

      <H2>10. Aktualität dieser Datenschutzerklärung</H2>
      <P>
        Diese Datenschutzerklärung wird angepasst, sobald sich die Datenverarbeitung oder die rechtlichen Rahmenbedingungen
        ändern. Es gilt die jeweils auf dieser Seite veröffentlichte Fassung. Stand: {legalConfig.updated}.
      </P>
    </>
  )
}

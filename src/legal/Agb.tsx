import { legalConfig, legalOwnerFullName, priceNote } from '../legalConfig'
import { legalHref } from '../lib/links'
import { B, Box, H2, H3, P, ProviderAddress, UL, linkClass } from './ui'

export function Agb() {
  return (
    <>
      <P>
        Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge zwischen {legalConfig.brand} –
        Familiencoaching, Inhaberin {legalOwnerFullName()} (nachfolgend „Anbieterin“), und ihren Kundinnen und Kunden
        (nachfolgend „Kundin“ oder „Kunde“) über Familiencoaching-Leistungen.
      </P>

      <H2>§ 1 Geltungsbereich</H2>
      <P>
        Diese AGB gelten für alle Leistungen der Anbieterin, die über die Website, per E-Mail oder telefonisch
        angebahnt oder vereinbart werden. Sie gelten gegenüber Verbraucherinnen und Verbrauchern (§ 13 BGB) und
        Unternehmerinnen und Unternehmern (§ 14 BGB). Abweichende, entgegenstehende oder ergänzende Bedingungen der
        Kundin oder des Kunden werden nur Vertragsbestandteil, wenn die Anbieterin ihrer Geltung ausdrücklich in
        Textform zustimmt.
      </P>

      <H2>§ 2 Leistungsumfang und Abgrenzung</H2>
      <P>
        <B>Leistungen:</B> Die Anbieterin erbringt Familiencoaching für Eltern, Kinder und Jugendliche in Form von
        Einzelgesprächen und Familienbegleitungen. Angeboten werden ein kostenloses Erstgespräch (20 Minuten), eine
        Einzelsitzung (60 Minuten) und ein Familienpaket mit fünf Sitzungen à 60 Minuten.
      </P>
      <P>
        <B>Durchführung:</B> Alle Gespräche – vom Erstgespräch bis zur letzten Sitzung – finden ausschließlich per Video
        oder Telefon statt. Hausbesuche, Begleitung vor Ort oder Fahrten zu einer Wohnadresse sind nicht Bestandteil
        des Angebots und werden nicht geschuldet. Für die Teilnahme benötigt die Kundin oder der Kunde einen ruhigen
        Platz, eine stabile Internetverbindung und ein geeignetes Gerät.
      </P>
      <P>
        <B>Abgrenzung zu Therapie und Medizin:</B> Familiencoaching ist eine Leistung der Bildung, Prävention und
        Prozessbegleitung. Es handelt sich nicht um Psychotherapie, keine Heilbehandlung, keine medizinische oder
        psychologische Diagnostik und keine Beratung in akuten Krisen. Die Anbieterin ersetzt keine Ärztin, keinen
        Arzt, keine Psychotherapeutin und keinen Psychotherapeuten. Bei gesundheitlichen Beschwerden, psychischen
        Erkrankungen oder in Krisensituationen ist medizinischer oder psychotherapeutischer Rat einzuholen; auf Wunsch
        nennt die Anbieterin geeignete Anlaufstellen.
      </P>
      <P>
        <B>Kein Erfolgsversprechen:</B> Die Anbieterin schuldet eine sorgfältige fachliche Begleitung, jedoch keinen
        bestimmten Erfolg. Die Umsetzung der besprochenen Schritte und Entscheidungen liegt in der Verantwortung der
        Kundin oder des Kunden.
      </P>

      <H2>§ 3 Vertragsschluss und Verbraucherinformationen</H2>
      <P>
        Die Darstellung der Leistungen auf der Website stellt kein verbindliches Angebot dar, sondern eine unverbindliche
        Einladung zur Anfrage. Das Absenden des Kontaktformulars, eine E-Mail oder ein Telefonat begründen zunächst
        nur eine unverbindliche Anfrage.
      </P>
      <P>
        Der Vertrag kommt erst zustande, wenn die Anbieterin die Buchung ausdrücklich bestätigt (z. B. per E-Mail oder
        in Textform) oder mit der Durchführung der vereinbarten Sitzung beginnt. Das kostenlose Erstgespräch begründet
        keinen entgeltlichen Vertrag und keine Pflicht, weitere Sitzungen zu buchen.
      </P>
      <P>
        Die Buchung kostenpflichtiger Leistungen durch Minderjährige bedarf der Zustimmung ihrer gesetzlichen
        Vertreterinnen und Vertreter. Die gesetzlichen Informationspflichten nach Art. 246a EGBGB werden vor
        Vertragsschluss erfüllt; die Angaben ergeben sich aus diesen AGB, dem{' '}
        <a href={legalHref('impressum')} className={linkClass}>
          Impressum
        </a>{' '}
        und der{' '}
        <a href={legalHref('datenschutz')} className={linkClass}>
          Datenschutzerklärung
        </a>
        .
      </P>

      <H2>§ 4 Preise und Zahlung</H2>
      <UL>
        <li>
          <B>Erstgespräch (20 Minuten):</B> 0,00 € – kostenlos und unverbindlich.
        </li>
        <li>
          <B>Einzelsitzung (60 Minuten):</B> 89,00 €.
        </li>
        <li>
          <B>Familienpaket (5 Sitzungen à 60 Minuten):</B> 390,00 €.
        </li>
      </UL>
      <P>{priceNote()}</P>
      <P>
        Die Zahlung erfolgt per Rechnung, die per E-Mail versendet wird. Rechnungen sind innerhalb von 14 Tagen nach
        Rechnungsdatum ohne Abzug fällig, soweit nichts anderes vereinbart wurde. Für das Familienpaket kann die
        Anbieterin die Zahlung vor Beginn der ersten Sitzung verlangen. Die Zahlung erfolgt per Überweisung; weitere
        Zahlungswege können individuell vereinbart werden.
      </P>
      <P>
        Aufrechnungen sind nur mit unbestrittenen oder rechtskräftig festgestellten Forderungen zulässig.
        Zurückbehaltungsrechte bestehen nur, soweit sie aus demselben Vertragsverhältnis stammen. Gerät die Kundin oder
        der Kunde in Zahlungsverzug, gelten die gesetzlichen Vorschriften (§§ 286, 288 BGB).
      </P>

      <H2>§ 5 Termine, Absagen und Ausfall</H2>
      <P>
        Termine werden einvernehmlich vereinbart. Eine kostenfreie Umbuchung oder Absage ist bis 24 Stunden vor
        Sitzungsbeginn möglich. Sagt die Kundin oder der Kunde einen Termin weniger als 24 Stunden vor Beginn ab oder
        erscheint nicht, kann die Anbieterin eine Ausfallpauschale von 50 % des auf die betroffene Sitzung entfallenden
        Entgelts berechnen (bei der Einzelsitzung 44,50 €, bei einer Paketsitzung 39,00 €), sofern der Termin nicht
        anderweitig vergeben werden kann. Der Nachweis, dass kein oder ein geringerer Schaden entstanden ist, bleibt
        der Kundin oder dem Kunden vorbehalten.
      </P>
      <P>
        Muss die Anbieterin einen Termin absagen, bemüht sie sich um einen Ersatztermin. Kommt kein Ersatztermin
        zustande, erstattet sie bereits gezahlte Beträge für die betroffene Sitzung. Die gesetzlichen Rechte der
        Kundin oder des Kunden, insbesondere das Widerrufsrecht, bleiben unberührt.
      </P>

      <H2>§ 6 Widerrufsrecht für Verbraucher</H2>
      <P>
        Verbraucherinnen und Verbrauchern steht bei entgeltlichen Verträgen, die ausschließlich im Fernabsatz (per
        Website, E-Mail oder Telefon) geschlossen werden, ein gesetzliches Widerrufsrecht zu. Das Erstgespräch ist
        kostenlos und begründet keine Zahlungspflicht; für die entgeltlichen Leistungen gilt Folgendes:
      </P>

      <H3>Widerrufsbelehrung</H3>
      <P>
        <B>Widerrufsrecht.</B> Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu
        widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses. Um Ihr Widerrufsrecht
        auszuüben, müssen Sie uns ({legalConfig.brand} – Familiencoaching, {legalOwnerFullName()},{' '}
        {legalConfig.street}, {legalConfig.city}
        {legalConfig.phone ? `, Telefon: ${legalConfig.phone}` : ''}, E-Mail: {legalConfig.email}) mittels
        einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder eine E-Mail) über Ihren Entschluss,
        diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden,
        das jedoch nicht vorgeschrieben ist. Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über
        die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.
      </P>
      <P>
        <B>Folgen des Widerrufs.</B> Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von
        Ihnen erhalten haben, unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die
        Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir
        dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen
        wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte
        berechnet. Haben Sie verlangt, dass die Dienstleistung während der Widerrufsfrist beginnen soll, so haben Sie
        uns einen angemessenen Betrag zu zahlen, der dem Anteil der bis zu dem Zeitpunkt, zu dem Sie uns von der
        Ausübung des Widerrufsrechts hinsichtlich dieses Vertrags unterrichten, bereits erbrachten Dienstleistungen im
        Vergleich zum Gesamtumfang der im Vertrag vorgesehenen Dienstleistungen entspricht.
      </P>
      <P>
        <B>Vorzeitiges Erlöschen des Widerrufsrechts.</B> Das Widerrufsrecht erlischt bei einer Dienstleistung
        vorzeitig, wenn wir die Dienstleistung vollständig erbracht haben und Sie vor der Abgabe der Vertragserklärung
        ausdrücklich zugestimmt haben, dass wir mit der Dienstleistung vor Ablauf der Widerrufsfrist beginnen, Sie Ihre
        Kenntnis davon bestätigt haben, dass Sie durch die Zustimmung mit Beginn der Ausführung der Dienstleistung Ihr
        Widerrufsrecht verlieren, und uns Ihre Zustimmung dokumentiert vorliegt (§ 356 Abs. 5 Nr. 2 BGB). Bei einem
        Familienpaket ist die Dienstleistung erst nach der letzten Sitzung vollständig erbracht.
      </P>
      <P>
        <B>Hinweis zur Buchung:</B> Entgeltliche Verträge werden nicht über einen automatisierten Online-Checkout
        geschlossen, sondern durch individuelle Bestätigung per E-Mail oder Telefon. Die Pflicht zur Ausgestaltung
        eines „zahlungspflichtig bestellen“-Buttons (§ 312j Abs. 3 BGB) und die elektronische Widerrufsfunktion
        (§ 356a BGB) sind daher auf diesem Weg nicht einschlägig. Die Widerrufsbelehrung und das Muster-Widerrufsformular
        erhalten Sie vor Abgabe Ihrer Vertragserklärung.
      </P>

      <Box>
        <p className="text-[15px] font-semibold">Muster-Widerrufsformular</p>
        <p className="mt-1 text-[13px] text-muted">(Anlage 2 zu Art. 246a § 1 Abs. 2 Satz 1 Nr. 1 EGBGB)</p>
        <p className="mt-3">
          Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.
        </p>
        <p className="mt-3">
          An:
          <br />
          {legalConfig.brand} – Familiencoaching
          <br />
          {legalOwnerFullName()}
          <br />
          {legalConfig.street}
          <br />
          {legalConfig.city}
          <br />
          E-Mail: {legalConfig.email}
          {legalConfig.phone ? (
            <>
              <br />
              Telefon: {legalConfig.phone}
            </>
          ) : null}
        </p>
        <p className="mt-4">
          Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über die Erbringung der folgenden
          Dienstleistung (*):
        </p>
        <p className="mt-1 text-muted">______________________________________________________________</p>
        <p className="mt-3">
          Bestellt am (*) / erhalten am (*): <span className="text-muted">______________________</span>
        </p>
        <p className="mt-2">
          Name des/der Verbraucher(s): <span className="text-muted">______________________</span>
        </p>
        <p className="mt-2">
          Anschrift des/der Verbraucher(s): <span className="text-muted">__________________</span>
        </p>
        <p className="mt-2">
          Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier):{' '}
          <span className="text-muted">____________</span>
        </p>
        <p className="mt-2">
          Datum: <span className="text-muted">______________________</span>
        </p>
        <p className="mt-3 text-[13.5px] text-muted">(*) Unzutreffendes streichen.</p>
      </Box>

      <H2>§ 7 Mitwirkung der Kundin oder des Kunden</H2>
      <P>
        Die Kundin oder der Kunde wirkt an der Erreichung der Ziele mit, indem sie oder er vereinbarte Termine
        wahrnimmt, sich aktiv einbringt und die besprochenen Schritte im eigenen Rahmen umsetzt. Die Anbieterin zeichnet
        Gespräche nicht auf. Eine Aufnahme durch die Kundin oder den Kunden bedarf der vorherigen Zustimmung aller
        Gesprächsteilnehmenden. Für technische Störungen, die außerhalb des Einflussbereichs der Anbieterin liegen
        (z. B. Ausfall der Internetverbindung), besteht kein Anspruch auf Nachholung ohne Anrechnung; die Anbieterin
        bemüht sich um eine faire Lösung.
      </P>

      <H2>§ 8 Vertraulichkeit und Datenschutz</H2>
      <P>
        Die Anbieterin behandelt alle im Rahmen der Begleitung anvertrauten Informationen vertraulich, soweit keine
        gesetzliche Offenlegungspflicht besteht. Personenbezogene Daten werden nur zur Durchführung des Vertrags und
        zur Bearbeitung von Anfragen verarbeitet; Einzelheiten regelt die{' '}
        <a href={legalHref('datenschutz')} className={linkClass}>
          Datenschutzerklärung
        </a>
        .
      </P>

      <H2>§ 9 Haftung</H2>
      <P>
        Die Anbieterin haftet unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für Schäden aus der Verletzung
        des Lebens, des Körpers oder der Gesundheit. Bei leicht fahrlässiger Verletzung einer wesentlichen
        Vertragspflicht (Kardinalpflicht) haftet die Anbieterin begrenzt auf den vertragstypischen, vorhersehbaren
        Schaden, wie er bei Vertragsschluss typischerweise eintritt. Im Übrigen ist die Haftung für leicht fahrlässige
        Pflichtverletzungen ausgeschlossen. Die Haftung nach dem Produkthaftungsgesetz bleibt unberührt.
      </P>
      <P>
        Die Anbieterin haftet nicht für Entscheidungen, die die Kundin oder der Kunde auf Grundlage der Begleitung
        trifft, und nicht für die Umsetzung der besprochenen Schritte durch die Kundin oder den Kunden.
      </P>

      <H2>§ 10 Urheberrecht und Materialien</H2>
      <P>
        Alle von der Anbieterin überlassenen Arbeitsblätter, Übungen, Pläne und sonstigen Materialien sind urheberrechtlich
        geschützt. Die Kundin oder der Kunde erhält ein einfaches, nicht übertragbares Recht, die Materialien für die
        eigene Familie zu nutzen. Eine Weitergabe an Dritte, Veröffentlichung oder kommerzielle Verwertung bedarf der
        vorherigen Zustimmung der Anbieterin.
      </P>

      <H2>§ 11 Laufzeit und Beendigung</H2>
      <P>
        Verträge über einzelne Sitzungen enden mit deren Durchführung. Das Familienpaket umfasst fünf Sitzungen, die in
        der Regel innerhalb von zwei bis drei Monaten vereinbart werden; abweichende Vereinbarungen sind möglich. Das
        Recht beider Seiten zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt. Bereits gezahlte
        Beträge für nicht in Anspruch genommene Sitzungen werden im Fall der außerordentlichen Kündigung durch die
        Anbieterin anteilig erstattet.
      </P>

      <H2>§ 12 Streitbeilegung</H2>
      <P>
        Die Anbieterin ist nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG). Die gesetzlichen Rechte der Kundin oder des Kunden,
        insbesondere das Recht, die Gerichte anzurufen, bleiben unberührt.
      </P>

      <H2>§ 13 Schlussbestimmungen</H2>
      <P>
        Es gilt das Recht der Bundesrepublik Deutschland. Bei Verbraucherinnen und Verbrauchern gilt diese Rechtswahl
        nur, soweit dadurch nicht der Schutz entzogen wird, den sie durch zwingende Bestimmungen des Staates ihres
        gewöhnlichen Aufenthalts genießen (Art. 6 Abs. 2 Rom-I-Verordnung). Vertragssprache ist Deutsch; die
        englischsprachige Fassung der Website ist eine unverbindliche Übersetzung.
      </P>
      <P>
        Sollte eine Bestimmung dieser AGB unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen
        unberührt. An die Stelle der unwirksamen Bestimmung tritt die gesetzliche Regelung. Für bereits geschlossene
        Verträge gilt die Fassung dieser AGB, die bei Vertragsschluss gültig war.
      </P>

      <Box className="bg-transparent">
        <div className="text-[13.5px] text-faint">
          Anbieterin:
          <br />
          <ProviderAddress />
          Stand: {legalConfig.updated}
        </div>
      </Box>
    </>
  )
}

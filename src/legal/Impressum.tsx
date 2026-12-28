import { legalConfig, legalOwnerFullName, priceNote } from '../legalConfig'
import { legalHref } from '../lib/links'
import { B, Box, H2, P, ProviderBlock, linkClass } from './ui'

export function Impressum() {
  return (
    <>
      <P>
        Dieses Impressum gilt für diese Website sowie für die darüber angebahnten Leistungen von{' '}
        <B>{legalConfig.brand}</B>.
      </P>

      <H2>Angaben gemäß § 5 DDG</H2>
      <ProviderBlock />

      <H2>Inhaberin und Unternehmen</H2>
      <P>
        <B>{legalConfig.brand}</B> ist ein Einzelunternehmen. Inhaberin ist {legalOwnerFullName()}. Angeboten wird
        Familiencoaching für Eltern, Kinder und Jugendliche – ausschließlich per Video oder Telefon.
      </P>
      <P>
        „Familiencoach“ ist keine gesetzlich geregelte Berufsbezeichnung. Es besteht keine Aufsichtsbehörde und keine
        gesetzlich vorgeschriebene Berufsordnung.
      </P>

      <H2>Umsatzsteuer</H2>
      {legalConfig.vatId ? (
        <P>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: {legalConfig.vatId}.</P>
      ) : legalConfig.smallBusinessUnderSection19 ? (
        <P>
          Aufgrund des Kleinunternehmerstatus gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen.
        </P>
      ) : (
        <P>{priceNote()}</P>
      )}

      <H2>Verbraucherstreitbeilegung</H2>
      <P>
        Die Anbieterin ist nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG). Gesetzliche Ansprüche und Rechte bleiben unberührt.
      </P>

      <H2>Hinweis zu den Leistungen</H2>
      <P>
        Familiencoaching ist eine Bildungs- und Präventionsleistung. Es handelt sich nicht um Psychotherapie, keine
        Heilbehandlung und keine ärztliche Leistung. Es werden keine Diagnosen gestellt und keine Krankheiten
        behandelt. Einzelheiten zu Vertragsschluss, Preisen und Widerrufsrecht stehen in den{' '}
        <a href={legalHref('agb')} className={linkClass}>
          Allgemeinen Geschäftsbedingungen
        </a>
        .
      </P>

      <H2>Haftung für Inhalte und Links</H2>
      <P>
        Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und
        Aktualität der Inhalte wird jedoch keine Gewähr übernommen. Für Inhalte externer Links sind ausschließlich
        deren Betreiber verantwortlich.
      </P>

      <H2>Urheberrecht</H2>
      <P>
        Die auf dieser Website verwendeten Texte, Grafiken, Logos und Fotos sind urheberrechtlich geschützt. Eine
        Vervielfältigung, Bearbeitung oder Verbreitung außerhalb der gesetzlichen Grenzen bedarf der vorherigen
        Zustimmung der Rechteinhaberin.
      </P>

      <Box className="bg-transparent">
        <p className="text-[13.5px] text-faint">
          Stand: {legalConfig.updated}. Die gesetzlichen Informationspflichten für Verbraucher nach Art. 246a EGBGB
          werden zusätzlich in den{' '}
          <a href={legalHref('agb')} className={linkClass}>
            AGB
          </a>{' '}
          und in der{' '}
          <a href={legalHref('datenschutz')} className={linkClass}>
            Datenschutzerklärung
          </a>{' '}
          erfüllt. Beschwerden können jederzeit an die oben genannte E-Mail-Adresse gerichtet werden.
        </p>
      </Box>
    </>
  )
}

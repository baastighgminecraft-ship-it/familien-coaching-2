// Single source of truth for the mandatory German legal details.
//
// Values in square brackets are placeholders. While a mandatory value is
// missing, all legal pages show a visible draft notice.

export const legalConfig = {
  brand: 'Herzfaden',
  ownerFirstName: 'Fatima',
  ownerLastName: 'Mrizaq',
  street: 'Anne-Frank-Straße 3',
  city: '49170 Hagen a.T.W.',
  country: 'Deutschland',
  email: '[E-Mail-Adresse]',
  // Optional: an email address is enough for fast electronic contact, so the
  // phone number can stay private. Leave empty to hide it on all legal pages.
  phone: '',
  // Only fill this if a VAT ID exists (e.g. "DE123456789"); otherwise leave empty.
  vatId: '',
  // true = Kleinunternehmerin under § 19 UStG (no VAT shown).
  // Set to false if VAT is charged; prices are then labelled as including VAT.
  smallBusinessUnderSection19: true,
  draftCheckEnabled: true,
  updated: 'Dezember 2026',
} as const

const mandatoryFields: Array<[string, string]> = [
  ['Nachname', legalConfig.ownerLastName],
  ['Anschrift', `${legalConfig.street} ${legalConfig.city}`],
  ['E-Mail-Adresse', legalConfig.email],
]

export function openLegalPlaceholders(): string[] {
  return mandatoryFields.filter(([, value]) => /[[\]]/.test(value)).map(([label]) => label)
}

export function hasOpenLegalPlaceholders(): boolean {
  if (!legalConfig.draftCheckEnabled) return false
  return openLegalPlaceholders().length > 0
}

export function legalAddressLines(): string[] {
  return [legalConfig.street, legalConfig.city, legalConfig.country]
}

export function legalOwnerFullName(): string {
  return `${legalConfig.ownerFirstName} ${legalConfig.ownerLastName}`
}

export function priceNote(): string {
  if (legalConfig.smallBusinessUnderSection19) {
    return 'Alle Preise sind Endpreise. Es fallen keine weiteren Kosten an. Aufgrund des Kleinunternehmerstatus gemäß § 19 UStG wird keine Umsatzsteuer berechnet und ausgewiesen.'
  }
  return 'Alle Preise sind Endpreise und verstehen sich inklusive der gesetzlichen Umsatzsteuer. Es fallen keine weiteren Kosten an.'
}

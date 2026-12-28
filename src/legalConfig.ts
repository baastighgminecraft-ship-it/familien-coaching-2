// Single source of truth for the mandatory German legal details.
//
// IMPORTANT: Replace every value in square brackets with the real information
// of the provider before the site is published. While placeholders remain,
// all legal pages show a visible notice at the top.

export const legalConfig = {
  brand: 'Herzfaden',
  ownerFirstName: 'Fatima',
  ownerLastName: '[Nachname]',
  street: '[Straße und Hausnummer]',
  city: '[PLZ Ort]',
  country: 'Deutschland',
  email: '[E-Mail-Adresse]',
  phone: '[Telefonnummer]',
  // Only fill this if a VAT ID exists (e.g. "DE123456789"); otherwise leave empty.
  vatId: '',
  // true = Kleinunternehmerin under § 19 UStG (no VAT shown).
  // Set to false if VAT is charged; prices are then labelled as including VAT.
  smallBusinessUnderSection19: true,
  draftCheckEnabled: true,
  updated: 'Dezember 2026',
} as const

const placeholderFields = (): string[] => [
  legalConfig.ownerLastName,
  legalConfig.street,
  legalConfig.city,
  legalConfig.email,
  legalConfig.phone,
]

export function hasOpenLegalPlaceholders(): boolean {
  if (!legalConfig.draftCheckEnabled) return false
  return placeholderFields().some((value) => /[[\]]/.test(value))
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

// Company details used by the footer, the Legal & Compliance hub and the policy pages.
// Change them here only.
export const COMPANY = {
  legalName: 'Auxilio Ventures Private Limited',
  brand: 'EVOutreach',
  cin: 'U73100UW2026PTC253900',
  registeredOffice: 'Office No. O-982, Gaur City Centre, Sector 4, Greater Noida West, Gautam Buddha Nagar – 201318, Uttar Pradesh, India',
  website: 'https://www.evoutreach.com',
  legalEmail: 'revops.auxilio@thebrandoutreach.in',
  privacyEmail: 'amit.prakash@thebrandoutreach.in',
  grievanceOfficer: 'Amit Prakash',
  governingLaw: 'India',
}

// Shown under every policy title and on the hub (from the source document).
export const BRAND_LINE = 'EVOutreach | A business brand of Auxilio Ventures Private Limited'
export const HUB_LINE = 'EVOutreach · A business brand of Auxilio Ventures Private Limited'

// Effective Date and Last Updated for each policy, so one can be revised without touching the rest.
// Leave a value as null until it is confirmed: the page then shows the source placeholder
// ("[Date of publication]" / "[Date of latest revision]"). Never guess a date.
// Page 14 (corporate-disclosure) has no dates in the source, so it is not listed.
export const POLICY_DATES = {
  'privacy-policy': { effective: null, updated: null },
  'terms-and-conditions': { effective: null, updated: null },
  'cookie-policy': { effective: null, updated: null },
  'general-disclaimer': { effective: null, updated: null },
  'location-intelligence-disclaimer': { effective: null, updated: null },
  'investment-disclaimer': { effective: null, updated: null },
  'infrastructure-regulatory-disclaimer': { effective: null, updated: null },
  'third-party-partner-disclaimer': { effective: null, updated: null },
  'intellectual-property-policy': { effective: null, updated: null },
  'acceptable-use-policy': { effective: null, updated: null },
  'grievance-redressal': { effective: null, updated: null },
  'cancellation-refund-policy': { effective: null, updated: null },
  'third-party-links-notice': { effective: null, updated: null },
}

export const DATE_PLACEHOLDERS = { effective: '[Date of publication]', updated: '[Date of latest revision]' }

// The site takes no online payments, so page 12 carries the "not currently applicable" notice.
export const TAKES_ONLINE_PAYMENTS = false

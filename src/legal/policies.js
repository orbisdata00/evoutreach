import raw from './policies.md?raw'
import { BRAND_LINE } from './company'

// The 14 policy pages. `no` matches the number in the source document (not shown on the site).
// Order within a group follows the Legal & Compliance hub table.
export const GROUPS = [
  'Privacy & Data Protection',
  'Website Terms & Conditions',
  'Disclaimers',
  'Commercial & External Services',
  'Corporate Information',
]

export const POLICIES = [
  { no: '01', slug: 'privacy-policy', title: 'Privacy Policy', group: GROUPS[0],
    description: 'How EVOutreach (Auxilio Ventures Private Limited) collects, uses, shares, retains and protects personal information, and how to make a privacy request.' },
  { no: '03', slug: 'cookie-policy', title: 'Cookie Policy', group: GROUPS[0],
    description: 'How the EVOutreach website uses cookies and similar technologies, the categories involved and how to manage your cookie preferences.' },
  { no: '11', slug: 'grievance-redressal', title: 'Grievance Redressal & Privacy Requests', group: GROUPS[0],
    description: 'Contact the EVOutreach Grievance Officer about privacy requests, consent, site submissions or other website concerns, and see what to include.' },
  { no: '02', slug: 'terms-and-conditions', title: 'Terms & Conditions / Terms of Use', group: GROUPS[1],
    description: 'The terms that govern access to and use of the EVOutreach website, its forms, site submissions and location-intelligence features.' },
  { no: '10', slug: 'acceptable-use-policy', title: 'Acceptable Use Policy', group: GROUPS[1],
    description: 'Conduct that is prohibited on the EVOutreach website and the steps the Company may take in response to suspected misuse.' },
  { no: '09', slug: 'intellectual-property-policy', title: 'Intellectual Property Policy', group: GROUPS[1],
    description: 'Ownership of EVOutreach branding and materials, permitted and restricted use, user-submitted content and how to raise an IP complaint.' },
  { no: '04', slug: 'general-disclaimer', combined: true, navLabel: 'General', title: 'General Website Disclaimer', group: GROUPS[2],
    description: 'Information on the EVOutreach website is general and indicative, and is not legal, financial, engineering or regulatory advice.' },
  { no: '05', slug: 'location-intelligence-disclaimer', combined: true, navLabel: 'Location Intelligence', title: 'Location Intelligence & Site Assessment Disclaimer', group: GROUPS[2],
    description: 'EVOutreach location scores, maps and site assessments are preliminary and are not title, engineering, utility or approval confirmations.' },
  { no: '06', slug: 'investment-disclaimer', combined: true, navLabel: 'Investment', title: 'Investment & Financial Disclaimer', group: GROUPS[2],
    description: 'Financial figures and projections on the EVOutreach website are indicative and are not investment advice or a guarantee of returns.' },
  { no: '07', slug: 'infrastructure-regulatory-disclaimer', combined: true, navLabel: 'Infrastructure', title: 'Infrastructure, Electrical & Regulatory Disclaimer', group: GROUPS[2],
    description: 'EVOutreach is not an electrical contractor, DISCOM, certifier or regulator; EV charging projects need their own permissions and approvals.' },
  { no: '08', slug: 'third-party-partner-disclaimer', combined: true, navLabel: 'Third-Party Partners', title: 'Third-Party Partner Disclaimer', group: GROUPS[2],
    description: 'Partners introduced by EVOutreach are independent third parties; introductions are not endorsements or guaranteed transactions.' },
  { no: '12', slug: 'cancellation-refund-policy', combined: true, navLabel: 'Cancellation & Refunds', title: 'Cancellation, Refund & Paid Digital Services Policy', group: GROUPS[3],
    description: 'How cancellations and refunds would apply to any future EVOutreach paid digital services. Not currently applicable: no online payments.' },
  { no: '13', slug: 'third-party-links-notice', combined: true, navLabel: 'External Links', title: 'Third-Party Links & External Services Notice', group: GROUPS[3],
    description: 'Links, embeds and services on the EVOutreach website that are operated by third parties are governed by their own terms and privacy notices.' },
  { no: '14', slug: 'corporate-disclosure', combined: true, navLabel: 'Corporate Disclosure', title: 'Legal Entity & Corporate Disclosure', group: GROUPS[4],
    description: 'EVOutreach is a business brand of Auxilio Ventures Private Limited. CIN, registered office, legal and grievance contacts.' },
]

export const policyPath = (slug) => '/legal/' + slug

// Disclaimers, commercial notices and the corporate disclosure share one page, with a nav bar
// that jumps to each section. Their old addresses redirect to the matching section.
export const COMBINED = {
  path: '/legal/disclaimers-and-notices',
  title: 'Disclaimers & Notices',
  description: 'EVOutreach website, location-intelligence, investment, infrastructure and partner disclaimers, refund and external-services notices, and corporate disclosure.',
}
export const combinedHref = (slug) => COMBINED.path + '?section=' + slug
// Where a link to a policy should go: its own page, or its section of the combined page.
export const policyHref = (slug) => {
  const p = POLICIES.find((x) => x.slug === slug)
  return p && p.combined ? combinedHref(slug) : policyPath(slug)
}

// Names other pages may use to mention a policy; such mentions become links to that policy.
export const POLICY_MENTIONS = [
  ['Terms & Conditions', 'terms-and-conditions'],
  ['Privacy Policy', 'privacy-policy'],
  ['Cookie Policy', 'cookie-policy'],
  ['Acceptable Use Policy', 'acceptable-use-policy'],
  ['Intellectual Property Policy', 'intellectual-property-policy'],
]

const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Turns the source text of one policy into blocks: headings, paragraphs (with line breaks) and lists.
// The brand line and the date lines are left out here because the page template renders them.
function parseBody(text) {
  const blocks = []
  const chunks = text.split(/\n[ \t]*\n/).map((c) => c.replace(/^\n+|\s+$/g, '')).filter((c) => c && c !== '---')
  for (const chunk of chunks) {
    if (chunk === BRAND_LINE || /^Effective Date:/.test(chunk)) continue
    const lines = chunk.split('\n').map((l) => l.trimEnd())
    if (chunk.startsWith('### ')) {
      const text = chunk.slice(4).trim()
      blocks.push({ type: 'h', text, id: 's-' + slugify(text), numbered: /^\d+\./.test(text) })
    } else if (lines.every((l) => l.startsWith('- '))) {
      blocks.push({ type: 'ul', items: lines.map((l) => l.slice(2).trim()) })
    } else if (lines.length === 1 && /^\d+\.\s+/.test(chunk)) {
      const [, n, item] = chunk.match(/^(\d+)\.\s+([\s\S]*)$/)
      const prev = blocks[blocks.length - 1]
      if (prev && prev.type === 'ol') prev.items.push(item)
      else blocks.push({ type: 'ol', start: Number(n), items: [item] })
    } else {
      blocks.push({ type: 'p', lines })
    }
  }
  return blocks
}

const SOURCES = {}
{
  const parts = raw.split(/^## (\d{2})\. .*$/m)
  for (let i = 1; i < parts.length; i += 2) SOURCES[parts[i]] = parts[i + 1]
}

export const POLICY_BLOCKS = Object.fromEntries(POLICIES.map((p) => {
  if (!SOURCES[p.no]) throw new Error('Missing source text for policy ' + p.no)
  return [p.slug, parseBody(SOURCES[p.no])]
}))

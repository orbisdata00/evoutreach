// Cookie / tracking categories and the registry of optional third-party services.
//
// RULE: no optional script, pixel, tag or embed may be added to the site directly (not in
// index.html, not in a component). Register it in SERVICES below; the consent manager loads it
// only after its category is accepted and unloads it when consent is withdrawn. Embeds (maps,
// videos) go through <ConsentGate>. Also add it to docs/cookie-inventory.md.

// Category descriptions are taken word for word from the Cookie Policy, section 2.
export const CATEGORIES = [
  { key: 'necessary', label: 'Strictly Necessary', required: true,
    description: 'These are required for security, network management, form submission, session management or core Website functions.' },
  { key: 'functional', label: 'Functional',
    description: 'These remember choices and help improve the user experience.' },
  { key: 'analytics', label: 'Analytics',
    description: 'These measure traffic, page performance and interactions to help us understand Website usage.' },
  { key: 'advertising', label: 'Advertising and Marketing',
    description: 'These may measure campaigns, build permitted audiences and support remarketing.' },
]

export const OPTIONAL_KEYS = CATEGORIES.filter((c) => !c.required).map((c) => c.key)

// What the site stores that is strictly necessary (shown in the preferences panel).
export const NECESSARY_ITEMS = [
  { name: 'evo_consent (browser local storage)', purpose: 'Remembers your cookie choices. Saved only after you make a choice.' },
]

// Optional services. None are in use today. Shape of an entry:
// {
//   id: 'example-analytics',            // unique
//   name: 'Example Analytics',          // shown to visitors
//   provider: 'Example Inc.',
//   category: 'analytics',              // functional | analytics | advertising
//   scripts: ['https://example.com/tag.js'],   // injected only after consent
//   init: () => { ... },                 // optional, runs after the scripts are added
//   cookies: [/^_ex/],                   // cookie names cleared when consent is withdrawn
// }
export const SERVICES = []

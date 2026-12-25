# Cookie and third-party service inventory

Internal inventory required by the Cookie Policy (section 4). Keep it in step with
`src/consent/services.js` and with anything added to `index.html`.

Checked: 24 December 2026, against the code on branch `legal-compliance`, in a clean Chrome
profile (production build).

## Summary

- **Cookies set by the site:** none, before or after consent. No optional service is registered.
- **Browser storage:** one strictly necessary item, `evo_consent`, written only after the
  visitor makes a cookie choice.
- **Outside requests on page load:** Google Fonts only (`fonts.googleapis.com`,
  `fonts.gstatic.com`).
- **No analytics, advertising, tag-manager, pixel, map or video embed is in use.**
- **Cookie banner:** hidden while no optional service is registered, because there is nothing to
  consent to. It appears automatically (as a bar at the bottom of the screen) as soon as a service
  is added to `src/consent/services.js`. Cookie Settings in the footer opens the preferences panel
  at all times.

## Inventory

| Service / item | Purpose | Provider | Category | Cookies or storage | Retention | Data destination |
|---|---|---|---|---|---|---|
| `evo_consent` (local storage) | Remembers the visitor's cookie choices (version, time saved, on/off for each optional category) | EVOutreach (first party) | Strictly Necessary | Local storage key `evo_consent`; no cookie | Until the visitor clears site data or the consent version changes (no automatic expiry) | Visitor's own browser only; not sent anywhere |
| Google Fonts (Inter, Sora, IBM Plex Mono) | Website typography. Loaded by `index.html` on every page, **before any consent choice** | Google (Google Fonts) | Not assigned (see note 1) | No cookies observed in testing | Unknown (set by Google, not confirmed) | Google servers: receives the visitor's IP address, user agent and referring page. Location unknown |
| GitHub Pages (hosting) | Serves the website | GitHub, Inc. | Hosting; not a cookie technology | No cookies set by the site | Unknown (server logs held by GitHub, not confirmed) | GitHub servers: receives the IP address and request details of every visit. Location unknown |
| Enquiry form endpoint (`VITE_FORM_ENDPOINT`) | Receives contact-form submissions | Unknown: not configured in the repository (the form is in preview mode and sends nothing) | Not a cookie technology | None | Unknown | Unknown until a CRM or form backend is connected |
| LinkedIn, Instagram, Facebook | Outbound links in the footer and on the Blogs page only. No embeds, widgets or pixels | LinkedIn / Meta | Not loaded: plain links | None until the visitor clicks through to that site | Not applicable | Only if the visitor follows the link |

## Notes for review

1. **Google Fonts loads without consent.** It sets no cookies, but it sends the visitor's IP
   address to Google on every page. It was left as is because the brief asked for it to be listed
   as a third-party service, not removed. Two options:
   - Self-host the three font families (serve the font files from the site itself). This removes
     the Google request entirely and needs no consent. Recommended.
   - Keep it and record a legal basis for loading it without consent.
2. **Adding a new service:** register it in `src/consent/services.js` (it then loads only after
   its category is accepted and is removed, with its cookies cleared, on withdrawal), list it in
   the consent panel automatically, and add a row here.
3. Retention periods and data locations marked "unknown" need confirming with each provider.

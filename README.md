# EVOutreach (React + Vite)

Multi-page React port of the EVOutreach site (React Router, hash routes: `/#/about`, `/#/contact`, ...). Markup, CSS and effects are unchanged.

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

- `src/index.css` – the original CSS, verbatim and in the original order
- `src/components/` – one component per section (Header, Hero, Market, Flagship, Solve, Solutions, Services, HowItWorks, UseCases, Trust, Insights, About, Contact, Footer)
- `src/formData.js` – enquiry form definitions; `Contact.jsx` renders the tabs and form from them
- `src/motion.js` – scroll reveals, counters, progress bar and stacked-section effect (original script, run once after mount)
- `.env.example` – copy to `.env`; set `VITE_FORM_ENDPOINT` to post the contact form (empty = preview mode)
- `src/assets/` – the logos, extracted from the base64 data in the HTML

## Legal & Compliance pages

- `src/legal/policies.md` – the full text of the 14 policies, rendered word for word. Edit the text here only.
- `src/legal/company.js` – company details, and the Effective Date / Last Updated of each policy (leave `null` until confirmed).
- `src/legal/policies.js` – page titles, URLs (`/#/legal/...`), hub groups and meta descriptions. Policies marked `combined: true` share the Disclaimers & Notices page (`/#/legal/disclaimers-and-notices`, with a section nav bar); their old URLs redirect to their section.
- `src/consent/` – cookie banner, preferences panel and the registry of optional third-party services. Never add a script, pixel or embed directly: register it in `services.js` or wrap it in `<ConsentGate>`.
- `docs/cookie-inventory.md` – inventory of cookies and third-party services.

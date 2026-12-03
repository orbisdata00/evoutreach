# EVOutreach (React + Vite)

Direct React port of `EVOutreach-logo-theme.html`. Markup, CSS and behaviour are unchanged.

    npm install
    npm run dev       # local dev server
    npm run build     # production build in dist/

- `src/index.css` – the original CSS, verbatim and in the original order
- `src/components/` – one component per section (Header, Hero, Market, Flagship, Solve, Solutions, Services, HowItWorks, UseCases, Trust, Insights, About, Contact, Footer)
- `src/formData.js` – enquiry form definitions; `Contact.jsx` renders the tabs and form from them
- `src/motion.js` – scroll reveals, counters, progress bar and stacked-section effect (original script, run once after mount)
- `.env.example` – copy to `.env`; set `VITE_FORM_ENDPOINT` to post the contact form (empty = preview mode)
- `src/assets/` – the logos, extracted from the base64 data in the HTML

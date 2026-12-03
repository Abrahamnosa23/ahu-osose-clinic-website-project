# Ahu-Osose (Power of God) Clinic & Maternity — Website

A multi-page website/web app for Ahu-Osose Clinic and Maternity in Auta-Balefi, Karu LGA, Nasarawa State. Built with plain HTML, CSS and JavaScript — no build tools, frameworks, or installs required.

## Project structure

```
├── index.html          Page shell: header, footer, nav, all markup containers
├── css/
│   └── style.css       All styles — design tokens (colors, type) at the top
├── js/
│   ├── data.js          CONTENT: services, first-aid topics, team, FAQs, phone
│   │                     numbers, and the icon library. Edit this to update
│   │                     copy — no page-logic knowledge required.
│   └── script.js         LOGIC: page renderers, the appointment calendar,
│                          form handling, the router (hash-based navigation),
│                          and general UI wiring (menu, floating help button).
├── assets/
│   ├── logo-mark.png     Circular clinic badge (header, footer, favicon)
│   └── logo.png          Full clinic logo with name (transparent background,
│                          for letterheads, social, print).
└── README.md
```

`index.html` loads `js/data.js` before `js/script.js` — keep that order if you add more scripts.

## Running it locally

No build step. Either:
- Open `index.html` directly in a browser, or
- Serve the folder with any static server, e.g. `npx serve .` or `python3 -m http.server`, then visit `http://localhost:PORT`.

An internet connection is needed for the Google Fonts used (Fraunces + Work Sans); everything else is self-contained.

## The most common edits

| Task | File | Where |
|---|---|---|
| Change a phone number / WhatsApp number | `js/data.js` | `const WA_NUM = '234...'`, and the `tel:`/`wa.me` links in `index.html` |
| Add or edit a service | `js/data.js` | `SERVICES` array |
| Add or edit a First Aid topic | `js/data.js` | `FIRSTAID` array |
| Add team members | `js/data.js` | `TEAM` array (swap the placeholder icon for a real photo when ready) |
| Add/edit an FAQ | `js/data.js` | `FAQS` array |
| Change colors or fonts | `css/style.css` | the `:root { ... }` custom properties near the top |
| Add a new page | `js/script.js` | write a `pageXxx()` function, then add it to the `routes` array |

## How the site is built

- **Routing:** a single-page app using hash-based routes (`#/`, `#/services/immunization`, `#/first-aid/choking`, etc.), handled in `js/script.js`. No server-side routing needed — it works on any static host.
- **Forms (Contact & Appointments):** validated client-side, then handed to WhatsApp pre-filled and ready to send. This was a deliberate choice for a fast, zero-setup launch — see "Next step: a real backend" below.
- **Accessibility:** skip link, visible focus states, semantic landmarks, `prefers-reduced-motion` and `prefers-color-scheme` (dark mode) support built in.

## Phase 1 — trust (done, fill in your real details)

- **Email** — default is `care@ahuososeclinic.ng`. Change it once in `CLINIC.email` in `js/data.js`; Contact page, Team page, Fees page, and footer update automatically.
- **Registration numbers** — edit `LICENSES` in `js/data.js`. Set `status` to `'verified'` once a certificate is issued and it will show a Verified badge.
- **Team photos & bios** — edit `TEAM` in `js/data.js`: replace `name`, `qual`, `reg`, `bio`. Photos: swap the initials block in `pageTeam()` for `<img>` when ready.
- **Fees** — edit `FEES` in `js/data.js` with real guide prices. Use `Confirm on WhatsApp` where price varies.
- **Insurance** — edit `INSURANCE` in `js/data.js`: replace `hmos` list with accepted HMOs plus NHIA.
- **Telegram** — still "coming soon" in Contact; add a real `t.me/...` link once a channel exists.

## Phase 2 — mothers & children (done)

- **Maternity hub** (`#/maternity`): LMP → due-date calculator (LMP + 280d), WHO 8-contact ANC table, delivery-quote WhatsApp handoff, pregnancy danger-sign callout.
- **Child-health hub** (`#/child-health`): DOB → EPI due-date checker from `EPI_SCHEDULE`, newborn danger signs from `NEWBORN_DANGER`, growth/nutrition card.
- Edit schedules in `js/data.js` only — pages render automatically. Clinic card stays the source of truth for any schedule change.

## Phase 3 — rural access (done)

- **Language toggle** (English / Hausa / Pidgin) in the top utility bar. Strings live in `I18N` in `js/data.js`; hero, hubs, and nav translate via `t()`. Choice persists in `localStorage`.
- **Low-data + large-text modes** in the same bar, persisted. Low-data hides hero art and shadows for slow networks.
- **SMS fallback** alongside every WhatsApp handoff: appointments, contact, outreach, maternity/child hubs. Number is `SMS_NUM` in `js/data.js`.
- **Outreach page** (`#/outreach`) from `OUTREACH` in `js/data.js`: immunization day, antenatal class, community visits, health-talk requests. Linked from utility bar, drawer, footer, and Home.

## Full-site Hausa + Pidgin (done)

- Switcher in the utility bar persists to `localStorage` (`ahu-lang`) and translates the whole app: nav, drawer, hero, hubs, services, maternity/child hubs, fees, first-aid topics and all steps, team, appointments, contact, FAQs, outreach, privacy, and terms.
- Dictionaries live in `js/i18n.js`: `I18N.ha` / `I18N.pcm` for UI plus `SVC_*`, `FAQ_*`, `FEES_*`, `TEAM_*`, `OUT_*`, `ANC_*`, `NB_*`, `FA_TR_META`, `FA_TR_STEPS_*`. Data getters are `locServices()`, `locFirstAidMeta()`, `locFirstAidSteps(id)`, `locFaqs()`, `locFees()`, `locTeam()`, `locOutreach()`, `locAnc()`, `locNewborn()`.
- `js/i18n.js` loads between `js/data.js` and `js/script.js` in `index.html`. Add new strings to `I18N.en` plus `ha`/`pcm`, and new data translations beside the existing maps.

## Phase 4 — digital clinic (done, backend-ready)

- **Saved requests**: every booking and message gets a reference like `AHU-2026-0001` and is stored in `localStorage` (`ahu-requests`), with optional POST to `BACKEND.formEndpoint` (Formspree/Web3Forms/your API). Status line shows saved vs sent-to-backend.
- **Staff queue** (`#/admin`, PIN-gated with `BACKEND.adminPin`, default `1234` — change it): filter pending/confirmed/cancelled, confirm/cancel/reopen, export CSV, clear device. Linked from drawer and footer. Note: client-side PIN suits a clinic device only; use a real backend auth for multi-staff use.
- **Calendar file**: bookings offer an `.ics` download for the patient's phone calendar.
- **Payments**: Fees page has a Pay card driven by `BACKEND.paystackLink`, `BACKEND.flutterwaveLink`, and `BACKEND.bankDetails`; with no links it falls back to a WhatsApp payment request.
- Configure all of the above in `BACKEND` in `js/data.js` — no code changes needed.

## Next step: a real backend (optional, as you grow)

Right now, form submissions go straight to WhatsApp — nothing is stored anywhere, so there's no database to manage. When you're ready for persisted submissions, an admin dashboard, or email notifications, the cleanest path is:

1. Host this project on any static host (Netlify, Vercel, GitHub Pages, or standard cPanel hosting all work).
2. Add a small backend endpoint (a form-handling service like Formspree/Web3Forms, or your own API) and point the two form submit handlers in `js/script.js` (`initAppointmentsPage` and `initContactPage`) at it in addition to the WhatsApp link.

## Deploying

This is a static site — upload the whole folder as-is to any static host, or point a domain's document root at it. No environment variables, no build command.

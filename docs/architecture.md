# Co.35 site architecture

This repository is a Next.js App Router recreation of the Co.35 marketing site.

## Stack

- Next.js (App Router) and React
- TypeScript
- CSS modules in `app/globals.css` (no CSS framework)
- Static content in `lib/`
- Optimised images in `public/images/`

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Home: hero, about, services, contact |
| `/design-studio` | Design service |
| `/project-delivery` | Delivery service |
| `/property-maintenance` | Maintenance service |
| `/journal` and `/journal/[slug]` | Journal index and articles |
| `/book-online` | Complimentary 15-minute consultation |
| `/privacy-policy`, `/cookies-policy`, `/terms-and-conditions`, `/accessibility-statement` | Legal pages |

## Layout

`app/layout.tsx` wraps every page with the sticky header, full-screen menu, footer, and floating contact control.

Shared site details (email, phone, social links, booking URL) live in `lib/site.ts`. Journal articles live in `lib/posts.ts`. Service page copy lives in `lib/services.ts`.

## Contact

The enquiry form is client-side. It validates the fields, then opens the visitor's email client with a prepared message to `info@co35.co`. Direct email, phone, and calendar booking remain available beside the form.

## Design tokens

- Background: `#EFEDEC`
- Display blue-grey: `#8F9EB1`
- Ink: `#50637D`
- Body: `#3E4E66`
- Footer: `#8F9EB1`

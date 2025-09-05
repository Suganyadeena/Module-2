 `index.html` — Landing page with Navbar, Hero, Packages, Booking Form, Footer.
- `success.html` — Simple page showing booking success + structured summary of submitted data.
- `style.css` — Custom styles on top of Bootstrap 5.
- `script.js` — Form logic: dynamic places, regex validation, rest operator usage, sessionStorage & redirect.
- `README.md` — This document.

## Requirements → Implementation mapping
1. **Navigation Bar** — Bootstrap 5 navbar in `index.html`.
2. **Hero Section** — Visual hero with heading & CTA (index.html + style.css).
3. **Information Section (Packages)** — 3 Bootstrap cards (index.html).
4. **Travel Booking Form** — Captures Traveller Name, Date of Travel, Pickup, Destination, Multiple Places (dynamic), Number of Persons, Terms checkbox (index.html).
5. **Dynamic "Places to Visit"** — Add/remove rows implemented in `script.js` and UI in `index.html`.
6. **Regex validation** — Implemented in `script.js`:
   - Name: `/^[A-Za-z ]{3,}$/`
   - Location: `/^[A-Za-z0-9 ,.'-]{3,}$/`
   - Place: `/^[A-Za-z0-9 ,.'-]{2,}$/`
   - Persons: numeric 1–20
   - Date: today or future
7. **REST operator usage** — `processPlaces(...places)` demonstrates the REST operator; object/rest destructuring used when building payload.
8. **Bootstrap 5** — Used via CDN for layout, responsive grid, forms, cards, navbar.
9. **Separate success page** — `success.html` reads booking object from `sessionStorage` and renders summary.

## How to run
1. Create folder `voyagehub`.
2. Add the files (`index.html`, `success.html`, `style.css`, `script.js`, `README.md`).
3. Open `index.html` in a modern browser.
4. Fill the form, add places, accept terms, and submit — you will be navigated to `success.html` with a structured summary.

## Notes for testing
- Try entering invalid values to see validation (e.g., numeric characters in name, past date).
- Add and remove places to test dynamic behavior.
- After successful booking the summary is stored in `sessionStorage`; closing the tab clears data depending on the browser session.

## Possible enhancements (optional)
- Add phone/email fields and pattern validation.
- Send payload to a backend endpoint (fetch/POST) and show server response.
- Accessibility improvements (aria labels, focus management).
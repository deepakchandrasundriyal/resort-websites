# Resort & Hospitality Website Demos (7 sites)

Seven complete static websites built with HTML5, CSS3, vanilla JavaScript and Bootstrap 5.3. There is no backend and no build step. Open any folder's `index.html` in a browser, or upload a single folder to Netlify, Vercel or cPanel.

## Websites by project

| # | Project | Folder | Property | Main pages | Room details pages |
|---|---|---|---|---|---|
| 1 | Luxury resort | `maravelle/` | **Maravelle Retreat & Spa**, Ubud, Bali | 6 | 6 |
| 2 | International luxury set | `kalliste/` | **Kalliste Cliff Suites**, Oia, Santorini | 6 | 6 |
| 2 | International luxury set | `halden/` | **Halden Alpine Lodge**, Zermatt, Switzerland | 6 | 6 |
| 2 | International luxury set | `azurea/` | **Azurea Atoll Resort**, Maldives | 6 | 6 |
| 3 | India hospitality set | `ramganga/` | **Ramganga Wilds**, jungle lodge, Jim Corbett | 6 | 6 |
| 3 | India hospitality set | `deodar/` | **Deodar Ridge**, mountain resort, Naggar, Kullu | 6 | 6 |
| 3 | India hospitality set | `rangdhani/` | **Rang Dhani Homestay**, desert village, Jaisalmer | 4 | 4 |

Main pages for the resorts: Home, About, Accommodation, Experiences, Gallery and Contact & Booking. Rang Dhani has Home, Rooms & Food, Experiences & Gallery, and Book & Contact.

## Room details pages
Every room has its own page named `room-<room-id>.html`, for example `kalliste/room-cave-suite.html`. Clicking a room's name or its **Details** button on the Home and Accommodation pages opens that page.

Each room details page includes:
- the room photo, its category and the view
- a key facts strip with size or type, maximum guests, beds and view (plus altitude at Deodar Ridge)
- a 4-photo gallery that opens in the lightbox
- an overview, the room's own features, standard in-room amenities and what the rate includes
- check-in and check-out times, the cancellation policy and house notes
- a booking card with dates and guests and a live "nights × rate" estimate. **Check availability** opens the booking form with the room, dates and guests already filled in.
- links to the previous and next room, and three more rooms

## Rebranding
- **Name, contacts, rooms, rates and tax:** the `SITE` object in `assets/js/site.js`. For Maravelle, it is at the top of `assets/js/main.js`.
- **Colours and fonts:** the CSS variables at the top of `assets/css/style.css`, plus the Google Fonts link in each page's `<head>`.
- **Room details text and rates:** the room pages are plain HTML, so edit `room-<id>.html` directly. If you change a rate, change it in the `SITE` object too, because the booking calculator reads it from there.
- **Images:** replace the files in `assets/img/` and `assets/img/thumbs/`, keeping the same names.
- **"Concept website" line:** set `demoNotice: ""`.
- **Rang Dhani WhatsApp:** set `demoMode: false` and add the real `whatsapp` number.

## Forms
All forms work in the browser only. To receive real bookings, connect the reservation and inquiry handlers to Formspree, EmailJS or a booking engine.

## Notes
- Properties, people, reviews and prices are fictional demo content.
- Seasons, distances and travel times are indicative.
- Photography is from Unsplash (Unsplash License).

---

## Camp & Restaurant Demos (3 sites)

Three static demo websites for the Indian market: one jungle camp and two restaurants. All the businesses are fictional, made for portfolio and pitching.

| Folder | Business | Location | Pages |
|---|---|---|---|
| `saagwan/` | Saagwan Tented Camp: tiger safari camp | Tadoba, Maharashtra | 6 main pages, 5 tent detail pages, 4 package detail pages |
| `ritu/` | Ritu: modern Indian fine dining | Lower Parel, Mumbai | Home, Menu, Story, Gallery, Reservations |
| `coalcopper/` | Coal & Copper Bar + Grill: family bar and grill | Indiranagar, Bengaluru | Home, Menu, Our story, Gallery, Reservations |

### How to open
Open any site's `index.html` in a browser. There is no build step and no server needed. Bootstrap 5.3 and Bootstrap Icons are bundled in `assets/vendor`. Only Google Fonts and the map embed load from the internet.

### What each site does

**Saagwan Tented Camp**
- Tents: each tent has its own detail page, with a booking estimate that adds 18% GST.
- Safari packages: each package has an itinerary page. The estimate uses a stay upgrade (Forest, Lake or Machan) and a single-occupancy option, and adds 5% GST.
- Safari planner: pick a month to see whether the core zone is open, the safari timings and what to expect.
- Contact page: three tabs for a stay booking, a package booking and an enquiry.

**Ritu (fine dining)**
- Menu page: tasting, vegetarian and drinks tabs.
- Season wheel: highlights the menu currently being served.
- Reservations:
  - Time-slot picker. Mondays are closed, and slots within 2 hours of now are unavailable.
  - Choice of menu, chef's counter and pairing, with a live bill estimate plus 5% GST.
  - Parties of 9 or more are pointed to the private room.

**Coal & Copper (bar & grill)**
- Live "open now / happy hour" status, calculated from the visitor's time.
- Tonight's event is highlighted in the weekly events list.
- Menu: category filters, a veg-only switch and search.
- Table booking:
  - Area choice. The bar counter is 21+ and seats up to 4.
  - The summary shows that night's event and whether the chosen time falls in happy hour.
- Party booking:
  - Checks the guest count against each space's capacity.
  - Estimates package × guests plus extras, and shows a 25% advance.

### Editing
- **Business details** (name, phone, WhatsApp, email, address, map, tax rates, hours, booking rules) are in the `SITE` object at the top of each site's `assets/js/site.js`.
- **Colours and fonts** are the CSS variables at the top of `assets/css/style.css`.
- **Shared behaviour**:
  - `assets/js/core.js` handles reveal animations, galleries and lightbox, tabs, carousels, forms and the newsletter.
  - `assets/css/base.css` handles the shared layout.

### Before going live
- Forms show a confirmation on screen but do not send anything. Connect them to email, WhatsApp, a booking engine or your CRM.
- Replace the fictional names, people, reviews, phone numbers and prices with the client's real details.
- Photos are from Unsplash under the Unsplash licence. Swap in the client's own photos where possible.

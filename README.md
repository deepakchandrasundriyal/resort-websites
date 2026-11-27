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

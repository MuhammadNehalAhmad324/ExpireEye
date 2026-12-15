# ExpiryEye

ExpiryEye is an early-stage startup concept for small food businesses in Pakistan. It proposes an affordable, camera- and voice-first assistant that helps shopkeepers spot stock at risk of expiring, decide what may not sell in time, and take a practical next step.

## The idea

ExpiryEye would read expiry dates from product photos, estimate freshness for unlabeled items, and forecast which batches are unlikely to sell before their window closes. It can suggest a markdown with manager approval, show the original and discounted prices, and help route unsold items to donation. The impact ambition is a **target of 30% less expiry waste in a small shop within three months**; this is a pilot goal, not a proven outcome.

## Features

- Responsive, single-page investor pitch site built with HTML, CSS, and vanilla JavaScript.
- Accessible sticky navigation with a mobile menu and skip link.
- Keyboard-operable innovation tabs with ARIA roles and selected states.
- CSS-only price preview, founder avatar, and responsive business model diagram.
- Waitlist form with inline validation, blur validation, accessible feedback, and duplicate email protection.
- Waitlist records stored locally in the visitor’s browser. The demo has no backend and does not transmit form data.
- Reduced-motion support and scroll reveal effects.

## Assignment map

| Requirement | Page location |
| --- | --- |
| Hero, promise, CTA, dual-price mockup | Hero — `#home` |
| How / Why / What questions | The opportunity — `#why` |
| Idea, Implementation, Impact target | 3-I model — `#approach` |
| Four innovation types and disruptive rationale | Innovation selector — `#innovation` |
| Founder, entrepreneur role, skills | Founder — `#founder` |
| Customer, subscription, add-ons, future revenue | Business model — `#model` |
| Validated local waitlist and signup count | Waitlist — `#waitlist` |
| Two-minute product walkthrough | `DEMO-SCRIPT.md` |
| Final hand-in reminders | `SUBMISSION-CHECKLIST.md` |

## Run locally

Open `index.html` directly in a modern browser, or serve the folder with any static file server. Keep `index.html`, `style.css`, `script.js`, and `image.jpg.png` together; opening only the HTML file in a messaging-app preview may hide its neighboring assets. For mobile, open the deployed GitHub Pages URL in the browser or open the complete project folder in a local web server. No install, build, or backend is required. Waitlist entries persist in the browser’s local storage for the current origin. Clearing browser storage clears the demo list.

## Deploy on GitHub Pages

1. Push `index.html`, `style.css`, and `script.js` to a GitHub repository.
2. In the repository, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose the branch containing the files and the `/ (root)` folder, then save.
4. Wait for the Pages deployment and open the published URL. Keep the three site files together in the selected folder.

The optional Google Fonts import needs an internet connection. The system font fallback keeps the site legible if fonts are unavailable; the rest of the site is static and can be loaded without a backend.

## Links

- Live site: https://muhammadnehalahmad324.github.io/ExpireEye/
- Demo video: https://drive.google.com/file/d/1NmwsonpF4GPAB0NSpQEQAa60Wv-Lt1Yz/view?usp=sharing
- Repository: https://github.com/MuhammadNehalAhmad324/ExpireEye

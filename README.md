# Chickunyah

A lightweight ordering website for Chickunyah, a Korean popcorn chicken (dakgangjeong) food brand. It combines a product landing page, a customer order form and an owner-facing order dashboard in a small browser-based project.

[Project website](https://chickunyah.vercel.app)

## What it includes
- Indonesian-language product introduction and ordering calls to action.
- Order form with customer details, quantity and menu selection.
- Owner dashboard with order and summary views.
- Shared styles, browser-side scripts and Firebase configuration.

## Project structure
| File | Purpose |
| --- | --- |
| `index.html` | Brand and product landing page |
| `order.html` | Customer order form |
| `dashboard.html` | Owner dashboard |
| `script.js`, `style.css` | Browser behavior and styling |
| `firebase-config.js` | Firebase integration configuration |

## Preview locally
Serve the repository with a static HTTP server, for example:

```sh
python3 -m http.server 8000
```

Visit `http://localhost:8000`. Verify Firebase settings, authentication and database access rules with test data before using the ordering flow with real customers. Do not enter real customer information in an unverified environment.

**Stack:** HTML, CSS, JavaScript and Firebase. The website link is recorded in repository metadata; live availability has not been verified.

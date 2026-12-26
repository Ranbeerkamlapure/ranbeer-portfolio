# Ranbeer Kamlapure · Portfolio

[Live portfolio](https://ranbeer-portfolio.vercel.app/) · [Résumé](public/Ranbeer_Kamlapure_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/ranbeer-kamlapure-77b514259/) · [Email](mailto:ranbeerk036@gmail.com)

I’m a backend-focused full-stack developer based in Solapur, India. I study Electronics and Computer Engineering at Walchand Institute of Technology and expect to graduate in 2027.

**Who can edit a listing or read a saved explanation?** In Orbit and Samjhao, I worked on enforcing those rules on the server, even when a request bypasses the interface.

## Selected projects

| Orbit | Samjhao |
| --- | --- |
| [![Orbit listings with category filters, property photos and prices](public/projects/orbit.webp)](https://ranbeer-portfolio.vercel.app/#orbit) | [![Samjhao home page showing a sample electricity bill explanation](public/projects/samjhao.webp)](https://ranbeer-portfolio.vercel.app/#samjhao) |
| Renters can compare properties, prices and reviews. Express middleware checks that the person editing or deleting a listing owns it. | A photo of a bill or notice becomes a plain-language explanation in English, Hindi or Marathi. MongoDB queries limit each person’s history to their own documents. |
| [Source](https://github.com/Ranbeerkamlapure/Orbit) · [Live demo](https://orbit-d5q8.onrender.com/listings) | [Source](https://github.com/Ranbeerkamlapure/Samjhao) · [Live demo](https://samjhao-five.vercel.app/) |

The [Projects section](https://ranbeer-portfolio.vercel.app/#proof) also includes [Quora REST API](https://github.com/Ranbeerkamlapure/Quora-rest-app) (source available), [Solace](https://github.com/Ranbeerkamlapure/solace-mental-health-chatbot) (student project) and [Lost & Found Portal](https://github.com/Ranbeerkamlapure/lost-found-portal) (runs locally).

## How the portfolio works

I built the site with **React, JavaScript, Vite and Tailwind CSS v4**. It’s a single page with four navigation links and a black background, off-white type and deep violet accents.

- **Home** pairs a monochrome portrait with a short introduction, project links and a résumé download.
- **About** groups my technical skills by category and links to my education, achievements and certifications.
- **Projects** pairs each featured app with an expandable screenshot, the problem it solves and the engineering decisions behind it.
- **Contact** includes a one-click email copy button and a back-to-top link. Try switching off the monitors on the pixel-art desk.

The page uses native scrolling. GSAP handles the headline and section reveals. Visitors who prefer reduced motion can read the content immediately.

## Run locally

Use Node.js 22.12 or newer and npm. Clone the repository, install the locked dependencies and start Vite.

```bash
git clone https://github.com/Ranbeerkamlapure/ranbeer-portfolio.git
cd ranbeer-portfolio
npm ci
npm run dev
```

Open [localhost:4327](http://localhost:4327). The portfolio runs independently of the featured apps.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with Oxlint. |
| `npm run build` | Generate the production site in `dist/`. |
| `npm run preview` | Serve the latest build at [localhost:4328](http://localhost:4328). |

## Update the site

- Edit [content.js](src/data/content.js) for profile details, skills, projects and credentials.
- Keep [project screenshots](public/projects/) and the [résumé PDF](public/Ranbeer_Kamlapure_Resume.pdf) in `public/`.
- Change the page order in [App.jsx](src/App.jsx), the visual styles in [index.css](src/index.css) and the animations in [timelines.js](src/motion/timelines.js).

Vercel builds the site from the repository root using `npm run build` and serves `dist/`. The [portfolio-v2 directory](portfolio-v2/README.md) contains an earlier design experiment with its own entry point.

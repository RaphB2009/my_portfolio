# Raphael Bamijuwa-Ejuetueyin – Software Engineer Portfolio

## About the Project

This is the personal portfolio website for **Raphael Bamijuwa-Ejuetueyin**, a Junior Software Developer, Web Developer, and Mobile Application Developer based in Ogun State, Nigeria.

The site is built as a single-page application using **React 18** and **Vite 6** (migrated from the original vanilla HTML/CSS/JS version). It showcases Raphael's skills, featured projects, experience timeline, testimonials, downloadable CV, and a working EmailJS contact form.

## What's Included

- **Navbar** — fixed responsive navigation bar with active-section highlighting, smooth scrolling, and mobile hamburger menu.
- **Hero section** — introduction with typed-text role animation, key stats, portrait photo, and direct **Download CV** button (`Raphael_Bamijuwa_Ejuetueyin_CV.pdf`).
- **About section** — personal bio, availability status, location, email, and portrait photo.
- **Skills section** — animated proficiency bars for frontend and backend skills, plus a tools tag cloud.
- **Featured Projects section** — filterable project cards (`All`, `Web`, `Mobile`) with detail modals, custom cover imagery, GitHub links to [RaphB2009](https://github.com/RaphB2009), and bundled **Live Demo** pages for the web projects:
  - **Dart Calculator Application** (`Dart`) — [unicalc_app](https://github.com/RaphB2009/unicalc_app)
  - **CLTVRE — Where the Culture** (`HTML, CSS, JavaScript`) — [CLTVRE](https://github.com/RaphB2009/CLTVRE)
  - **Maison Timeless Luxury** (`HTML, CSS, JavaScript`) — [maison](https://github.com/RaphB2009/maison)
  - **Fine Dining Restaurant** (`HTML, CSS, JavaScript`) — [fine-dining-restaurant](https://github.com/RaphB2009/fine-dining-restaurant)
  - **Fast Bite — Food Delivered Fast** (`HTML, CSS, JavaScript`) — [fast_bite](https://github.com/RaphB2009/fast_bite)
  - **Emily Carter — Creative Design** (`HTML, CSS, JavaScript`) — [emily-s_profile](https://github.com/RaphB2009/emily-s_profile)
- **Experience timeline** — career milestones timeline.
- **Testimonials** — client reviews referencing Raphael.
- **Contact section** — interactive contact form powered by **EmailJS** alongside email, phone, LinkedIn, and GitHub links.
- **Footer & Back-to-Top button** — quick navigation links and smooth scroll-to-top button.

## Tech Stack

| Layer      | Technology |
|------------|------------|
| Framework  | React 18 |
| Build Tool | Vite 6 |
| Styling    | Custom CSS3 (dark theme with cyan accents) |
| Email      | EmailJS (`@emailjs/browser`) |
| Fonts      | Google Fonts (Poppins, Inter) |

## File Structure

```text
my_portfolio/
├── README.md
└── portfolio-react/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   └── demos/                  # Static live demos for the 5 web projects
    │       ├── cltvre/
    │       ├── maison/
    │       ├── fine-dining-restaurant/
    │       ├── fast-bite/
    │       └── emily-carter/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── assets/
        │   ├── formal_portrait.jpg
        │   ├── Raphael_Bamijuwa_Ejuetueyin_CV.pdf
        │   ├── project-calculator.jpg
        │   ├── project-cltvre.jpg
        │   ├── project-maison.jpg
        │   ├── project-fine-dining.jpg
        │   ├── project-fast-bite.jpg
        │   └── project-emily.jpg
        └── components/
            ├── Navbar.jsx
            ├── Hero.jsx
            ├── About.jsx
            ├── Skills.jsx
            ├── Projects.jsx
            ├── Timeline.jsx
            ├── Testimonials.jsx
            ├── Contact.jsx
            ├── Footer.jsx
            ├── BackToTop.jsx
            └── useReveal.js
```

## Running the Project

```bash
cd portfolio-react
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

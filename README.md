# RUHUL AMIN MOLLA | RM DIGITAL SERVICE

Official personal brand & portfolio web application for **Ruhul Amin Molla** (**RM Digital Service**), built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React `^19.3.1` & React DOM `^19.3.1`
- **Routing:** React Router DOM `^7.18.7`
- **Styling:** Tailwind CSS `^4.3.5` (`@tailwindcss/vite`)
- **Build Tool:** Vite `^8.4.0`
- **Language:** TypeScript `^7.0.2`
- **Icons:** Lucide React `^1.82.0`
- **Linter:** Oxlint `^1.95.0`

## Features

- **Multi-Page Portfolio:** Dedicated views for Home, About, Biography & Timeline, All Information, Education, Skills, Services, Projects, Experience, Achievements, Gallery, Blog, Social Media, Contact, and CV.
- **Live Theme & Color Customizer:** Dark/Light mode toggle, selectable background styles (`obsidian`, `pure-black`, `slate`), 10 built-in accent color palettes, and custom hex color support persisted in `localStorage`.
- **Admin Dashboard:** Protected routes (`/admin/login`, `/admin`, `/admin/dashboard`) to manage portfolio content, theme settings, contact messages, and JSON backup export/import.
- **SEO & Metadata:** Open Graph tags, Twitter cards, JSON-LD `Person` structured data, `robots.txt`, and `sitemap.xml`.

## Routes

| Path | Description |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/biography` | Biography & Timeline |
| `/all-information` | Personal Information |
| `/education` | Education |
| `/skills` | Skills |
| `/services` | Services |
| `/projects` | Projects |
| `/experience` | Experience |
| `/achievements` | Achievements |
| `/gallery` | Gallery |
| `/blog` | Blog |
| `/social-media` | Social Media |
| `/contact` | Contact |
| `/cv` | Curriculum Vitae |
| `/admin/login` | Admin Login |
| `/admin`, `/admin/dashboard` | Protected Admin Dashboard |

## Project Structure

```text
ruhulaminlifestyle/
├── public/
│   ├── images/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── logo.png
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   └── PortfolioUI.tsx
│   ├── context/
│   │   └── PortfolioContext.tsx
│   ├── data/
│   │   └── defaultData.ts
│   ├── pages/
│   │   ├── AdminDashboard.tsx
│   │   └── PublicPages.tsx
│   ├── utils/
│   │   └── theme.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .oxlintrc.json
```

## Getting Started

### Prerequisites

- Node.js (v20.19+ or v22.12+ recommended)
- npm

### Installation & Development

```bash
git clone https://github.com/ruhulantigravity-tech/ruhulaminlifestyle.git
cd ruhulaminlifestyle
npm install
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |

## Repository

- GitHub: [https://github.com/ruhulantigravity-tech/ruhulaminlifestyle](https://github.com/ruhulantigravity-tech/ruhulaminlifestyle)

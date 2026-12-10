<div align="center">

<h1 align="center">
  <img src="public/portfolio.svg" alt="logo" width="60" align="absmiddle">
  Portfolio
</h1>

<p>A personal portfolio built with React, Vite, and TypeScript, with pages for projects, open source work, blog posts, and contact details.</p>

<p>
  <a href="https://sameer-khan.xyz">Live site</a> ·
  <a href="#features">Features</a> ·
  <a href="#local-development">Local development</a> ·
  <a href="#deployment">Deployment</a>
</p>

![React](https://img.shields.io/badge/React-19-20232a?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-0f172a?logo=tailwindcss)

</div>

---

![Portfolio screenshot 1](public/images/overview/overview1.png)

<details>
<summary>More screenshots</summary>

![Portfolio screenshot 2](public/images/overview/overview2.png)
![Portfolio screenshot 3](public/images/overview/overview3.png)
![Portfolio screenshot 4](public/images/overview/overview4.png)
![Portfolio screenshot 5](public/images/overview/overview5.png)
![Portfolio screenshot 6](public/images/overview/overview6.png)
![Portfolio screenshot 7](public/images/overview/overview7.png)

</details>

## Features

- **Navbar:** Floating frosted-glass bar with dashed borders and a pill-shaped menu on mobile. The name is set in Amsterdam Handwriting.
- **GitHub activity:** Contribution graph for the last year and up to six repositories, ranked by stars among the 20 most recently pushed. Forks and archived repositories are excluded.
- **Content pages:** List and detail pages for projects, open source work, and blog posts.
- **Markdown blog:** Posts are written in Markdown, with GitHub Flavored Markdown support.
- **Themes:** System, light, and dark modes.
- **Motion:** Fade-in sections and smooth scrolling.

## Tech Stack

| Area                | Tools                               |
| :------------------ | :---------------------------------- |
| Frontend            | React 19, TypeScript, Vite          |
| Styling             | Tailwind CSS 4, shadcn/ui           |
| Animation           | Motion, Lenis                       |
| Routing             | React Router                        |
| Content             | react-markdown, remark-gfm          |
| Backend and hosting | Vercel Serverless Functions, Vercel |

## How GitHub Data Is Loaded

The browser requests `/api/github?username=<name>`. The function in `api/github.ts` then fetches:

1. Contribution data from [github-contributions-api.jogruber.de](https://github-contributions-api.jogruber.de).
2. Repository data from the GitHub REST API, using `GITHUB_TOKEN` if it is set.

The token stays on the server. Successful responses are cached for one hour on Vercel to reduce upstream requests.

## Local Development

### Prerequisites

- Node.js and npm
- Vercel CLI, for the GitHub activity API: `npm install -g vercel`

### Installation

```bash
git clone https://github.com/sam-k99/Portfolio-M.git
cd Portfolio-M
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
GITHUB_TOKEN=your_github_personal_access_token
```

| Variable       | Required | Description                                                          |
| :------------- | :------- | :------------------------------------------------------------------- |
| `GITHUB_TOKEN` | No       | Raises the GitHub REST API limit from 60 to 5,000 requests per hour. |

### Running the Application

Start the frontend:

```bash
npm run dev
```

In a second terminal, start the API:

```bash
vercel dev --listen 3000
```

Open `http://localhost:5173`. Vite forwards `/api` requests to port 3000. Without the API server, GitHub activity does not load.

### Scripts

| Command           | Action                              |
| :---------------- | :---------------------------------- |
| `npm run dev`     | Start the development server        |
| `npm run build`   | Type-check and build for production |
| `npm run preview` | Preview the production build        |
| `npm run lint`    | Run ESLint                          |

## Project Structure

```
├── api/                 # Serverless function for GitHub data
├── public/              # Images, fonts, icons, resume PDFs
├── src/
│   ├── components/      # UI components
│   ├── data/            # Projects, blog posts, tech, social links
│   ├── features/        # Theme toggle
│   ├── lib/             # Utilities
│   ├── pages/           # Route pages
│   ├── providers/       # Theme provider
│   └── index.css        # Global styles and Tailwind configuration
├── vercel.json          # Rewrites for API and client-side routes
└── vite.config.ts       # Vite and API proxy configuration
```

## Deployment

1. Push the code to GitHub.
2. Import the repository into Vercel, which detects Vite automatically.
3. Optionally, add `GITHUB_TOKEN` in the project's environment variables.
4. Deploy. Vercel builds the frontend and the function in `api/`.

---

###### Credit: [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio)

<div align="center">
  <sub>
    Thanks for stopping by. <img src="https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Animals/Bear.png" alt="Bear" width="30" height="30" />
  </sub>
</div>

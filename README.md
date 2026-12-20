# Swanand Hirve — Portfolio

A responsive, multi-page portfolio for Swanand Hirve. It includes resume-based About, Experience, Projects, and Skills pages, plus a page describing freelance services. The home page also contains the selectors required for the freeCodeCamp Personal Portfolio project.

## Run locally

From the `backend` directory:

```powershell
npm install
npm start
```

Open [http://localhost:5000](http://localhost:5000). Express serves the home page and clean routes:

- `/about`
- `/experience`
- `/projects`
- `/skills`
- `/freelancing`

The `.html` pages in `frontend` can also be hosted as a static site.

## Deploy to GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the static `frontend` directory whenever a commit is pushed to `main`.

1. In the repository settings, open **Pages** and set the build and deployment source to **GitHub Actions**.
2. Push the `main` branch or run **Deploy portfolio to GitHub Pages** from the Actions tab.
3. After the workflow succeeds, visit `https://swanandhirve.github.io/portfolio/`.

GitHub Pages hosts the static pages only; it does not run the Express server or its clean routes. The navigation uses `.html` links so it works on the static site. Use a Node.js host if the Express endpoints are needed.

## Public assets

The root `.gitignore` allowlists the two project illustrations and `frontend/images/Swanand.pdf`. Other files in that folder are intentionally excluded. The Express server also returns 404 for image paths outside that allowlist.

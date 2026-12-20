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

## Public assets

The root `.gitignore` allowlists the two project illustrations and `frontend/images/Swanand.pdf`. Other files in that folder are intentionally excluded. The Express server also returns 404 for image paths outside that allowlist.

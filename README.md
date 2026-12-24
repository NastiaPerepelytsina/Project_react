# IT Academy

Responsive IT Academy website built with React, Vite, and React Router.

## "Running locally Requires Node.js 20 or later." 
Requires Node.js 20 or later.

npm ci
npm run dev
To test the production build locally:

npm run build
npm run preview
Deploying to GitHub Pages
In your repository, go to Settings → Pages and select "GitHub Actions" under the "Build and deployment" section. Then, push your project to the `master` branch. The workflow defined in `.github/workflows/deploy.yml` will build the site and deploy it to GitHub Pages.

The workflow automatically sets the base path based on the repository name (including its original casing). For a user site (e.g., `username.github.io`), change the path to `/` in the "Set Pages base path" step within the `.github/workflows/deploy.yml` file.

Internal navigation uses hash-based routing, which ensures that pages can be accessed via direct links and refreshed without triggering 404 errors on GitHub Pages.

# IT Academy

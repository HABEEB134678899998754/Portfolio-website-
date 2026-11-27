# Portfolio-website-
# Portfolio: setup guide

## Folder structure
```
portfolio/
├── index.html     page structure + text (search "REPLACE")
├── style.css      colours, fonts, layout (tokens at the top)
├── script.js      skills, projects, theme, menu, form (DATA section at the top)
├── 404.html       "page not found" page
├── favicon.svg    browser tab icon
└── assets/        create this: cv.pdf and project screenshots
```

## Run locally
Double-click `index.html`, or for a proper local server (VS Code): install "Live Server", right-click `index.html` → Open with Live Server. Or run `python3 -m http.server 8000` in the folder and open http://localhost:8000.

## Make it yours
1. Search all files for `Your Name`, `your-username`, `you@example.com` and `REPLACE`.
2. Put your CV at `assets/cv.pdf`.
3. Colours: edit the variables at the top of `style.css`.

## Add a project
Open `script.js`, copy one object inside `PROJECTS`, paste it after a comma, and edit: `title`, `category` (`data`, `web` or `ai`), `image` (e.g. `assets/mydash.png`; leave `""` for a placeholder), `desc`, `tech`, `features`, `github`, `demo` (delete a link to hide its button), and `details` (the case-study text). Save and refresh. Only write results you can prove.

## Contact form
It currently opens the visitor's email app (works anywhere, no server). To receive messages directly, create a free Formspree form, then replace the `location.href = ...` line in `script.js` with a `fetch("https://formspree.io/f/YOUR_ID", {method:"POST", body:d})` call.

## Connect to GitHub
1. Create a repo on github.com named `your-username.github.io` (empty, public).
2. In the portfolio folder:
```
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/your-username/your-username.github.io.git
git push -u origin main
```

## Deploy online (free)
- **GitHub Pages:** repo → Settings → Pages → Deploy from branch → `main` / root. Live at `https://your-username.github.io` in a minute or two. GitHub serves `404.html` automatically.
- **Netlify:** drag the folder onto app.netlify.com/drop, or connect the repo.
- **Vercel:** import the repo, framework "Other", deploy.
After deploying, update the `<title>` and meta tags in `index.html`.

# Portfolio Starter (Plain HTML/CSS)

This is a minimal, responsive portfolio scaffold you can host on Netlify or GitHub Pages. It includes:

- index.html — hero + featured projects
- projects.html, about.html, contact.html
- css/styles.css — responsive styles and components
- js/main.js — small UI helpers
- assets/ — put screenshots, favicon, and images here

How to use
1. Replace "Your Name", bios, project text, images in `assets/`, and social links.
2. Add `resume.pdf` to the repo root if you want the resume download link to work.
3. Update links to your live demos and GitHub repos in the project cards.

Deploy with Netlify (quick)
1. Zip the project folder (ensure index.html is at the top level).
2. Go to https://app.netlify.com/drop and drag the folder or zip on the page.
3. Netlify publishes the site instantly and gives a subdomain you can rename.

Recommended: GitHub + Netlify (continuous deploy)
1. Create a GitHub repo (e.g., BillHood/BasicWebSite) and push the folder.
2. In Netlify, choose New site → Import from Git → connect your repo.
3. Build command: (leave empty for plain HTML) Publish directory: .
4. Netlify will auto-deploy on each git push.

Optional enhancements
- Add Netlify Forms or Formspree for a contact form.
- Convert to MD-driven pages with an SSG (Astro, Eleventy) if you want easy content editing.
- Add Open Graph tags and meta images for better sharing.

If you want, I can push these files into a new repo for you (attach resume.pdf if you want it added now) and connect Netlify.
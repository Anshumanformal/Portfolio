# Portfolio

[Website link](https://anshuman-ranjan-portfolio.netlify.app)

Personal portfolio site — plain HTML, CSS and vanilla JavaScript. No build step, no dependencies.

## Editing content

All content (about, experience, projects, skills, certifications, interests and contact details) lives in
[`assets/js/data.js`](assets/js/data.js). `index.html` and `assets/js/main.js` render every section from it,
so adding a project or role only needs a change in that file.

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Contact form

The contact form uses [Netlify Forms](https://docs.netlify.com/forms/setup/). Enable form detection under
**Site configuration → Forms** in Netlify; submissions then show up in the Netlify dashboard, where email
notifications can also be configured.

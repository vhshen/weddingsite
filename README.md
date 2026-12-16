# Wedding Website

Static site hosted on GitHub Pages. No build step: edit `index.html` / `style.css` and push to `main`.

## Editing
- Names, date, venues, schedule, hotel, FAQ: `index.html` (search for `Name`, `Month DD`, `Venue Name`).
- Countdown date: the `WEDDING` constant at the bottom of `index.html`.
- RSVP button: point the `#rsvp` link at your form (Google Forms, Tally, Zola, …).
- Colors/fonts: CSS variables at the top of `style.css`.

Preview locally:

```bash
python3 -m http.server 8000
```

## Hosting
- Repo **Settings → Pages**: Deploy from branch `main`, folder `/ (root)`.
- Custom domain: set in **Settings → Pages → Custom domain** (this commits a `CNAME` file; keep it).
- DNS: apex A records → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`; `www` CNAME → `vhshen.github.io`.
- Enable **Enforce HTTPS** once the certificate is issued.

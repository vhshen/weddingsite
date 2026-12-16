# Wedding Website

Static site hosted on GitHub Pages. No build step: edit `index.html` / `style.css` and push to `main`.

## Editing
- Content: `index.html` (names, date, location, and the "Enter Your Details" form).
- Password: the `PASSWORD` constant near the bottom of `index.html` (plain text, not real security).
- Form submissions go to a Google Sheet via the Apps Script in `apps-script/Code.gs`. Set `FORM_ENDPOINT` near the bottom of `index.html` to the script's web app URL (ends in `/exec`). After editing the script, publish it with Deploy → Manage deployments → Edit → Version: New version (the URL stays the same).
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

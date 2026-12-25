# Custom domain checklist

This project is ready for a custom domain, but no domain name has been entered yet.

1. Buy the domain from a registrar of your choice.
2. In GitHub, open the repository's **Settings → Pages → Custom domain** and enter the preferred hostname (for example `www.example.com`).
3. Follow GitHub's current DNS instructions for that exact hostname. A `www` hostname normally uses a `CNAME` record; an apex domain normally uses `A`, `ALIAS` or `ANAME` records depending on the DNS provider.
4. Wait for DNS validation, then enable **Enforce HTTPS** when available.

Official reference: https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages

Do not create a `CNAME` file with a guessed domain. Add the real domain only after it has been purchased and configured in GitHub Pages.

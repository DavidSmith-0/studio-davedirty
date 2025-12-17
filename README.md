# Studio DaveDirty

Professional web services for local businesses.

## Live Site
🌐 [studio.davedirty.com](https://studio.davedirty.com)

## Services

- **Launch Kit** ($2,500) - Complete online presence in 2 weeks
- **Automation Sprint** ($1,500/workflow) - Eliminate repetitive tasks
- **AI Front Desk** ($3,500 + $250/mo) - 24/7 AI-powered customer service
- **Security Baseline** ($1,200) - Protect your business
- **Monthly Care Plan** ($400/mo) - Ongoing support

## Tech Stack

- Static HTML/CSS/JS for lightning-fast performance
- GitHub Pages hosting (free)
- Formspree for lead capture
- Custom domain via Route 53

## Deployment

This site deploys automatically via GitHub Pages when you push to `main`.

### Setup Steps

1. Create repo on GitHub
2. Enable GitHub Pages in Settings → Pages → Source: main branch
3. Add custom domain: `studio.davedirty.com`
4. Set up DNS CNAME record pointing to `yourusername.github.io`
5. Sign up at formspree.io and replace `YOUR_FORM_ID` in script.js

## Local Development

Just open `index.html` in a browser, or use a local server:

```bash
python -m http.server 8000
# Then visit http://localhost:8000
```

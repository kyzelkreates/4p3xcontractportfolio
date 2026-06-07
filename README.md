# 4P3X Verse™ Hire / Contract Portfolio

**Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™**

This is the job/contract-ready version of the 4P3X Verse™ portfolio. It presents the same deployed ecosystem for employers, contract clients, technical reviewers, innovation teams, grant partners and investors.

---

## Main Positioning

The portfolio shows Ciaran / Kyzel Kreates™ as an **AI-assisted product builder** with live deployed proof: modular software architecture, refactored product variants, dashboards, PWAs, AI agent concepts, documentation, grant/investor/business pages, and backend-ready demo/live pathways.

---

## Included Files

| File | Purpose |
|------|---------|
| `index.html` | Complete futuristic portfolio site — all 12 sections |
| `styles.css` | Full responsive futuristic styling — premium AI dashboard look |
| `app.js` | Project cards, lead capture, AI guide answers, PWA install logic |
| `manifest.webmanifest` | Installable PWA manifest |
| `sw.js` | Service worker with cache-first offline support |
| `offline.html` | Offline fallback page |
| `assets/4p3x-landscape-logo.png` | Official landscape logo (hero + footer) |
| `assets/4p3x-square-logo.png` | Official square logo (favicon + PWA icon + agents) |
| `api/textbee-lead.js` | Safe Vercel serverless route stub for TextBee notification |
| `4p3x-verse-job-info-pack.json` | Downloadable portfolio info pack |
| `4p3x-verse-investor-info-pack.json` | Investor-facing info pack |

---

## Sections

1. Home / Hero
2. About Ciaran / Founder Story
3. Why Hire / Contract Me
4. Skills Demonstrated
5. Proof of Work / Timeline (V1.0 → V6.0)
6. Live Deployed Projects (11 products)
7. Build Workflow
8. AI Agents (3-agent layer)
9. Contact / Work Enquiry
10. Admin / Setup
11. Install Portfolio PWA
12. Footer / Security / Safety Notes

---

## Security — 4P3X API Config Guard™

**Never place the following in frontend code, README examples, screenshots or browser storage:**
- GitHub tokens
- TextBee API keys
- OpenAI / Groq / Anthropic API keys
- Supabase service-role keys or database URLs
- JWT secrets or webhook secrets
- Any backend-only credentials

### TextBee Setup (Vercel serverless only)

Add these as Vercel environment variables (never in code):

```
TEXTBEE_API_KEY=your_textbee_api_key_here
TEXTBEE_DEVICE_ID=your_textbee_device_id_here
TEXTBEE_RECIPIENT_PHONE=your_recipient_phone_here
```

The serverless route is at `/api/textbee-lead.js`. The frontend calls `/api/textbee-lead` and gracefully ignores errors if not configured (demo mode).

---

## Deployment

### Option A — Vercel (recommended)
1. Push this folder to a GitHub repository.
2. Import the repo at vercel.com.
3. No build step required — static HTML/CSS/JS.
4. Add TextBee environment variables in Vercel dashboard if desired.

### Option B — Netlify
1. Drag and drop this folder onto netlify.com/drop.
2. For TextBee: use Netlify Functions (adapt `api/textbee-lead.js` as a Netlify Function).

### Option C — Any static host
1. Upload all files preserving the folder structure.
2. Ensure `assets/` folder is included.
3. TextBee notifications are unavailable without a serverless function runtime.

---

## Validation Checklist

- [ ] `index.html` opens correctly
- [ ] Landscape logo renders in hero and footer
- [ ] Square logo renders in topbar, PWA preview and agent cards
- [ ] Navigation works on desktop and mobile (320px → 1920px)
- [ ] Mobile menu opens and closes correctly
- [ ] All timeline links (V1.0–V6.0) open in new tabs
- [ ] All 11 project cards show and open live URLs
- [ ] Contact form saves locally and shows confirmation
- [ ] Admin lead inbox displays and exports leads
- [ ] Clear leads works with confirmation
- [ ] PWA install button present
- [ ] `manifest.webmanifest` loads (check browser DevTools → Application)
- [ ] Service worker registers (check browser DevTools → Application → Service Workers)
- [ ] Offline page shows when disconnected after first load
- [ ] No secrets in any public file
- [ ] `api/textbee-lead.js` contains no hardcoded keys

---

## Known Limitations

- TextBee live notification requires Vercel/serverless runtime — not available on pure static hosts without adaptation.
- PWA `beforeinstallprompt` is browser-discretionary — users may need to install via browser menu.
- Agent chat answers are pre-defined quick responses (not a live LLM call) — no API key required.
- Lead data in demo mode is browser-local only and lost if user clears storage.

---

*4P3X Verse™ — Powered by 4P3X Intelligent AI™ — Created by Kyzel Kreates™*

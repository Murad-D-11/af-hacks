# TradePass

Helps internationally trained tradespeople get licensed in Ontario. Former employers abroad confirm the facts on recorded video, in their own language and on their own schedule, and TradePass packages that into an evidence file.

[Portfolio write-up](https://dashdamirovmurad.com/projects.html#trade_pass) · [Devpost](https://devpost.com/software/tradepass-3nr1es) · [Demo video](https://vimeo.com/1230687991) · [Setup and full documentation](tradepass/README.md)

![The contractor dashboard, with fictional demo workers](docs/tradepass-dashboard.jpg)

## How it works

1. The worker describes their work history aloud in Turkish; it is recorded in English and labelled as a **claim**.
2. The contractor sends a one-time verification link to a former employer.
3. The employer fills in dates, hours, role and duties, without seeing what the worker claimed.
4. A voice agent reads back only the employer's own answers on camera and has each one confirmed.
5. TradePass bundles the video, a two-language transcript, an audit trail and draft forms.

Skilled Trades Ontario still makes every decision.

## Quick start

```bash
cd tradepass
cp .env.example .env.local    # simulated mode is the default and uses no API credits
npm install
npx tsx scripts/seed.ts
npm run dev
```

Then open <http://localhost:3000>.

## Repository layout

| Path | Contents |
|---|---|
| `tradepass/` | The app (Next.js 14, TypeScript, Tailwind CSS, ElevenLabs) |
| `spike/` | An early experiment |
| `docs/` | ElevenLabs agent configuration |

This is a hackathon prototype, not production software. All demo data is fictional.

## Team

TradePass was built at **AF Hacks: Growing Canada** (Ascendance Foundry × Waterloo Venture Group, September 2026), where it placed in the top 5 of 42 teams. We split the work in half:

- **Murad ([Murad-D-11](https://github.com/Murad-D-11)):** the employer verification side. ElevenLabs agent setup, the employer verification link and form, the recorded webcam interview, and the evidence package and PDFs.
- **Abdullah Bakuvi ([A-bakuvi](https://github.com/A-bakuvi)):** the app foundation and the worker side. Project scaffolding, data model and store, seed data and API routes, the worker voice intake and claim parsing, the worker dashboard (verified hours, 309A skill-set coverage, blockers) and sending verification requests.

Built with AI-assisted development (Claude Code). The app itself lives in [`tradepass/`](tradepass/); see its README for setup and the demo script.

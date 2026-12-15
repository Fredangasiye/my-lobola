# My Lobola

A free, mobile-first guide for South African lobola talks.

- **Estimate**: answer six quick questions and get a respectful starting range in cattle and rand, with the cow value set by you.
- **Ask Uncle Wisdom**: an AI elder that answers lobola questions. If the AI is unavailable, built-in answers keep it working.
- **Learn**: the steps, the names in each culture, tips for the day and the other costs to plan for.

The estimate is a guide for preparation, not a rule. Every family decides for itself.

## Run it

```bash
npm install
npm run dev      # front end on http://localhost:5173
npm test         # estimate and Uncle Wisdom tests
npm run build    # production build into dist/
```

## Settings (Vercel environment variables)

| Name | Needed | What it does |
| --- | --- | --- |
| `OPENROUTER_API_KEY` | Optional | Turns on AI answers for Uncle Wisdom. Without it, built-in answers are used. |
| `OPENROUTER_MODEL` | Optional | OpenRouter model id. Default `mistralai/mistral-7b-instruct`. |
| `SITE_URL` | Optional | Full site address for share previews. Vercel's production address is used if unset. |

Keys stay on the server in `api/`. Never put them in `client/` or commit a `.env` file.

## Layout

- `client/` React + Tailwind front end (Vite)
- `api/` Vercel functions: `uncle-wisdom.js`, `health.js`
- `tests/` Node tests

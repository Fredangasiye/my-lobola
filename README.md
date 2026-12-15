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

Uncle Wisdom uses the first free AI service that has a key, in this order. One is enough.

| Name | What it does |
| --- | --- |
| `GROQ_API_KEY` | Free key from console.groq.com (no card). Recommended. Tries `openai/gpt-oss-120b`, then other free Groq models; set `GROQ_MODEL` to force one. |
| `GEMINI_API_KEY` | Free key from aistudio.google.com. Model: `GEMINI_MODEL`, default `gemini-flash-lite-latest`. |
| `OPENROUTER_API_KEY` | OpenRouter key; free models allow about 50 questions a day. Model: `OPENROUTER_MODEL`, default `meta-llama/llama-3.3-70b-instruct:free`. |
| `SITE_URL` | Optional full site address for share previews. |

With no working key, Uncle Wisdom answers from built-in replies. `/api/health` shows which services have a key set (names only).
Keys stay on the server in `api/`. Never put them in `client/` or commit a `.env` file.

## Layout

- `client/` React + Tailwind front end (Vite)
- `api/` Vercel functions: `uncle-wisdom.js`, `health.js`
- `tests/` Node tests

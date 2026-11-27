# portfolio — сайт-портфолио

Общие правила инфраструктуры — в корневом `/home/alvik/AGENTS.md`.

- React 18 + Vite; `npm run build` = `vite build` + prerender (`scripts/prerender.mjs`, puppeteer) → `dist`; nginx root (`portfolio.tiinservice.online`, :8447).
- `/api/contact` → `127.0.0.1:8000/api/web/contact`, `/upload-screenshots` → 301 на `uploads.tiinservice.online`.

# Valtiovarainministeriö-simulaattori

Selainpeli: tee Suomen budjetti valtiovarainministeriön omilla luvuilla.

- `public/index.html` – peli (ulkoasu, velkalaskuri, logiikka)
- `public/data.js` – kortit, lähteet, apurit, välikohtaukset, päällekkäisyydet
- `wrangler.jsonc` – Cloudflare Workers, staattiset tiedostot kansiosta `public/`

Julkaisu: `npx wrangler deploy` tai Cloudflaren Git-kytkentä (Workers Builds) haarasta `main`.

Luvut: VM:n meno- ja rakennekartoitus (julkaisuja 2026:44), Verokartoitus 2026 (2026:48), talousarvioesitys 2027. Peli ei ole valtiovarainministeriön tuottama.

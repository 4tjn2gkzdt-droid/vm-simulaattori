# Valtiovarainministerisimulaattori

**Pelaa:** https://vm-simulaattori.fym5tctscr-1d5.workers.dev

Selainpeli, jossa teet Suomen valtion budjetin valtiovarainministeriön omilla luvuilla ja näet, mihin velka päätyy. Peliä ei voi voittaa. Sen tarkoitus on näyttää, millaisia valintoja budjetti vaatii ja mitä niistä seuraa. Lopuksi pelaaja saa jaettavan raportin "Minun valintani valtiovarainministerinä".

Kieliversiot: suomi, ruotsi (*Finansministersimulatorn*) ja englanti (*Finance Minister Simulator*).

Sisarpeli: [Turun pormestarisimulaattori](https://github.com/4tjn2gkzdt-droid/turku-pormestarisimulaattori).

> **Miksi osoite on niin kummallinen?** Peli on harrastusprojekti, eikä sillä ole rahoitusta. Se pyörii Cloudflaren ilmaisella palvelulla, jonka antama osoite on muotoa `*.workers.dev`. Osoite on aito ja turvallinen. Pelillä ei ole vielä omaa verkkotunnusta, koska siitä pitäisi maksaa.

## Toimittajille ja muille käyttäjille

Peli on avointa lähdekoodia. Sitä saa käyttää, upottaa juttuun, kopioida ja kehittää eteenpäin vapaasti, kunhan lähde mainitaan.

- **Ohjelmakoodi:** MIT-lisenssi (`LICENSE`)
- **Tekstit, kuvat ja animaatiot:** CC BY 4.0 (`LICENSE-SISALTO.md`)
- **Lähdemerkintä esimerkiksi:** *Peli: Samuli Pasanen, CC BY 4.0*

### Upotuskoodi

Liitä tämä verkkojutun HTML-lohkoon:

```html
<iframe
  src="https://vm-simulaattori.fym5tctscr-1d5.workers.dev/"
  title="Valtiovarainministerisimulaattori"
  style="width:100%;height:85vh;min-height:640px;border:0;border-radius:8px"
  loading="lazy"
  allow="clipboard-write"
  referrerpolicy="no-referrer"></iframe>
<p style="font-size:13px">Peli: Samuli Pasanen, CC BY 4.0 ·
  <a href="https://vm-simulaattori.fym5tctscr-1d5.workers.dev/" target="_blank" rel="noopener">Avaa koko näytölle</a></p>
```

Peli toimii myös puhelimessa. Jos sivustonne julkaisujärjestelmä ei salli upotuksia, pelkkä linkki riittää.

### Oma kopio omalle palvelimelle

Peli on pelkkiä staattisia tiedostoja kansiossa `public/`. Mikä tahansa verkkopalvelin kelpaa.

```bash
git clone https://github.com/4tjn2gkzdt-droid/vm-simulaattori
cd vm-simulaattori/public
python3 -m http.server 8000      # avaa http://localhost:8000
```

Cloudflaren kautta julkaiseminen: `npx wrangler deploy`. Poista ensin `wrangler.jsonc`:stä `d1_databases`-lohko tai vaihda siihen oma tietokanta. Ilman tietokantaa peli toimii, mutta kävijälaskuri ei.

## Luvut ja lähteet

Jokaisessa pelin kortissa näkyy, mistä luku tulee ja kuinka varma se on:

| Merkintä | Merkitys | Kortteja |
|---|---|---|
| Budjettiluku | suoraan talousarviosta tai pelaajan valitsema summa | 4 |
| Staattinen arvio | VM:n arvio ilman käyttäytymisvaikutuksia | 27 |
| Epävarma arvio | arvio, joka nojaa käyttäytymisen muutoksiin tai pelin omaan laskelmaan | 31 |

Kaikilla 62 kortilla on lähdemerkintä. 54 kortin luku on VM:n oma, 5 kortin luku on pelin laskelma VM:n luvuista ja 3 kortin summan valitsee pelaaja.

Pääaineistot:

- VM: Julkisen talouden meno- ja rakennekartoitus, julkaisuja 2026:44 (26.10.2026) ja sen Excel-liite
- VM: Verokartoitus 2026, julkaisuja 2026:48
- Valtion talousarvioesitys 2027 ja 2026
- VM: Julkisen talouden suunnitelma 2027–2030 / kehysehdotus 26.2.2026
- VM: Taloudellinen katsaus, syksy 2026; VM:n virkapuheenvuoro 2026
- Eduskunnan tietopalvelun SISU-laskelmat (tulonjakovaikutukset)

Velkalaskurin toiminta, kalibrointi ja rajoitukset on selitetty tiedostossa **[MENETELMAT.md](MENETELMAT.md)**.

Peli ei ole valtiovarainministeriön tuottama eikä ota kantaa siihen, mitä pitäisi valita. Apurihahmot ovat keksittyjä.

## Kävijälaskuri

Pieni Worker (`src/index.js`) laskee, montako kertaa peli avataan, aloitetaan ja pelataan loppuun. Tallentuu vain päivä, tapahtuman nimi ja lukumäärä. Laskuri ei käytä evästeitä eikä tallenna IP-osoitteita tai selaintietoja. Yhteenvedon näkee osoitteesta [`/api/stats`](https://vm-simulaattori.fym5tctscr-1d5.workers.dev/api/stats).

## Tiedostot

- `public/index.html` – peli: ulkoasu, velkalaskuri (`/*MODEL*/`-lohko), logiikka ja raportti
- `public/data.js` – aiheet, kortit, lähteet, apurit, välikohtaukset, päällekkäisyydet ja kauhuskenaariot
- `public/i18n.js`, `public/i18n-content.js` – ruotsin- ja englanninkieliset käännökset (avaimena suomenkielinen teksti)
- `tr/` – käännöserien työtiedostot
- `src/index.js` – Worker: staattiset tiedostot ja kävijälaskuri
- `wrangler.jsonc` – Cloudflare Workers -asetukset

## Kehittäminen

Korjaukset, lähdehuomiot ja uudet ideat ovat tervetulleita issueina tai pull requesteina. Jos löydät luvun, joka ei vastaa lähdettä, kerro sivunumero tai taulukko, niin se korjataan.

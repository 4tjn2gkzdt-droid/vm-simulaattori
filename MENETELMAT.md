# Laskentamenetelmät: Valtiovarainministerisimulaattori

Tämä tiedosto kertoo, miten pelin velkakäyrä lasketaan, mihin se on kalibroitu ja mitä se jättää huomiotta. Koodi on tiedostossa `public/index.html`, lohkossa `/*MODEL*/ … /*END*/`. Kaikki summat ovat miljoonia euroja.

## 1. Lähtötaso 2027

| Suure | Arvo | Lähde |
|---|---|---|
| Valtionvelka 2027 | 213 mrd € | talousarvioesitys 2027 |
| Nimellinen BKT 2027 | 304 mrd € | talousarvioesitys 2027 / VM:n ennuste |
| Velkasuhde 2027 | 70,1 % | edellisistä laskettu |
| Budjettitalouden menot / tulot | 92,5 / 80,2 mrd € | talousarvioesitys 2027 |
| Nettolainanotto 2027 | 12,3 mrd € | talousarvioesitys 2027 |
| Korkomenot 2027 | 4,4 mrd € | talousarvioesitys 2027 |

## 2. Velkalaskuri vuosille 2028–2037

Peli laskee jokaiselle vuodelle:

```
BKT(t)        = BKT(t-1) × (1 + reaalikasvu + inflaatio 2 %)
perusalijäämä = (pd(t) − 0,4 × BKT-poikkeama) × BKT(t) − pelaajan toimien vaikutus(t)
korkomenot    = keskikorko(t) × velka(t-1)
alijäämä      = perusalijäämä + korkomenot
velka(t)      = velka(t-1) + alijäämä
```

**Perusalijäämä** `pd(t)` (osuus BKT:sta) on valittu niin, että ilman pelaajan toimia käyrä toistaa VM:n kehysehdotuksen (26.2.2026): 2,6 % (2027), 3,35 % (2028), 3,24 % (2029) ja 3,0 % (2030→).

**Keskikorko** on 2,1 % vuonna 2027. Se nousee 2,18 %:sta (2028) 0,12 prosenttiyksikköä vuodessa enintään 3,0 %:iin. Velka uusiutuu vähitellen, joten pelaajan säätämä korkotason muutos siirtyy keskikorkoon tasaisesti kuuden vuoden aikana.

**Talouskasvu.** Perusurassa reaalikasvu on 1,5 % ja inflaatio 2 % (VM:n keskipitkän aikavälin arvio). Jos pelaaja säätää kasvua, BKT poikkeaa perusurasta. Silloin perusalijäämä muuttuu 0,4 % BKT:sta jokaista BKT-tason prosentin poikkeamaa kohden. Kerroin 0,4 on pelin oma karkea oletus siitä, miten verotulot ja menot reagoivat suhdanteeseen.

**Pelaajan toimet** alkavat vuonna 2028. Ne kasvavat lineaarisesti ensimmäisen vuoden vaikutuksesta täyteen vaikutukseen vuoteen 2031 mennessä. Sen jälkeen ne kasvavat nimellisen BKT:n tahtia.

**Rahastosäästöt.** Työeläkkeiden ja ansiosidonnaisen työttömyysturvan leikkaukset kerryttävät rahastoja, eivät valtion budjettia. Siksi ne eivät pienennä velkaa, ellei pelaaja valitse kanavointia (vakuutusmaksun alennus ja vastaava veronkorotus), jonka VM mainitsee erillistä päätöstä vaativana keinona.

## 3. Kalibroinnin tarkistus

Laskuri ajettiin ilman pelaajan toimia oletusarvoilla (kasvu 1,5 %, korkomuutos 0):

| Vuosi | Velka, mrd € | Velka / BKT | Korkomenot, mrd € | Alijäämä, mrd € | Vertailu |
|---|---|---|---|---|---|
| 2027 | 213,0 | 70,1 % | 4,40 | 12,3 | TAE 2027 |
| 2028 | 228,2 | 72,5 % | 4,64 | 15,2 | VM: korot 4,65; velka yli 225 mrd |
| 2029 | 244,0 | 74,9 % | 5,25 | 15,8 | VM: korot 5,24 |
| 2030 | 260,0 | 77,1 % | 5,90 | 16,0 | VM: korot 5,91, alijäämä n. 16,0, velka n. 260 mrd |
| 2031 | 277,1 | 79,4 % | 6,60 | 17,1 | pelin jatke |
| 2034 | 335,4 | 86,7 % | 9,13 | 20,7 | pelin jatke |
| 2037 | 404,9 | 94,4 % | 11,42 | 24,3 | pelin jatke |

Vuodet 2027–2030 vastaavat VM:n kehysehdotusta 0,1 mrd euron tarkkuudella. Vuodesta 2031 eteenpäin käyrä on pelin oma jatke, ei VM:n ennuste.

Huom: velka tarkoittaa tässä **valtionvelkaa**. Julkisyhteisöjen velka (EU:n määritelmä, johon kuuluvat myös kunnat, hyvinvointialueet ja rahastot) on eri luku. VM:n ennusteessa se on noin 99 % BKT:sta vuonna 2030.

## 4. Mitä laskuri ei huomioi

- Luvut ovat pääosin VM:n **staattisia** arvioita. Toimien vaikutusta työllisyyteen ja kokonaiskysyntään ei ole laskettu velkakäyrään. VM:n työllisyysarviot näytetään erikseen, ja VM pitää niitä itse suuntaa-antavina.
- VM:n mukaan toimien vaikutuksia **ei voi suoraan laskea yhteen**, koska osa toimista on päällekkäisiä. Peli merkitsee tunnetut päällekkäisyydet, mutta ei pysty poistamaan niitä kaikkia.
- Epävarmuus kasvaa ajan myötä. Siksi käyrässä on levenevä haarukka.
- Kauhuskenaariot ovat pelin omia havainnollistuksia, eivät ennusteita.

## 5. Lukujen tarkistus 3.12.2026

- Kaikilla 62 kortilla on lähdemerkintä ja varmuusluokka.
- Menokorttien luvut on tarkistettu meno- ja rakennekartoituksen Excel-liitteestä.
- Laskurin perusura toistaa kehysehdotuksen luvut (taulukko yllä).
- Ulkoinen tarkistus: VM:n mukaan valtionvelka oli vuoden 2025 lopussa noin 188 mrd € (noin 67 % BKT:sta) ja ylittää 225 mrd € vuonna 2028. Laskurin arvot sopivat tähän.
- **Avoin huomio:** valtioneuvoston tiedotteessa (1.9.2026) vuoden 2027 alijäämäksi kerrotaan 12,4 mrd € ja ministerin budjettiehdotuksessa korkomenoiksi 4,3 mrd €. Pelissä luvut ovat 12,3 mrd € (nettolainanotto) ja 4,4 mrd €. Ero johtuu todennäköisesti siitä, että alijäämä ja nettolainanotto ovat eri käsitteitä, ja ministerin ehdotus täsmentyi hallituksen esitykseen. Ero on alle 0,1 prosenttia BKT:sta, eikä se muuta pelin johtopäätöksiä.

## Koko budjetti -näkymä

- **Momenttien luvut:** talousarvioesityksen 2027 avoin data (budjetti.vm.fi, ladattu 3.12.2026). 520 momenttia, tiedosto `public/budget.js`.
- **Päätös- ja selvitysosat:** haettu 3.12.2026 budjetti.vm.fi:n talousarvioesityksen sivuilta kaikille 429 menomomentille, tiedosto `public/budget-text.js`. Tekstit ovat lähteen sanamuodossa ja vain suomeksi. Tulomomenttien tekstejä ei ole haettu.
- **Korttien linkit momentteihin:** 46 kortilla on linkki momenttiin, johon valinta kohdistuu. Lapsilisän, takuueläkkeen, opintorahan ja maatalouden kansallisen CAP-rahoituksen kytkennät on tarkistettu päätösosista, muut momentin nimestä. Sote-palveluja koskevat kortit osoittavat hyvinvointialueiden yleiskatteiseen rahoitukseen, mikä on pelin oma tulkinta.
- Aineisto on hallituksen esitys. Eduskunnan tekemät muutokset eivät ole mukana.

## Tuloveron kolme ryhmää

Tulovero valitaan kolmessa ryhmässä: kaikki, pieni- ja keskituloiset sekä suurituloiset. Jokaisesta voi valita yhden vaihtoehdon, ja ryhmät lasketaan yhteen. Luvut on laskettu lähteissä erikseen, joten yhdistelmän todellinen tuotto voi poiketa summasta. Pieni- ja keskituloisten kevennys (−600 milj. €) on pelin oma laskelma: se olettaa, että vuoden 2026 työtulovähennyksen korotuksen toistaminen maksaa saman verran kuin alkuperäinen korotus talousarvioesityksen 2026 mukaan. Kevennystä vain suurituloisille ei ole, koska sille ei ole lähdelukua.

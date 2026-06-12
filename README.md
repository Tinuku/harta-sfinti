# Harta Sfinților din România / Map of Romania's Saints

Hartă interactivă cu sfinții canonizați de Biserica Ortodoxă Română — inclusiv cei 16 mărturisitori canonizați în 2025 (centenarul Patriarhiei) și cele 16 sfinte femei (2025–2026).

## Cum o deschizi / How to open
Dă dublu-click pe `index.html`. Atât. Funcționează direct din browser, fără server.

## Funcții / Features
- **82 de sfinți** cu biografii și curiozități în română și engleză (buton EN/RO)
- **Iconițe-portret** încărcate automat de pe Wikipedia (cu fallback la monogramă colorată dacă nu există poză)
- **Grupare în bule numerotate** când mai mulți sfinți sunt în același loc (ex. Văratec, Tismana, Alba Iulia)
- **Căutare** fără diacritice + **filtre** pe categorii (mucenici, ierarhi, cuvioși, mărturisitori, voievozi)
- Include deja sfinți din Republica Moldova și Serbia — gata de extins spre țările vecine

## Cum adaugi un sfânt / How to add a saint
Deschide `data/saints.js` și copiază orice bloc `{ ... }`. Câmpuri:

| câmp | descriere |
|---|---|
| `id` | identificator unic, fără spații |
| `wiki` | titlul articolului de pe ro.wikipedia.org (pentru poză automată) sau `null` |
| `lat`, `lng` | coordonate (click-dreapta în Google Maps → copiezi coordonatele) |
| `cat` | `martyr` / `hierarch` / `venerable` / `confessor` / `royal` |
| `feast` | `[zi, lună]`, ex. `[14, 10]` = 14 octombrie, sau `null` |
| `canon` | anul canonizării sau `null` |
| `name`, `place`, `bio` | obiecte cu `ro` și `en` |
| `facts` | liste de curiozități, `ro` și `en` |

Dacă doi sfinți au același loc, decalează puțin coordonatele (±0.001) — harta îi grupează oricum într-o bulă.

## Cum o publici pe site-ul tău / Hosting
Totul e static (HTML + JS), deci merge oriunde:
- **GitHub Pages** (gratuit): creează un repo, urcă fișierele, Settings → Pages → activează. Site-ul apare la `numele-tau.github.io/repo`.
- **Netlify / Vercel** (gratuit): tragi folderul în fereastra lor de deploy.
- **Hosting propriu**: copiezi `index.html` și folderul `data/` în rădăcina site-ului.

## Surse & credite
- Date: Tomosul Sinodal din 4 februarie 2025 (basilica.ro), hotărârile Sfântului Sinod BOR, sinaxare.
- Hartă: [OpenStreetMap](https://www.openstreetmap.org/copyright) prin [Leaflet](https://leafletjs.com).
- Portrete: încărcate la rulare de pe Wikipedia (licențe libere; verifică licența fiecărei imagini dacă vrei să le folosești în alt scop).

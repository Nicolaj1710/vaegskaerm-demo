# Vægskærm til Home Assistant

En hel forside til en fast skærm på væggen: ur, vejr, lys, porte, kameraer, elbil, elpris, hvidevarer, airfryer og ventilation. Alt ligger i ét kort. Du skriver dine egne enheder i en kort opsætning, og de dele, du ikke har, bliver bare ikke vist.

![Forsiden](forside.jpg)

Prøv den først med opdigtede data: https://nicolaj1710.github.io/vaegskaerm-demo/

## Filerne

| Fil | Hvad den er |
| --- | --- |
| `vaegskaerm.js` | Selve kortet. Den skal ikke rettes. |
| `eksempel.yaml` | Opsætningen, som du retter til dine egne enheder. |
| `ENHEDER.md` | Alle de enheder, hver del kan bruge, og hvad de skal vise. |

## Sådan kommer du i gang

1. **Læg filen ind.** Kopiér `vaegskaerm.js` til mappen `config/www` i Home Assistant, fx med File editor eller Samba. Findes mappen `www` ikke, så opret den og genstart Home Assistant.
2. **Fortæl Home Assistant om den.** Gå til Indstillinger → Betjeningspaneler → de tre prikker øverst til højre → Ressourcer → Tilføj ressource. Skriv `/local/vaegskaerm.js`, og vælg JavaScript-modul.
3. **Lav et nyt betjeningspanel.** Indstillinger → Betjeningspaneler → Tilføj betjeningspanel → Nyt tomt betjeningspanel. Åbn det bagefter.
4. **Sæt opsætningen ind.** Tryk på blyanten → de tre prikker → Tekstbaseret redigering. Slet det, der står, og indsæt indholdet af `eksempel.yaml`.
5. **Ret navnene til dine egne enheder**, og slet de dele, du ikke har. Dine enheder står under Indstillinger → Værktøjer → Tilstande (hedder Udviklerværktøjer i ældre udgaver).
6. **Gem, og genindlæs siden** med Ctrl+F5.

Start gerne småt. Denne opsætning er nok til at se, at det virker:

```yaml
views:
  - title: Vægskærm
    type: panel
    cards:
      - type: custom:vaegskaerm-kort
        vejr: weather.forecast_home
        rum:
          - navn: Stuen
            lys: [light.stue_loft]
        stroem:
          pris: sensor.elpris
```

Home Assistant gemmer ikke kommentarerne (`#`) i opsætningen, så behold `eksempel.yaml` på din computer.

## Godt at vide

- **Porte:** Et tryk på en port åbner eller lukker den med det samme, uden at spørge. Sæt kun porte på, hvis det er i orden, hvor skærmen hænger. Hold fingeren på flisen for at se detaljer uden at røre porten.
- **Lys:** Et tryk på et rum slukker alt, hvis noget er tændt, og tænder ellers alt. Sluk alt lys gælder kun de lys, der står under `rum`.
- **Elpris:** Virker med Strømligning, Energi Data Service og Nord Pool fra HACS, fordi de har alle dagens priser som attribut. Den indbyggede Nord Pool-integration har ikke priserne som attribut, så dér mangler grafen.
- **Vinduerne** åbner, når du trykker på bilen, hvidevarerne eller Ventilation. De har også en adresse, fx `#bil`, `#ovn` og `#ventilation`, som du kan bruge i dine egne automatiseringer.
- **Hvidevarer** er bygget til Home Connect Local (Bosch og Siemens). Andre mærker melder andre ord og virker derfor ikke uden videre.
- **Ladeplanen** i bilvinduet viser en plan, du selv laver i Home Assistant. Kortet regner den ikke ud. Formatet står i `ENHEDER.md`. Uden en plan viser vinduet bare elpriserne.
- **Kort:** Åbner du sidste tur i bilvinduet, hentes kortet fra OpenStreetMap. Vil du have turen tegnet langs vejene, så skriv `vejruter: true` under `bil`. Så sendes turens start og slut og hullerne i sporet til en offentlig rutetjeneste. Det er slået fra som standard.
- **Skærmen:** Lavet til 1920 × 1080, og tilpasser sig ned til en tablet på tværs. Den er ikke lavet til en telefon.
- **Topbjælken** fra Home Assistant kan skjules med et kiosk-tillæg, fx Kiosk Mode fra HACS. Kortet fylder selv resten.

## Hvis noget ikke virker

- **"Konfigurationsfejl" eller et tomt kort:** Ressourcen er ikke indlæst. Tjek, at `http://din-adresse:8123/local/vaegskaerm.js` viser kode i browseren, og genindlæs med Ctrl+F5.
- **"Ingen data" eller en streg:** Navnet på enheden passer ikke. Slå det op under Værktøjer → Tilstande.
- **Du har lagt en ny udgave ind, men ser den gamle:** Ret ressourcen til `/local/vaegskaerm.js?v=2`, og tæl op næste gang.

## Om

Afprøvet i Home Assistant 2026.12.3 med Chrome. Der følger ingen garanti eller support med.

Du må gerne bruge og ændre koden. Den er lavet sammen med Claude (AI).

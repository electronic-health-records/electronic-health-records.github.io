# Status

Byggstatus, granskningsstatus och projektsiffror.

En ögonblicksbild från 23 december 2026. Den aktuella versionen är den genererade [implementeringsstatusen](https://github.com/electronic-health-records/electronic-health-records/blob/main/spec/14-implementation-status.md), och [ändringsloggen](https://github.com/electronic-health-records/electronic-health-records/blob/main/CHANGELOG.md) anger vad varje ändring inte gjorde eller verifierade.

## Sammanfattning

Projektet är en stomme. Det finns kod för posterna under ”Byggt” på [funktionssidan](@/funktioner/). Det mesta av den kliniska journalen är ännu inte byggt.

## Säkerhet och granskning

- Ingen klinisk säkerhetsansvarig är utsedd ännu, så **ingen risk har godkänts eller stängts**.
- Tabellerna för roller och behörigheter är ett första utkast och har inte granskats kliniskt.
- Ingen kliniker, jurist eller dataskyddsombud har granskat specifikationerna.
- Översättningar är maskinskrivna tills en talare har granskat dem.
- [Riskloggen](https://github.com/electronic-health-records/electronic-health-records/blob/main/governance/clinical-safety/hazard-log.csv) är offentlig.

## Siffror

Räknat från källträdet. Testsiffrorna räknar skrivna tester, inte tester som går igenom i en viss körning.

| Uppgift | Värde |
|---|---|
| Tjänstens version | 0.3.0 |
| Matcharens version | 0.10.1 |
| Användargränssnittets version | 0.3.0 |
| Databasmigreringar | 61 |
| Routeregistreringar | 174 |
| Tjänstetester | 1412, plus 386 som kräver en databas |
| Matchartester | 159 |
| Enhetstester för användargränssnittet | 705 |
| End-to-end-tester för användargränssnittet | 224 |
| Uppgifter klara | 338 |
| Uppgifter öppna | 620 |

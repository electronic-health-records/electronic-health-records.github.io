# Status

Byggestatus, gennemgangsstatus og projekttal.

Et øjebliksbillede fra 23. december 2026. Den aktuelle version er den genererede [implementeringsstatus](https://github.com/electronic-health-records/electronic-health-records/blob/main/spec/14-implementation-status.md), og [ændringsloggen](https://github.com/electronic-health-records/electronic-health-records/blob/main/CHANGELOG.md) angiver, hvad hver ændring ikke gjorde eller verificerede.

## Oversigt

Projektet er et skelet. Der findes kode til punkterne under „Bygget” på [funktionssiden](@/funktioner/). Det meste af den kliniske journal er endnu ikke bygget.

## Sikkerhed og gennemgang

- Der er endnu ikke udpeget nogen klinisk sikkerhedsansvarlig, så **ingen risiko er blevet accepteret eller lukket**.
- Tabellerne over roller og tilladelser er et første udkast og er ikke gennemgået klinisk.
- Ingen kliniker, jurist eller databeskyttelsesrådgiver har gennemgået specifikationerne.
- Oversættelser er maskinskrevne, indtil en taler har gennemgået dem.
- [Risikologgen](https://github.com/electronic-health-records/electronic-health-records/blob/main/governance/clinical-safety/hazard-log.csv) er offentlig.

## Tal

Talt fra kildetræet. Testtallene tæller skrevne tests, ikke tests, der består i en given kørsel.

| Oplysning | Værdi |
|---|---|
| Tjenestens version | 0.3.0 |
| Matcherens version | 0.10.2 |
| Brugergrænsefladens version | 0.3.0 |
| Databasemigreringer | 61 |
| Routeregistreringer | 174 |
| Tjenestetests | 1412 og desuden 386, der kræver en database |
| Matchertests | 159 |
| Enhedstests af brugergrænsefladen | 705 |
| End-to-end-tests af brugergrænsefladen | 224 |
| Opgaver udført | 338 |
| Opgaver åbne | 632 |

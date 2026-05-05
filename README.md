# Proiectul 3 - Filtrarea Inregistrarilor

Aplicatie web front-end pentru filtrarea unui set de angajati. Datele pot fi cautate dupa nume/prenume, filtrate dupa pozitie si dupa vechime de minimum 6 luni. Suporta incarcare de date dintr-un fisier JSON local folosind FileReader API.

## Rulare

Deschide `index.html` in browser (Chrome/Firefox). Nu este necesar server.

## Functionalitati

- Cautare case-insensitive dupa `firstName` sau `lastName`
- Filtrare dupa pozitie (dropdown generat din date)
- Filtrare dupa angajati vechi 6+ luni
- Incarcare fisier JSON local (`employees.json` pentru test)
- Interfata responsive cu Flexbox

## Testare automata (Puppeteer)

Instaleaza dependintele si ruleaza testul:

```powershell
npm install
npm test
```

# GEMINI.md: come si lavora su BlogCesaris

Leggi tutto questo file prima di ogni richiesta. Vale solo per questo progetto e prevale su `DESIGN.md` e `.agy/rules/`.

## 0. Regole che non si rompono mai
1. Non inventare articoli, autori, date, foto, contatti, numeri, recensioni o fatti sulla scuola. Se manca un dato, chiedilo.
2. Non modificare `titolo`, `autore`, `data`, `estratto`, `contenuto` in `js/articles-data.js` senza richiesta esplicita.
3. Non fare commit, push o pubblicazione se l'utente non lo dice.
4. Fai solo ciò che è stato chiesto. Se noti altro, segnalalo in una riga e non toccarlo.
5. Se l'utente chiede un audit o un piano, non modificare file finché non dà l'ok.
6. Non scrivere "testato" o "funziona" se non hai eseguito il controllo. Scrivi "non verificato".
7. Non rispondere "fatto" prima di aver riletto il diff.

## 1. Il progetto
- Giornale scolastico dell'IIS "A. Cesaris", Casalpusterlengo. Dominio: blogcesaris.it.
- Sito statico: HTML, CSS, JavaScript vanilla. Niente framework, librerie, CDN, build o font esterni.
- File: pagine `*.html` nella radice, `css/style.css`, `js/script.js`, `js/articles-data.js`, `assets/`.
- `_headers` contiene una CSP con `script-src 'self'; style-src 'self'`: vietati script e stili inline e risorse esterne. GitHub Pages ignora `_headers`, ma rispetta comunque la regola.
- Lingua del sito e delle risposte: italiano.

## 2. Procedura per ogni richiesta (nell'ordine)
1. Riscrivi in una frase che cosa ti è stato chiesto.
2. Apri i file coinvolti e leggili interi. Per lo stile leggi sempre `css/style.css`.
3. Cerca tutti i punti toccati (`grep` di classe, id, testo).
4. Se la modifica riguarda header o footer, applicala a TUTTE le pagine HTML, compresa `404.html`.
5. Fai la modifica più piccola che risolve il problema. Riusa le classi esistenti prima di crearne.
6. Esegui i controlli della sezione 9.
7. Rileggi `git diff`.
8. Rispondi come nella sezione 10.

## 3. Colori (solo queste variabili in `:root`)
| Variabile | Valore | Uso |
|---|---|---|
| `--navy` / `--ink` / `--dark` | `#162a60` | barra in alto, titoli, riquadro scuro |
| `--blue` | `#1b5893` | link e pulsanti |
| `--focus` | `#16487a` | hover del pulsante primario |
| `--gold` | `#f6c11f` | riga sotto il menu, pulsante sul fondo navy, focus su navy |
| `--text` | `#22293a` | testo |
| `--muted` | `#535d73` | testo secondario |
| `--paper` | `#f3f6fb` | sfondo pagina |
| `--parchment` | `#e6edf7` | sezioni alternate, footer |
| `--white` | `#fff` | schede |
| `--line` | `#cfdaea` | bordi |

- Sono i colori del logo. Non aggiungere altri colori. Niente nero puro.
- Il giallo non va usato per testo su fondo chiaro.
- Contrasto minimo del testo 4.5:1. Se cambi un colore, calcolalo.

## 4. Tipografia e forme
- Un solo font: `system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif`.
- Testo 17px, interlinea 1.47. Testo articolo 19px, interlinea 1.6.
- h1 `clamp(34px,5vw,48px)`, h2 `clamp(28px,4vw,40px)`, titolo scheda 21px (24px nell'elenco articoli). Peso 600.
- Pulsanti a pillola (`999px`), schede `18px`, immagini `8px`.
- Una sola ombra, solo sulle foto grandi: `var(--shadow)`.
- Nuove spaziature: 4, 8, 12, 16, 24, 32, 48, 64, 80px. (Il CSS attuale ha ancora valori fuori scala: non correggerli senza richiesta.)
- Area cliccabile dei comandi: almeno 44px.

## 5. Struttura delle pagine
Header (identico ovunque): barra navy, bordo inferiore giallo 3px, logo 24px + "BlogCesaris", voci: Articoli, Categorie, Chi siamo, Contatti, Diventa reporter. Sotto 700px: pulsante testuale "Menu" / "Chiudi". La voce attiva ha `aria-current="page"`.

Footer (identico ovunque): Linee guida, Codice deontologico, Privacy, Cookie, Termini di servizio, pulsante "Preferenze cookie" (`data-open-cookie-banner`), nome del giornale, email help@blogcesaris.it, sito della scuola.

Home, in quest'ordine:
1. Frase breve (`h1.lead`).
2. Ultimo articolo grande (`#feature`): titolo, estratto, autore e data, due pulsanti, foto.
3. "Gli altri articoli" su fondo `.parchment`: 3 articoli in elenco (`.list#latest`).
4. "Argomenti": pulsanti delle categorie con almeno un articolo.
5. Riquadro `.dark`: invito a diventare reporter.

Archivio: ricerca, filtro categoria, conteggio, elenco `.list#articlesGrid`.

**Gli articoli vanno uno per riga. Mai 3 schede affiancate.** Sopra i 700px: foto 320px a sinistra, testo a destra. Sotto: foto sopra, testo sotto. La griglia `.grid` resta solo per Categorie e Contatti.

Pagine di testo: `.container.narrow.prose` (692px), allineate a sinistra.

## 6. Cosa NON fare (segnali di sito generato)
Gradienti (anche sul testo), emoji, font Inter o Space Grotesk, serif corsivo nei titoli, card con bordo colorato a sinistra, glassmorphism, glow, grana, dark mode, tre box con icone, pillole tipo "Nuovo" sopra il titolo, etichette maiuscole sopra i titoli, icone decorative, librerie di componenti, animazioni allo scroll, GSAP, trattini lunghi, frecce nei pulsanti, separatori "·" tra autore e data.

Parole vietate nei testi nuovi: eccellenza, innovativo, leader, soluzioni, esperienza unica, nel mondo di oggi, community.

Testi: frasi corte, concrete, chi fa cosa, dove, quando. Ai pulsanti dai il nome dell'azione ("Leggi l'articolo", "Invia un'email").

## 7. JavaScript
- Tutto in un IIFE con `"use strict"`, dentro `js/script.js`. Ogni funzione `init...` esce subito se manca il suo elemento.
- Inserisci testo in `innerHTML` solo passando da `esc()`.
- Date con `formatDate()` (it-IT). Articoli ordinati dal più recente.
- La ricerca usa `plain()` (ignora maiuscole e accenti) su titolo, estratto, autore, categoria, contenuto.
- Foto di un articolo: nella pagina articolo ha didascalia "Immagine illustrativa".

Nuovo articolo: solo con testo e foto forniti dall'utente. Campi: `id` (minuscole e trattini), `titolo`, `categoria` (uno `slug` esistente), `autore`, `data` (AAAA-MM-GG), `tempoLettura`, `estratto`, `immagine`, `immagineAlt`, `contenuto` (array di paragrafi). Aggiungi l'URL a `sitemap.xml`. Foto: JPEG, lato lungo max 1600px, qualità 78.

## 8. Cookie
- Il sito non ha profilazione né statistiche. Si salva solo `blogcesaris_cookie_consent` (`accepted` o `rejected`) in `localStorage`, con `try/catch`.
- "Rifiuta" e "Accetta" identici per aspetto. Con una scelta già fatta compaiono la scelta attuale e "Chiudi senza cambiare".
- Il footer riapre il riquadro. La Cookie Policy mostra la scelta in `[data-cookie-status]`.
- Il riquadro non deve coprire il footer (`padding-bottom` sul body).
- Se si aggiunge un servizio esterno o di statistiche, FERMATI e avvisa: servono consenso e testi legali aggiornati.

## 9. Controlli obbligatori
Avvia `python3 -m http.server 8000` e controlla:
- [ ] 375, 768, 1280px: home, archivio, un articolo, privacy, cookie. Nessuno scroll orizzontale (`document.documentElement.scrollWidth <= innerWidth`).
- [ ] Console senza errori, nessun file 404.
- [ ] Menu mobile: apre, chiude, `Esc`.
- [ ] Ricerca "attualita" e filtro categoria.
- [ ] Cookie: rifiuta, ricarica (non ricompare), riapri dal footer, accetta, controlla la Cookie Policy.
- [ ] Tastiera: il focus si vede.
- [ ] `prefers-reduced-motion`: nessuna transizione.
- [ ] Senza JavaScript: annota cosa sparisce.

Limite noto: senza JavaScript gli articoli non compaiono. Non dire che è risolto finché non sono scritti nell'HTML.

## 10. Come rispondere
- Massimo circa 10 righe, italiano semplice.
- Prima cosa è cambiato, poi cosa hai controllato davvero, poi cosa resta aperto.
- Elenca i file modificati. Niente complimenti e niente promesse.

## 11. Problemi aperti (non risolverli senza richiesta)
- Le foto sembrano generate con IA: servono foto vere con i consensi.
- Il primo articolo dice "Venerdì 4 novembre", ma il 4 novembre 2026 è mercoledì.
- La privacy indica l'Istituto come titolare: va confermato con la scuola.
- Spaziature e dimensioni del testo non sono ancora tutte in variabili.

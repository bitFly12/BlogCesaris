/* ================================================
   BlogCesaris - Archivio Articoli (Frontend statico)
   Aggiungi qui gli articoli pubblicati dalla redazione.
   Nessun backend o database richiesto.

   Struttura di ogni articolo:
   {
     id: "titolo-breve-articolo",
     titolo: "Titolo dell'articolo",
     categoria: "Attualità",
     autore: "Nome Cognome",
     data: "2026-12-21",
     tempoLettura: "3 min",
     estratto: "Riassunto breve di 1-2 righe.",
     immagine: "assets/immagine-articolo.webp", // opzionale
     immagineAlt: "Descrizione della foto",
     contenuto: [
       "Primo paragrafo dell'articolo.",
       "Secondo paragrafo dell'articolo."
     ]
   }
   ================================================ */

window.BLOG_CATEGORIES = [
    {
        slug: "Scuola",
        titolo: "Scuola",
        descrizione: "Iniziative, progetti didattici, assemblee e aggiornamenti dell'Istituto Cesaris."
    },
    {
        slug: "Attualità",
        titolo: "Attualità",
        descrizione: "Notizie dalla scuola, da Casalpusterlengo e dal territorio."
    },
    {
        slug: "Cultura",
        titolo: "Cultura",
        descrizione: "Libri, cinema, musica ed eventi culturali raccontati dagli studenti."
    },
    {
        slug: "Sport",
        titolo: "Sport",
        descrizione: "Tornei scolastici, risultati e interviste agli studenti atleti."
    },
    {
        slug: "Tecnologia",
        titolo: "Tecnologia",
        descrizione: "Guide pratiche, progetti informatici e temi digitali."
    },
    {
        slug: "Opinioni",
        titolo: "Opinioni",
        descrizione: "Riflessioni e articoli di commento della redazione."
    }
];

window.BLOG_ARTICLES = [
    {
        id: "benvenuti-sul-nuovo-blogcesaris",
        titolo: "Benvenuti sul nuovo BlogCesaris: il giornale cambia casa e si rinnova",
        categoria: "Scuola",
        autore: "Redazione BlogCesaris",
        data: "2025-12-21",
        tempoLettura: "2 min",
        estratto: "Il giornale scolastico dell'Istituto Cesaris di Casalpusterlengo si sposta su blogcesaris.it con una versione statica più leggera, leggibile da telefono e senza account obbligatori.",
        immagine: "",
        immagineAlt: "",
        contenuto: [
            "Da oggi il giornale scolastico dell'Istituto Cesaris è online sul nuovo dominio blogcesaris.it. Il sito è stato riprogettato con l'obiettivo di offrire una lettura semplice, ordinata e rapida su qualsiasi dispositivo, soprattutto da smartphone.",
            "Abbiamo scelto una struttura statica senza registrazione obbligatoria, senza database esterni e senza cookie di profilazione. Questo rende ogni pagina più veloce da caricare e riduce al minimo i dati trattati.",
            "Nella home trovi direttamente gli articoli pubblicati dalla redazione. Tutte le altre sezioni, come le categorie, le informazioni sul progetto, le linee guida, il codice deontologico e i contatti, sono raccolte nel menu in alto.",
            "Se vuoi proporre un tema, segnalare una correzione o scrivere un pezzo per il giornale, puoi contattare la redazione all'indirizzo help@blogcesaris.it."
        ]
    },
    {
        id: "come-entrare-nella-redazione-blogcesaris",
        titolo: "Come entrare nella redazione di BlogCesaris e inviare il tuo primo articolo",
        categoria: "Attualità",
        autore: "Redazione BlogCesaris",
        data: "2025-12-20",
        tempoLettura: "3 min",
        estratto: "Guida pratica per gli studenti dell'Istituto Cesaris che vogliono collaborare al giornale scolastico: cosa serve, quali regole seguire e come candidarsi via email.",
        immagine: "",
        immagineAlt: "",
        contenuto: [
            "Partecipare al giornale scolastico significa raccontare ciò che succede all'Istituto Cesaris e a Casalpusterlengo con un linguaggio chiaro, verificato e rispettoso di tutti.",
            "Prima di inviare la tua candidatura è richiesta la lettura di due documenti brevi: le Linee guida della community e il Codice deontologico del reporter, entrambi raggiungibili dal menu del sito.",
            "I punti chiave sono semplici: verificare sempre le fonti, evitare plagio, non superare il 50% di contenuti generati con intelligenza artificiale, rispettare la privacy delle persone citate e scrivere in italiano diretto e comprensibile.",
            "Per candidarti invia un'email a help@blogcesaris.it indicando nome, cognome, classe, le categorie che ti interessano (ad esempio Scuola, Sport, Cultura, Tecnologia o Opinioni) e una breve idea per il tuo primo articolo.",
            "La redazione risponde dal lunedì al venerdì, dalle 08:00 alle 20:00."
        ]
    }
];

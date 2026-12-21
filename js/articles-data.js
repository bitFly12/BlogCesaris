/* ================================================
   BlogCesaris - Archivio Articoli (Frontend statico)
   Aggiungi qui gli articoli pubblicati dalla redazione.
   Nessun backend o database richiesto.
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
        id: "come-organizzare-lo-studio-tra-verifiche-e-laboratori",
        titolo: "Come organizzare lo studio tra verifiche e laboratori",
        categoria: "Scuola",
        autore: "Redazione BlogCesaris",
        data: "2025-10-14",
        tempoLettura: "3 min",
        estratto: "Tra interrogazioni, verifiche scritte e ore di laboratorio, arrivare a fine mese senza accumulare arretrati richiede un metodo semplice. Ecco alcune abitudini pratiche per gestire meglio il tempo all'Istituto Cesaris.",
        immagine: "assets/scuola-studio.jpg",
        immagineAlt: "Scrivania di studio con quaderni aperti, agenda settimanale e portatile vicino alla finestra",
        contenuto: [
            "Pianificare la settimana senza farsi travolgere. All'istituto tecnico il ritmo cambia spesso: ci sono giorni leggeri e giornate piene tra teoria, esercitazioni e consegne. Il modo più efficace per non perdere il filo è dedicare dieci minuti la domenica sera a segnare solo le scadenze reali della settimana.",
            "Non serve un calendario complicato: basta dividere i compiti in blocchi brevi, dando priorità a ciò che richiede più concentrazione, come un argomento di indirizzo o una relazione da consegnare.",
            "Il valore del lavoro in laboratorio. Molti concetti diventano chiari solo quando si passa dalla teoria alla pratica. Rivedere gli appunti subito dopo una lezione in aula o in laboratorio riduce il tempo necessario prima della verifica.",
            "Anche annotare gli errori più frequenti su un foglio dedicato aiuta a capire dove intervenire. Chiedere aiuto in tempo, confrontandosi con i compagni o facendo domande mirate in classe, evita di accumulare lacune."
        ]
    },
    {
        id: "pendolari-e-servizi-sul-territorio-cosa-serve-davvero",
        titolo: "Pendolari e servizi sul territorio: cosa serve davvero",
        categoria: "Attualità",
        autore: "Redazione BlogCesaris",
        data: "2025-11-18",
        tempoLettura: "3 min",
        estratto: "Ogni mattina centinaia di studenti e lavoratori si spostano tra i comuni della Bassa lodigiana per raggiungere scuola, lavoro e servizi. Un quadro concreto sulle esigenze quotidiane di chi vive il territorio.",
        immagine: "assets/attualita-pendolari.jpg",
        immagineAlt: "Banchina di una stazione ferroviaria regionale in una cittadina del nord Italia all'alba",
        contenuto: [
            "Spostamenti quotidiani e puntualità. Per chi frequenta le scuole superiori a Casalpusterlengo, la giornata inizia spesso molto prima del suono della campanella. Autobus, treni e coincidenze condizionano non solo l'orario di ingresso, ma anche la possibilità di fermarsi per attività pomeridiane.",
            "Spazi di studio e connessione. Negli ultimi anni è cresciuta l'attenzione verso luoghi accessibili dove fermarsi a studiare, lavorare su un computer o incontrarsi per un progetto di gruppo.",
            "Una rete di servizi affidabile, aule aperte e informazioni chiare sugli orari restano elementi decisivi per rendere più vivibili i paesi della zona. Informazione locale chiara e verificata, senza allarmismi, aiuta tutta la comunità."
        ]
    },
    {
        id: "leggere-il-territorio-tra-biblioteche-e-memorie-locali",
        titolo: "Leggere il territorio tra biblioteche e memorie locali",
        categoria: "Cultura",
        autore: "Redazione BlogCesaris",
        data: "2026-01-27",
        tempoLettura: "3 min",
        estratto: "La cultura non vive solo nei grandi musei o nei libri di testo: passa anche dalle biblioteche comunali, dalle storie di paese e dalle mostre aperte al pubblico. Un invito a riscoprire ciò che abbiamo vicino.",
        immagine: "assets/cultura-biblioteca.jpg",
        immagineAlt: "Interno di una biblioteca pubblica italiana con scaffali in legno e tavoli da lettura",
        contenuto: [
            "Le biblioteche come presidio quotidiano. Spesso si pensa alla biblioteca solo quando serve un volume per una ricerca, ma resta uno degli spazi più accessibili per studiare e scoprire temi nuovi.",
            "Storie di quartiere e memoria condivisa. Ogni comune conserva fotografie, documenti e racconti che spiegano come sono cambiate le abitudini nel tempo. Mettere in dialogo generazioni diverse dà senso anche alle materie scolastiche.",
            "Nuovi linguaggi per raccontare la cultura. Oggi la divulgazione passa anche da blog scolastici, podcast e brevi video documentari, a patto di mantenere cura nella ricerca e rispetto per il contesto."
        ]
    },
    {
        id: "sport-scolastico-perche-vale-quanto-una-competizione",
        titolo: "Sport scolastico: perché vale quanto una competizione",
        categoria: "Sport",
        autore: "Redazione BlogCesaris",
        data: "2026-03-09",
        tempoLettura: "3 min",
        estratto: "Tornei d'istituto, attività motoria e squadre locali offrono agli studenti una pausa necessaria dai banchi. Ecco cosa insegna davvero lo sport vissuto a scuola, al di là del risultato.",
        immagine: "assets/sport-palestra.jpg",
        immagineAlt: "Palestra scolastica luminosa con parquet, rete da pallavolo e canestro da basket",
        contenuto: [
            "Squadra, rispetto e gestione della pressione. Partecipare a un torneo tra classi o a un'attività sportiva scolastica mette alla prova la capacità di collaborare, ascoltare i compagni e accettare una sconfitta.",
            "Muoversi in una giornata sedentaria. Passare molte ore seduti tra lezioni e studio a casa pesa su attenzione e postura; anche poche sessioni settimanali aiutano a rientrare in classe con maggiore lucidità.",
            "Inclusione oltre il livello agonistico. Creare occasioni aperte a tutti valorizza l'impegno e rafforza il senso di appartenenza all'istituto."
        ]
    },
    {
        id: "intelligenza-artificiale-a-scuola-strumento-non-scorciatoia",
        titolo: "Intelligenza artificiale a scuola: strumento, non scorciatoia",
        categoria: "Tecnologia",
        autore: "Redazione BlogCesaris",
        data: "2026-04-22",
        tempoLettura: "3 min",
        estratto: "Gli strumenti di intelligenza artificiale sono ormai entrati nella routine di chi studia e programma. Capire dove aiutano davvero e dove rischiano di bloccare l'apprendimento è una competenza chiave.",
        immagine: "assets/tecnologia-ai-scuola.jpg",
        immagineAlt: "Postazione di laboratorio informatico con portatile che mostra codice sorgente e quaderno per appunti",
        contenuto: [
            "Cosa fa bene l'AI e dove sbaglia. Nel lavoro quotidiano, soprattutto in ambito informatico, l'AI può velocizzare la ricerca di sintassi, la rilettura di un testo o la generazione di esempi di partenza.",
            "Resta però soggetta a errori, imprecisioni e risposte inventate: senza controllo umano il rischio è copiare un bug o un concetto sbagliato.",
            "Leggere il codice prima di incollarlo e rispettare regole chiare di trasparenza restano fondamentali: l'obiettivo non è vietare la tecnologia, ma usarla con spirito critico."
        ]
    },
    {
        id: "diploma-e-primi-passi-costruire-esperienze-reali",
        titolo: "Diploma e primi passi: costruire esperienze reali",
        categoria: "Opinioni",
        autore: "Redazione BlogCesaris",
        data: "2026-05-15",
        tempoLettura: "3 min",
        estratto: "L'ultimo anno di superiori porta con sé domande su esame, università e lavoro. Puntare su piccoli progetti concreti può aiutare a chiarirsi le idee molto più delle teorie astratte.",
        immagine: "assets/opinioni-futuro.jpg",
        immagineAlt: "Scrivania minimalista vicino alla finestra con quaderno aperto, penna blu scuro e portatile chiuso",
        contenuto: [
            "Il valore di fare qualcosa di proprio. Studiare è indispensabile, ma spesso è solo mettendo le mani su un progetto reale che si capisce cosa piace davvero e come gestire imprevisti e scadenze.",
            "Non serve avere già tutto deciso. Provare, sbagliare in sicurezza e correggere la rotta fa parte della crescita, a patto di restare curiosi e costanti.",
            "Restare ancorati alla realtà. Costruire competenze solide passo dopo passo resta la strada più affidabile per il futuro."
        ]
    },
    {
        id: "benvenuti-sul-nuovo-blogcesaris-il-giornale-cambia-casa-e-si-rinnova",
        titolo: "Benvenuti sul nuovo BlogCesaris: il giornale cambia casa e si rinnova",
        categoria: "Scuola",
        autore: "Redazione BlogCesaris",
        data: "2026-10-12",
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
        data: "2025-09-18",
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
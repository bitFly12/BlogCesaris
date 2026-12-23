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
        id: "venerdi-nero-caloriferi-freddo-assenza",
        titolo: "Mercoledì 4 novembre: i caloriferi spenti, il caos delle comunicazioni e l’assenza confermata.",
        categoria: "Scuola",
        autore: "Luigi Pace",
        data: "2026-11-04",
        tempoLettura: "4 min",
        estratto: "Siamo entrati che si gelava, siamo usciti convinti di aver ragione, siamo finiti con l'assenza sul registro. Ecco cosa è successo davvero nella mattinata più fredda dell'anno.",
        contenuto: [
            "Ore 8:00. Entriamo in classe e subito si capisce che qualcosa non va. L’aria è gelida. I caloriferi sono freddi come pietra. Passiamo la prima ora a scrivere con i guanti, a tremare e a vedere le nostre esalazioni formare piccole nuvole nell’aria. Poi, una voce si diffonde come un’onda. «Il vicepreside ha detto che possiamo andare a casa». Il panico diventa gioia. Le parole volano, le persone corrono. Chi chiama i genitori, chi corre verso il cancello d’uscita. Ma le comunicazioni sono un disastro. I rappresentanti dicono una cosa, i bidelli un'altra. Tra una frase e l'altra, il caos cresce. Verso le 10:00, metà della scuola è già fuori. Tutti pronti per una giornata di vacanza che non avrebbero mai voluto.",
            "E poi arriva il colpo di scena. Quello che sembra uscito da un film horror. Mentre alcuni sono già in strada, altri restano a guardare. I caloriferi, dopo una mezz’oretta di silenzio, cominciano a borbottare. Poi, piano, si riscaldano. Le aule diventano tiepide. Eppure, proprio in quel momento, arriva la circolare ufficiale. Come una doccia gelata che ti ricorda che non è finita. Dice: «Le lezioni proseguono regolarmente».",
            "Ma chi è già a casa? Chi è salito sul treno? Chi ha preso il bus? Tutti. Perché, nonostante il freddo, nonostante il caos, sono stati messi in assenza. Nonostante i caloriferi fossero tornati a funzionare, nonostante fosse tornato il calore. I commenti nei gruppi classe sono furiosi. Si parla di gaffe, di gestione disastrosa, di trascuratezza. E alla fine, come sempre, a rimetterci siamo noi.",
            "La prossima volta, se vuoi andare a casa, aspetta di vedere i termosifoni fumare. Prima di andartene, aspetta di essere sicuro. Perché qui, a volte, il freddo non è solo una questione di temperatura. È un problema di comunicazione, di rispetto, di rispetto dei ragazzi."
        ]
    },
    {
        id: "odissea-trenord-pendolari-codogno-lodi",
        titolo: "La 7:42 non esiste: diario di un pendolare tra Codogno e Casale",
        categoria: "Attualità",
        autore: "Giacomo Bianchi",
        data: "2026-11-18",
        tempoLettura: "3 min",
        estratto: "Non è un treno, è un miraggio. Vi racconto cosa vuol dire essere un pendolare del Cesaris quando l'app di Trenord decide di giocare con i tuoi nervi.",
        contenuto: [
            "Casalpusterlengo, binario 1. L'alba è bellissima, ma se hai i piedi congelati e la prima ora c’è la verifica di meccanica, la poesia sparisce in fretta. La 7:42 è il treno della speranza. Se arriva, entri puntuale. Se sparisce, sei finito. Oggi l’app segnava ‘+5’. Poi ‘+10’. Poi, come per magia, è scomparsa dai monitor. Nessun annuncio, solo noi studenti che ci guardiamo con la faccia di chi sa già che dovrà correre dalla stazione alla scuola come se fossimo alle Olimpiadi, sperando che il prof di turno abbia pietà.",
            "La cosa più assurda? Vedere il treno che passa a tutta velocità senza fermarsi, mentre noi restiamo lì a chiederci perché abbiamo scelto una scuola così lontana da casa. Essere pendolari al Cesaris non è solo viaggiare, è una prova di resistenza psicologica."
        ]
    },
    {
        id: "laboratorio-informatica-cavi-connessione-saltata",
        titolo: "Giallo in Lab 4: microfoni in tilt e cavi misteriosamente scollegati",
        categoria: "Tecnologia",
        autore: "Gabriele Ximenes",
        data: "2026-11-25",
        tempoLettura: "3 min",
        estratto: "Un'assemblea importante, la voglia di discutere, ma la tecnologia ha giocato a nostro sfavore.",
        contenuto: [
            "Tutti aspettavano con un po' di entusiasmo l'assemblea, anche perché significava saltare un'ora di matematica. Quest'anno, però, c'era anche voglia di affrontare argomenti importanti e parlare di quello che non funziona nella nostra scuola.",
            "Peccato che la tecnologia non fosse proprio dalla nostra parte. Ogni volta che un rappresentante cercava di parlare di manutenzione o dei problemi dei laboratori, partiva un fischio assordante che copriva praticamente tutto. Alla fine, abbiamo passato metà del tempo a gridare «non si sente!» e l'altra metà a cercare di resistere al freddo dei gradoni.",
            "Nonostante i problemi tecnici, è stato bello vedere soprattutto i ragazzi di quinta impegnarsi per cercare di migliorare la scuola, anche pensando a chi la frequenterà nei prossimi anni. Forse non riusciremo a risolvere tutto in un solo giorno, ma almeno abbiamo dimostrato che al Cesaris non siamo qui soltanto per scaldare (e neanche troppo) i banchi."
        ]
    },
    {
        id: "intervallo-5-minuti-record-mondiale",
        titolo: "Intervallo di 5 minuti: il record mondiale di velocità del Cesaris",
        categoria: "Opinioni",
        autore: "Luca Sanseverino",
        data: "2026-12-18",
        tempoLettura: "1 min",
        estratto: "In altri posti lo chiamano riposo. Qui al Cesaris lo chiamano 'corsa contro il tempo'. Ecco perché 300 secondi non bastano neanche per sbadigliare.",
        contenuto: [
            "Cinque minuti, appena 300 secondi. Al Cesaris l'intervallo sembra più una gara contro il tempo che un momento per rilassarsi. Appena suona la campanella devi già organizzarti: bagno, macchinetta o due chiacchiere con gli amici. Fare tutte e tre le cose è praticamente impossibile, a meno che tu non voglia arrivare in ritardo alla lezione successiva.",
            "Il bello è che tra chiudere il libro, prepararsi e raggiungere il corridoio se ne vanno già un paio di minuti. E se poi la macchinetta decide di non accettare la moneta, puoi anche dire addio alla tua merenda.",
            "Cinque minuti non bastano nemmeno per staccare un attimo la testa, soprattutto dopo due ore di elettronica o sistemi. Altro che pausa! Forse l'obiettivo è allenarci a vivere sempre di corsa, oppure chi ha stabilito la durata dell'intervallo non ha mai provato a fare le scale del Cesaris con un panino in mano e il tempo contato."
        ]
    }
];

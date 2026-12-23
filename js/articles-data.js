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
        titolo: "Mercoledì 4 novembre: caloriferi spenti, caos comunicazioni e l'assenza confermata",
        categoria: "Scuola",
        autore: "Uno Studente del Cesaris",
        data: "2026-11-04",
        tempoLettura: "4 min",
        estratto: "Siamo entrati che si gelava, siamo usciti convinti di aver ragione, siamo finiti con l'assenza sul registro. Ecco cosa è successo davvero nella mattinata più fredda dell'anno.",
        immagine: "assets/caloriferi-freddo-scuola.jpeg",
        immagineAlt: "Studenti con giacca e cappuccio in classe, termometro che segna 12 gradi",
        contenuto: [
            "Ore 8:00. Entriamo in classe e sembra di stare in un freezer. I caloriferi sono freddi come il marmo. Dopo un'ora passata a scrivere con i guanti e a sbuffare nuvolette di vapore, la voce inizia a girare: 'Il vicepreside ha detto che possiamo andare a casa'. Il panico misto a gioia si diffonde nei corridoi.",
            "C'è chi chiama i genitori, chi corre verso il cancello. Le comunicazioni sono un disastro: i rappresentanti dicono una cosa, i bidelli un'altra. Verso le 10:00, metà scuola è fuori dal cancello, pronta a godersi un giorno di vacanza forzata. Ma poi, il colpo di scena degno di un film horror.",
            "Sotto gli occhi increduli di chi era rimasto, i caloriferi iniziano a borbottare. Mezz'ora dopo, le aule sono tiepide. La circolare ufficiale arriva come una doccia gelata (ironico, no?): 'Le lezioni proseguono regolarmente'. E chi è già sul treno o a casa? Assenza. Nonostante il freddo, nonostante il casino delle comunicazioni.",
            "È finita con i commenti furiosi sui gruppi classe e la sensazione che, alla fine, a rimetterci siamo sempre noi. La prossima volta, prima di uscire, aspetteremo di vedere i termosifoni fumare."
        ]
    },
    {
        id: "odissea-trenord-pendolari-codogno-lodi",
        titolo: "La 7:42 non esiste: diario di un pendolare tra Codogno e Casale",
        categoria: "Attualità",
        autore: "Un Pendolare disperato",
        data: "2026-11-18",
        tempoLettura: "3 min",
        estratto: "Non è un treno, è un miraggio. Vi racconto cosa vuol dire essere un pendolare del Cesaris quando l'app di Trenord decide di giocare con i tuoi nervi.",
        immagine: "assets/pendolari-stazione-alba.jpeg",
        immagineAlt: "Gruppo di studenti stanchi e infreddoliti sulla banchina della stazione di Casalpusterlengo",
        contenuto: [
            "Casalpusterlengo, binario 1. L'alba è bellissima, ma se hai i piedi congelati e la prima ora c'è la verifica di meccanica, la poesia sparisce in fretta. La 7:42 è il treno della speranza. Se arriva, entri puntuale. Se sparisce, sei finito.",
            "Oggi l'app segnava '+5'. Poi '+10'. Poi, come per magia, è scomparsa dai monitor. Nessun annuncio, solo noi studenti che ci guardiamo con la faccia di chi sa già che dovrà correre dalla stazione alla scuola come se fossimo alle Olimpiadi, sperando che il prof di turno abbia pietà.",
            "La cosa più assurda? Vedere il treno che passa a tutta velocità senza fermarsi, mentre noi restiamo lì a chiederci perché abbiamo scelto una scuola così lontana da casa. Essere pendolari al Cesaris non è solo viaggiare, è una prova di resistenza psicologica."
        ]
    },
    {
        id: "laboratorio-informatica-cavi-connessione-saltata",
        titolo: "Giallo in Lab 4: connessione saltata e il mistero dei cavi scollegati",
        categoria: "Tecnologia",
        autore: "Un programmatore disperato",
        data: "2026-11-25",
        tempoLettura: "3 min",
        estratto: "Metà codice scritto, l'altra metà nella testa, e poi il buio. Quando la rete cade durante la consegna, non è tecnologia, è una tragedia greca.",
        immagine: "assets/laboratorio-caos.jpeg",
        immagineAlt: "Postazione di laboratorio informatico con schermi che mostrano errori di rete",
        contenuto: [
            "Eravamo tutti lì, concentrati sul Java, il ticchettio delle tastiere era l'unico suono nel Lab 4. Mancavano dieci minuti alla fine della verifica. Improvvisamente, il silenzio. 'Prof, non carica più'. 'Prof, GitHub non va'.",
            "La rete è saltata. Qualcuno dice che un cavo è stato calpestato, altri sospettano che il server abbia deciso di scioperare. La faccia del prof è passata dal 'sarà un attimo' al 'panico totale'. Noi? Noi abbiamo visto ore di debug svanire nel nulla perché il salvataggio automatico non aveva fatto il suo dovere.",
            "In quel momento capisci che puoi avere il PC più veloce del mondo, ma se un cavo ethernet decide di darti l'addio, sei solo un ragazzo triste davanti a uno schermo nero. Alla fine abbiamo consegnato su chiavetta, manco fossimo nel 2005."
        ]
    },
    {
        id: "macchinette-intervallo-lotta-per-il-cibo",
        titolo: "Assalto alle macchinette: i 10 minuti più lunghi della giornata",
        categoria: "Scuola",
        autore: "Uno Studente affamato",
        data: "2026-12-05",
        tempoLettura: "2 min",
        estratto: "Niente bar? Nessun problema, ci sono le macchinette. O meglio, c'è la fila infinita davanti alle macchinette. Ecco la cronaca di un intervallo tipo.",
        immagine: "assets/macchinette-scuola.jpeg",
        immagineAlt: "Studenti in fila davanti alle macchinette automatiche nel corridoio della scuola",
        contenuto: [
            "Suona la campanella. Non è un segnale di riposo, è lo sparo d'inizio di una gara. L'obiettivo è uno solo: la macchinetta del corridoio C. Se arrivi primo, hai le patatine. Se arrivi decimo, ti accontenti di quel pacchetto di cracker integrali che sta lì da ottobre.",
            "La tensione sale quando la moneta non viene accettata. La sputi, la sfreghi sui pantaloni, la rimetti dentro. Niente. Intanto dietro di te la fila preme, qualcuno sbuffa, un altro ti chiede se hai due euro in pezzi da cinquanta centesimi. È un mercato, non un corridoio.",
            "E poi c'è il dramma supremo: il prodotto che resta incastrato a metà. Lo guardi lì, appeso alla spirale, e capisci che oggi la tua merenda resterà un sogno. Cinque minuti dopo, la campanella richiama tutti in classe. Torniamo ai banchi affamati, ma pronti a riprovarci domani."
        ]
    },
    {
        id: "assemblea-istituto-palestra-proposte-scartate",
        titolo: "Assemblea in palestra: tra la voglia di cambiare e i soliti problemi tecnici",
        categoria: "Opinioni",
        autore: "Redazione BlogCesaris",
        data: "2026-12-15",
        tempoLettura: "3 min",
        estratto: "Palestra gelata, microfoni che fischiano e noi che cerchiamo di farci sentire. L'assemblea è il momento in cui la scuola diventa nostra, o almeno ci proviamo.",
        immagine: "assets/assemblea-palestra.jpeg",
        immagineAlt: "Palestra piena di studenti, rappresentanti su un tavolino con microfono",
        contenuto: [
            "Entrare in palestra per l'assemblea è sempre un'esperienza. L'odore di gomma, il freddo che sale dalle suole e quel brusio di centinaia di persone che non vedono l'ora di saltare un'ora di mate. Ma quest'anno l'aria era diversa, c'era voglia di parlare di cose serie.",
            "Peccato che l'impianto audio abbia deciso di remare contro. Ogni volta che un rappresentante provava a fare un discorso serio sulla manutenzione o sui laboratori, un fischio assordante copriva tutto. Abbiamo passato metà tempo a urlare 'non si sente!' e l'altra metà a cercare di non congelare sui gradoni.",
            "Nonostante tutto, vedere i ragazzi di quinta che si battono per migliorare la scuola per chi verrà dopo fa effetto. Magari non risolveremo tutto oggi, ma almeno abbiamo dimostrato che al Cesaris non stiamo solo a scaldare (poco) i banchi."
        ]
    },
    {
        id: "intervallo-5-minuti-record-mondiale",
        titolo: "Intervallo di 5 minuti: il record mondiale di velocità del Cesaris",
        categoria: "Opinioni",
        autore: "Uno Studente senza fiato",
        data: "2026-12-18",
        tempoLettura: "1 min",
        estratto: "In altri posti lo chiamano riposo. Qui al Cesaris lo chiamano 'corsa contro il tempo'. Ecco perché 300 secondi non bastano neanche per sbadigliare.",
        immagine: "assets/orologio-scuola.jpeg",
        immagineAlt: "Orologio da parete di una scuola che segna la fine dell'intervallo",
        contenuto: [
            "Cinque minuti. 300 secondi. Al Cesaris l'intervallo non è una pausa, è una disciplina olimpica. Appena suona la campanella devi decidere: o vai in bagno, o vai alla macchinetta, o parli con qualcuno. Scegliere due di queste cose significa arrivare in ritardo alla lezione successiva.",
            "Il tempo di chiudere il libro, alzarsi e arrivare nel corridoio, e sono già passati due minuti. Se poi la macchinetta decide di non leggere la moneta, la tua colazione diventa ufficialmente il tuo pranzo. Cinque minuti bastano appena per ricordarsi come ci si chiama, non certo per riposare il cervello dopo due ore di elettronica o sistemi.",
            "Ma forse è un allenamento segreto: ci preparano a un futuro dove tutto è veloce, frenetico e senza pause. O forse, più semplicemente, chi ha deciso l'orario non ha mai provato a fare le scale del Cesaris in meno di 60 secondi."
        ]
    }
];

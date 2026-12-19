# ByBle PoliTo

App web (PWA, funziona anche offline) che riunisce gli eserciziari del primo anno al Politecnico di Torino: Analisi 1, Chimica e Informatica.

**Oggi.** Ogni giorno ByBle prepara una sessione mista sulle tre materie. Ripropone gli errori dopo 1, 3, 7 e 16 giorni, finché non li hai fissati, e insiste sugli argomenti più deboli. Con le date degli esami dà più spazio alla materia che si avvicina. Per ogni esame mostra quanto sei pronto (copertura degli argomenti per risposte giuste) e l'argomento su cui conviene lavorare.

**Interrogami.** La sessione si può fare a voce. ByBle legge la domanda, formule comprese («limite per x che tende a 0 di seno di x, fratto x»), e capisce la risposta detta a voce («la bi», «meno due terzi», «uno zero uno»). Poi dice se è giusta e legge la spiegazione. Funziona anche con i comandi «ripeti», «salta», «spiegami» e «basta».

**Inquadra.** Fotografi un esercizio stampato e il testo viene letto direttamente sul telefono (Tesseract, senza inviare la foto a nessuno). L'esercizio viene poi ritrovato tra i 46.000 delle tre materie e si apre con la soluzione passo passo.

**Megaquiz.** Per ogni materia c'è una prova lunga da 30 domande, pesata sugli argomenti che escono davvero agli esami: per Analisi le domande del prof e 28 tracce vere, per Chimica le domande delle prove passate, per Informatica la teoria d'esame e le 27 tracce. Alla fine mostra le lacune in ordine di importanza e, da lì in poi, la sessione di Oggi ci lavora sopra.

**Impara a programmare (Informatica).** 14 lezioni di Python che seguono le dispense del corso, dal primo `print` alla traccia d'esame completa: spiegazioni passo passo con 71 esempi da eseguire e modificare direttamente nella pagina, e 58 esercizi nel laboratorio. La Verifica prova ogni programma su più casi (192 in tutto, compresi i casi limite: liste vuote, pareggi, bordi della griglia, file mancanti) e mostra il primo caso che non torna con i dati usati. Ogni esercizio ha indizi progressivi e la soluzione spiegata.

**Soluzioni animate.** In molti esercizi, dopo la soluzione, c'è «Guarda la soluzione animata»: una lavagna a quadretti che rifà il conto un passaggio alla volta. Informatica: conversioni di base con le divisioni successive, gruppi di bit, complemento a 2 con inversione e +1, somme in colonna con i riporti e il controllo dell'overflow (circa 800 esercizi). Analisi: polinomi di Taylor che si avvicinano alla funzione, limiti guardati da vicino con un punto che scivola, secanti che diventano la tangente (circa 1.300 esercizi). Chimica: orbitali che si riempiono secondo Aufbau, Pauli e Hund (circa 170 esercizi). Ogni animazione rifà il calcolo e compare solo se coincide con la risposta dell'esercizio.

**Impara Analisi e Impara Chimica.** Una nuova sezione «Impara» in Analisi (12 lezioni: limiti, o-piccolo, limiti notevoli, forme $1^\infty$ e $\infty-\infty$, derivate, regola della catena, Taylor e limiti con Taylor) e in Chimica (11 lezioni del 1° itinere e 9 del 2°: particelle, isotopi, configurazione elettronica, numero di ossidazione, VSEPR, mole, formula minima, bilanciamento, limitante, soluzioni, gas, calorimetria, Hess, ΔG, cinetica, equilibrio, pH, tamponi, Kps, pile). Ogni lezione spiega il metodo con parole semplici, mostra un esempio svolto che si scrive riga per riga su un foglio a quadretti e propone esercizi «Prova tu» generati al momento, con numeri sempre diversi: si controllano subito, hanno aiuti progressivi, lo svolgimento completo e, dove serve, l'animazione. Tre esercizi giusti completano la lezione. Le risposte dei generatori sono verificate in automatico (oltre 9.000 esercizi controllati con calcoli indipendenti).

**Test 270 di Chimica.** Le 116 domande della raccolta del Test 270 sono trascritte una per una (101 dopo aver unito i doppioni), con la risposta giusta e la spiegazione. Accanto ci sono le «gemelle»: 44 tipi di domanda ricostruiti come generatori, con dati nuovi a ogni giro e gli stessi tranelli delle originali (spesso un po' più cattivi, compresa la «Nessuna delle altre risposte è corretta»), più 38 varianti scritte a mano per le domande di teoria. Si può allenarsi una domanda alla volta (risposta e spiegazione subito, poi «Fammene una gemella») oppure fare la simulazione nel formato vero: 15 domande in 25 minuti, 0,6 punti ciascuna, soglia 6 su 9, correzione solo alla consegna e ripasso con le gemelle degli errori. Le gemelle sono verificate in automatico (17.600 domande generate e controllate).

**Test 270 di Analisi I.** Le foto del Test 270 di Analisi (quelle delle domande e quelle con le soluzioni scritte a mano, 183 in tutto) sono trascritte una per una: 116 domande diverse, ognuna con la risposta giusta ricontrollata e la spiegazione (in una ventina di foto la risposta segnata negli appunti era sbagliata: è indicato nella spiegazione). Il test ha sempre la stessa struttura, 15 domande con l’argomento fisso per posizione (1 funzioni e domini, 2 complessi, 3 limiti di funzioni, 4 parte principale, 5 successioni, 6 tangente, 7 MacLaurin, 8 Taylor, 9 Rolle e Lagrange, 10 primitive, 11 media integrale, 12 impropri, 13 equazioni differenziali, 14 e 15 teoria): la simulazione rispetta lo stesso ordine e l’allenamento si può fare su una sola posizione.

**Gemelle di Analisi.** Per ogni posizione del test c’è almeno un generatore di domande nuove dello stesso tipo, costruito sulle domande vere: 33 tipi in tutto (domini di funzioni composte a tratti, funzioni con il modulo, calcoli e moduli di complessi, limiti con fattori oscillanti, parte principale per x → 0 e all’infinito, limiti di successioni, retta tangente, polinomi di MacLaurin calcolati con serie esatte, cosa dice uno sviluppo di Taylor, Rolle e Lagrange, primitive con e senza punto di passaggio, media integrale, integrali impropri, equazioni differenziali, teoria). I distrattori sono gli errori tipici delle domande vere: la primitiva che passa per il punto ma ha la derivata sbagliata, l’integrale scambiato per la media, il fattoriale dimenticato. Sono controllate in automatico (16.500 domande generate: struttura, formule, e verifica numerica di serie, derivate e passaggi per i punti). In simulazione circa il 40% delle domande è vero e il resto sono gemelle, sempre nell’ordine del test.

**Passo passo (Informatica).** Negli esempi delle lezioni, nel laboratorio e nelle soluzioni delle tracce, «Passo passo» esegue il programma con Python vero una riga alla volta: si vede la riga che sta per essere eseguita, le variabili con le liste e i dizionari disegnati, e l'output che cresce.

**Grafica «quaderno».** Carta calda e inchiostro, titoli in Newsreader, un colore-inchiostro per materia; contrasti verificati con axe-core (WCAG 2.2 AA) in tema chiaro e scuro.

**Le materie.**
- **Analisi 1**: 20 argomenti con 10.000 esercizi e 100 tracce dello scritto.
- **Chimica**: primo e secondo itinere, livello base e avanzato, simulazioni del test.
- **Informatica**: teoria, 27 tracce d'esame e un laboratorio con il vero Python 3 nel browser.

Ogni materia conserva i suoi livelli, trofei e statistiche. Il livello ByBle li somma.

Si usa da qui: https://hikarato.github.io/ByBle-PoliTo/

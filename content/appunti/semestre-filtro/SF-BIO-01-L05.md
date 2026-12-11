---
codice: SF-BIO-01-L05
percorso: SEMESTRE_FILTRO
materia: Biologia
titolo: "Lezione 5 · Il metabolismo energetico"
stato: bozza
fonti:
  - "Dispensa del docente: LEZIONE_04_METABOLISMO_DISPENSA.pdf (35 pagine, dicembre 2026), convertita per il sito"
  - "Presentazione del docente: LEZIONE_04_METABOLISMO_PRESENTAZIONE.pptx (82 diapositive)"
  - "Quiz del docente: LEZIONE_04_METABOLISMO_DOMANDE.pdf — diventato l'esercitazione «Il metabolismo energetico»"
---

**Come la cellula ricava energia dal cibo e come le piante la ricavano dalla luce: ATP, respirazione cellulare e fotosintesi.** Lezione 5 del corso di Biologia, unità didattica 1.

**Come usare questa dispensa:** è il capitolo più «contabile» del corso — si misura in numeri: 2 ATP netti, 3 NADH, 10 protoni, 32 ATP. Studia una via alla volta e, per ciascuna, fissa sempre **tre cose**: dove avviene, che cosa entra, che cosa esce. I bilanci delle sezioni 15 e 20 vanno rifatti con carta e penna, perché all'esame si chiedono proprio quelli. Le domande non stanno nel testo: le trovi nel riquadro **«Ora provaci»** in fondo alla pagina. Se non hai letto **Lezione 2 · Le molecole**, leggila prima: qui si danno per noti zuccheri, lipidi e la differenza fra condensazione e idrolisi.

## 1. Che cos'è il metabolismo

Una cellula, in ogni istante, sta facendo migliaia di reazioni chimiche contemporaneamente. **Metabolismo** è il nome dell'insieme di tutte queste reazioni.

Non sono reazioni sparse. Sono organizzate in **vie metaboliche**: sequenze in cui il prodotto di una reazione è il substrato della successiva, come in una catena di montaggio.

> A → B → C → D
>
> Ogni freccia è una reazione, e ogni reazione ha **il suo enzima**.

Gli enzimi sono proteine che accelerano una reazione specifica. Che ci sia un enzima per ogni passaggio non è un dettaglio: è ciò che permette alla cellula due cose che altrimenti non potrebbe fare.

- **Lavorare a 37 °C e in acqua.** Le reazioni che in laboratorio richiederebbero alte temperature o acidi forti, nella cellula avvengono in condizioni blande perché l'enzima abbassa la barriera da superare.
- **Regolare un passaggio alla volta.** Se una via ha dieci enzimi, la cellula può rallentarne o accelerarne **uno** e così controllare tutto il flusso. Lo vedremo con la glicolisi, alla sezione 6.

### Catabolismo e anabolismo

Le vie metaboliche si dividono in due grandi famiglie, e tutta la lezione sta dentro questa distinzione.

| | **Catabolismo** | **Anabolismo** |
|---|---|---|
| Che cosa fa | demolisce molecole grandi in molecole piccole | costruisce molecole complesse da molecole semplici |
| Esempi di partenza | glucosio, acidi grassi, amminoacidi | amminoacidi → proteine; glucosio → glicogeno |
| Energia | **libera** energia | **consuma** energia |
| In che forma | conserva l'energia come ATP e coenzimi ridotti (NADH, FADH₂) | la spende come ATP e, nelle sintesi riduttive, come NADPH |

Le due famiglie non sono mondi separati: sono **collegate dall'ATP**. Il catabolismo lo produce, l'anabolismo lo consuma. Ogni volta che in questa dispensa incontri una freccia che porta ad ATP stai guardando il catabolismo; ogni volta che l'ATP viene speso stai guardando l'anabolismo o un lavoro cellulare.

> **Concetto chiave · L'energia è un ciclo, non un magazzino**
>
> La cellula non «produce» energia: la **trasferisce** da una forma a un'altra. L'energia entra con gli alimenti (o con la luce, negli organismi fotosintetici), passa attraverso ATP e coenzimi ridotti, e viene spesa nel lavoro cellulare: sintesi di molecole, trasporto attivo contro gradiente, contrazione muscolare, mantenimento dei gradienti ionici.
>
> ATP e ADP non si consumano: si **riciclano** di continuo. Un adulto a riposo rigenera ogni giorno una quantità di ATP dell'ordine del proprio peso corporeo, pur avendone in ogni istante solo poche decine di grammi in tutto il corpo.

## 2. Energia libera: che cosa decide se una reazione avviene

Perché certe reazioni partono da sole e altre no? La risposta sta in una grandezza, la **variazione di energia libera di Gibbs**, che si scrive **ΔG**.

Il ΔG è la differenza di energia libera fra prodotti e reagenti: dice **quanta energia utilizzabile** la reazione libera (o richiede). Il suo segno è tutto ciò che serve sapere per rispondere alla domanda «questa reazione va avanti da sola?».

- **ΔG < 0** → la reazione è **esergonica**: procede spontaneamente e libera energia utilizzabile.
- **ΔG > 0** → la reazione è **endergonica**: non procede da sola, le va fornita energia.
- **ΔG = 0** → la reazione è all'**equilibrio**: non c'è più una direzione favorita.

> **Attenzione all'esame · Favorita non vuol dire veloce**
>
> Il ΔG dice **se** una reazione è favorita e in **che verso**, non quanto è **veloce**. Sono due domande indipendenti: la prima è termodinamica, la seconda è cinetica e dipende dall'energia di attivazione, cioè dagli enzimi.
>
> L'esempio classico: l'ossidazione del glucosio in aria ha un ΔG fortemente negativo, ma una zolletta di zucchero sul tavolo non brucia da sola. Serve un innesco. Un enzima accelera una reazione **senza cambiarne il ΔG**.
>
> Questa distinzione è una delle domande più frequenti su questo capitolo.

Un'ultima cosa, che serve per capire come funziona una via metabolica: il ΔG **dipende anche dalle concentrazioni** di reagenti e prodotti, non solo dalla natura delle molecole. Una reazione con ΔG°′ (il valore in condizioni standard) leggermente positivo può comunque procedere nella cellula, se il suo prodotto viene **continuamente rimosso** dalla reazione successiva.

È il motivo per cui in una via metabolica il flusso va avanti: le reazioni irreversibili spingono da dietro e il consumo del prodotto finale tira da davanti.

## 3. L'ATP, la valuta energetica

L'**adenosina trifosfato** (ATP) è un nucleotide: una base azotata, l'**adenina**, uno zucchero a cinque carboni, il **ribosio**, e **tre gruppi fosfato** attaccati in fila.

I tre fosfati portano cariche negative vicine fra loro, che si respingono: è una molecola «in tensione». Quando si rompe per idrolisi il legame **fosfoanidridico terminale**, cioè quello che tiene l'ultimo fosfato, si libera energia:

**ATP + H₂O → ADP + Pᵢ**, con ΔG°′ ≈ **−30,5 kJ/mol** (≈ −7,3 kcal/mol)

dove Pᵢ sta per **fosfato inorganico**. Nelle condizioni reali della cellula il valore è più negativo, intorno a −50 kJ/mol, perché il rapporto ATP/ADP è mantenuto lontano dall'equilibrio.

### Che cosa significa «accoppiare» due reazioni

Il numero conta meno del meccanismo. L'ATP non «dà energia» in modo generico: **trasferisce un gruppo fosfato** a un substrato o a una proteina, e quella fosforilazione rende possibile una reazione che da sola non sarebbe andata avanti.

Il conto è questo. Immagina una reazione endergonica con ΔG = +15 kJ/mol: da sola, ferma. Accoppiala all'idrolisi dell'ATP, che vale −30,5:

+15 − 30,5 = **−15,5 kJ/mol** → ora il bilancio complessivo è negativo, e la reazione procede.

Questo è l'**accoppiamento energetico**, ed è il mestiere dell'ATP. Lo stesso principio vale per il trasporto attivo (la pompa sodio-potassio si fosforila per cambiare forma) e per la contrazione muscolare.

> **Attenzione all'esame · Le tre forme di rigenerazione dell'ATP**
>
> Se l'ATP si spende di continuo, va rigenerato di continuo. Ci sono **tre** modi, e saperli distinguere è una domanda frequente.
>
> 1. **Fosforilazione a livello del substrato.** Un enzima trasferisce **direttamente** un fosfato da un composto ad alta energia all'ADP. Avviene nella glicolisi (reazioni 7 e 10) e nel ciclo di Krebs (reazione 5).
> 2. **Fosforilazione ossidativa.** L'ATP sintasi è spinta dal **gradiente protonico** creato dalla catena respiratoria. È il mitocondrio, e produce la maggior parte dell'ATP.
> 3. **Fotofosforilazione.** Stesso meccanismo del punto 2, ma il gradiente è creato dalla **luce**. È il cloroplasto.
>
> Nei punti 2 e 3 nessun fosfato passa da un substrato: l'ATP si forma da ADP e fosfato inorganico grazie al gradiente.

> **Errori frequenti · capitolo 1-3**
>
> - Dire che l'ATP «contiene energia nei suoi legami»: l'energia si libera dall'**idrolisi** e dal trasferimento del fosfato, non dalla rottura del legame in sé.
> - Confondere reazione favorita (ΔG < 0) con reazione veloce.
> - Pensare che la cellula accumuli grandi riserve di ATP. Le riserve a lungo termine sono **lipidi e glicogeno**; di ATP ce n'è poco, e viene rigenerato in continuazione.

## 4. Ossidoriduzioni e trasportatori di elettroni

Tutta la respirazione cellulare è una lunga serie di reazioni **redox**. Conviene essere precisi sui termini, perché si invertono facilmente.

Una reazione di **ossidoriduzione** è un **trasferimento di elettroni**:

- **ossidazione** = **perdita** di elettroni;
- **riduzione** = **acquisto** di elettroni.

Le due metà avvengono **sempre insieme**: se un composto si ossida, un altro si riduce. Chi cede elettroni si chiama agente **riducente** (perché riduce l'altro), chi li accetta agente **ossidante**.

In biologia gli elettroni viaggiano quasi sempre **insieme a protoni**, cioè come atomi di idrogeno. Ecco perché, nelle reazioni biologiche, valgono anche queste equivalenze pratiche:

- **perdere idrogeno = ossidarsi**;
- **acquistare idrogeno = ridursi**;
- acquistare ossigeno = ossidarsi (ma è solo **uno** dei modi di ossidarsi, non l'unico).

Gli enzimi che fanno questo lavoro si chiamano **deidrogenasi**: strappano idrogeno a un substrato e lo passano a un coenzima. Per esempio:

NAD⁺ + 2 e⁻ + H⁺ → **NADH**

Il substrato si è ossidato e ora ha **meno energia chimica** di prima; quell'energia non è scomparsa, è passata al **coenzima ridotto**, che la porterà alla catena respiratoria.

### I tre coenzimi da distinguere

| Coenzima | Forma ossidata → ridotta | Dove lavora | A che serve |
|---|---|---|---|
| **NAD⁺ / NADH** | NAD⁺ + 2 e⁻ + H⁺ → NADH | glicolisi, PDH, Krebs → catena respiratoria | porta elettroni alla catena respiratoria (**catabolismo**) |
| **FAD / FADH₂** | FAD + 2 e⁻ + 2 H⁺ → FADH₂ | succinato deidrogenasi (Krebs, complesso II) | porta elettroni all'ubichinone, entrando dal complesso II |
| **NADP⁺ / NADPH** | NADP⁺ + 2 e⁻ + H⁺ → NADPH | fase luminosa, ciclo di Calvin, vie di sintesi | fornisce **potere riducente** all'**anabolismo** |

> **Concetto chiave · NADH e NADPH non sono intercambiabili**
>
> Differiscono per **un solo gruppo fosfato**, e hanno ruoli opposti.
>
> - **NADH**: lo **produce** il catabolismo, lo **consegna** alla catena respiratoria. Serve a fare ATP.
> - **NADPH**: lo **produce** la fase luminosa (e, nelle cellule animali, la via dei pentosi fosfati), lo **consumano** le sintesi. Serve a costruire.
>
> Due frasi da tenere: *NADH → catena → energia*. *NADPH → sintesi → potere riducente*.
>
> Un terzo fatto, che tornerà alla sezione 6: il **NAD⁺** è il coenzima **limitante** della glicolisi.

### Perché gli elettroni «scendono»

Ogni coppia redox ha un **potenziale di riduzione standard** E°′, misurato in volt: più è **negativo**, più la forma ridotta cede volentieri elettroni. Gli elettroni fluiscono spontaneamente dalle coppie a potenziale più negativo verso quelle a potenziale più positivo — come l'acqua che scende.

- coppia NAD⁺/NADH: E°′ ≈ **−0,32 V**
- coppia ½ O₂/H₂O: E°′ ≈ **+0,82 V**

La differenza è **1,14 V**, che corrisponde a un ΔG°′ ≈ **−220 kJ/mol** per ogni coppia di elettroni. È un'enormità: sette volte l'energia dell'idrolisi di un ATP.

Da qui una conseguenza importante. Se quell'energia venisse liberata in un colpo solo andrebbe quasi tutta persa come calore. La catena respiratoria la libera invece **a piccoli gradini**, passando gli elettroni da un trasportatore al successivo, e usa ogni gradino per pompare protoni. È il motivo per cui la catena ha quattro complessi invece di una reazione sola.

> **Errori frequenti · capitolo 4**
>
> - Scambiare i due verbi: l'ossidazione è **perdita** di elettroni, e il donatore è l'agente riducente.
> - Dire che il NADH «produce ATP»: lo produce soltanto attraverso la catena respiratoria e la chemiosmosi.
> - Confondere NADH e NADPH.

## 5. La mappa: dove avviene che cosa

Prima dei dettagli, il quadro d'insieme. L'ossidazione completa del glucosio si svolge in **tre tappe**, in **tre posti diversi**:

**glicolisi** (citosol) → **ossidazione del piruvato e ciclo di Krebs** (matrice mitocondriale) → **catena respiratoria e fosforilazione ossidativa** (membrana mitocondriale interna)

E la logica è questa: **le prime due tappe producono pochissimo ATP ma molti coenzimi ridotti; la terza converte i coenzimi nella gran parte dell'ATP.**

Se tieni a mente questa frase, metà delle domande di questo capitolo si risolvono da sole.

> **Da ricordare · L'ordine dei luoghi**
>
> - **Citosol**: glicolisi, fermentazioni.
> - **Matrice mitocondriale**: PDH, ciclo di Krebs, β-ossidazione.
> - **Membrana mitocondriale interna**: catena respiratoria e ATP sintasi.
> - **Cloroplasto**: fase luminosa nella membrana del tilacoide, ciclo di Calvin nello stroma.

## 6. La glicolisi

### Che cosa fa e dove avviene

La **glicolisi** trasforma una molecola di **glucosio** (6 atomi di carbonio) in **due molecole di piruvato** (3 carboni ciascuna).

Tre dati da fissare subito:

- avviene nel **citosol**, non nel mitocondrio;
- **non richiede ossigeno**;
- è fatta di **10 reazioni**, catalizzate da 10 enzimi diversi.

È presente praticamente in **tutte** le cellule viventi, dai batteri all'uomo: un indizio forte che sia una via evolutivamente antichissima, comparsa quando nell'atmosfera l'ossigeno non c'era ancora.

Le dieci reazioni si leggono in due blocchi.

### Fase di investimento (reazioni 1–5): si spende

La cellula **spende 2 ATP** per preparare il glucosio al taglio.

1. L'**esochinasi** (nel fegato la **glucochinasi**) fosforila il glucosio a **glucosio-6-fosfato**, spendendo 1 ATP. Il fosfato ha anche una funzione pratica: carico com'è, impedisce allo zucchero di uscire dalla cellula.
2. Il glucosio-6-fosfato si isomerizza a **fruttosio-6-fosfato**.
3. La **fosfofruttochinasi-1 (PFK-1)** lo fosforila a **fruttosio-1,6-bisfosfato**, spendendo il secondo ATP.
4. L'**aldolasi** taglia la molecola a 6 C in **due trioso fosfati** da 3 C.
5. La **triosofosfato isomerasi** converte l'uno nell'altro, così che entrambi possano proseguire come **gliceraldeide-3-fosfato**.

> **Attenzione all'esame · Dopo la reazione 5 si conta per due**
>
> Da qui in avanti le molecole in gioco sono **due**, non una. Tutti i prodotti delle reazioni 6–10 vanno **raddoppiati** quando il bilancio è «per molecola di glucosio».
>
> È l'errore di calcolo più comune di tutto il capitolo.

### Fase di recupero (reazioni 6–10): si incassa

6. La **gliceraldeide-3-fosfato deidrogenasi** ossida la gliceraldeide-3-fosfato: riduce **NAD⁺ a NADH** e forma **1,3-bisfosfoglicerato**, un composto ad alta energia. *Questa è la reazione che consuma NAD⁺: ricordala.*
7. La **fosfoglicerato chinasi** trasferisce un fosfato all'ADP: **primo ATP** a livello del substrato.
8. e 9. Due riarrangiamenti portano al **fosfoenolpiruvato**.
10. La **piruvato chinasi** trasferisce il fosfato del fosfoenolpiruvato all'ADP: **secondo ATP**, e si forma il **piruvato**.

Per molecola di glucosio (cioè contando due volte): **4 ATP prodotti e 2 NADH**.

> **Concetto chiave · Il bilancio della glicolisi, per glucosio**
>
> Glucosio + 2 NAD⁺ + 2 ADP + 2 Pᵢ → **2 piruvato + 2 NADH + 2 ATP netti**
>
> Spesi 2, prodotti 4: il guadagno **netto** è **2 ATP**. Dire «4 ATP» senza specificare che sono **lordi** è sbagliato, e distinguere lordo da netto è esattamente ciò che la domanda d'esame verifica.

### Le tre reazioni irreversibili, e perché sono i freni

Sette delle dieci reazioni hanno un ΔG vicino a zero: sono reversibili e vanno nella direzione che le concentrazioni impongono. Tre invece hanno un ΔG fortemente negativo e nella cellula sono **praticamente irreversibili**: la **1** (esochinasi/glucochinasi), la **3** (PFK-1) e la **10** (piruvato chinasi).

Non è un caso che siano proprio queste tre i **punti di regolazione**: una reazione all'equilibrio non si può controllare, una irreversibile sì.

La **PFK-1** è il controllo principale di tutta la via:

- la **inibiscono** ATP e citrato → segnali di «cellula piena di energia»;
- la **attivano** AMP e fruttosio-2,6-bisfosfato → segnali di «cellula a corto di energia».

La **piruvato chinasi** è attivata dal fruttosio-1,6-bisfosfato — un meccanismo chiamato **retroazione anticipatoria**: il prodotto di una tappa precedente prepara l'enzima che lavorerà dopo. Nel fegato è invece inibita quando il glucagone ne induce la fosforilazione.

> **Attenzione all'esame · Perché la glicolisi deve rigenerare NAD⁺**
>
> La reazione 6 **consuma NAD⁺**. La cellula ne ha una quantità limitata: se tutto il NAD⁺ diventa NADH e nessuno lo riossida, la reazione 6 si ferma e con lei **tutta la via**, anche con glucosio in abbondanza.
>
> Il NADH si riossida in due modi:
>
> - **con ossigeno e mitocondri**: gli elettroni vanno alla catena respiratoria;
> - **senza ossigeno**: con la **fermentazione** (sezione 7).
>
> Questo è il nodo logico del capitolo: la glicolisi non usa ossigeno, ma **dipende** da qualcosa che riossidi il suo NADH.

> **Errori frequenti · capitolo 6**
>
> - Dire che la glicolisi produce 4 ATP: è il lordo, il netto è 2.
> - Dimenticare il raddoppio dopo la reazione 5.
> - Dire che la glicolisi «richiede ossigeno»: non lo richiede. Ma senza ossigeno ha bisogno della fermentazione per rigenerare il NAD⁺.

## 7. Le tre strade del piruvato

Alla fine della glicolisi la cellula ha due piruvato in mano. Che cosa ne fa dipende da due cose: se c'è **ossigeno** e se la cellula ha **mitocondri**.

1. **Con ossigeno e mitocondri** → il piruvato entra nel mitocondrio e viene convertito in **acetil-CoA** (sezione 9). È la via che rende di più.
2. **Senza ossigeno**, in muscolo e globuli rossi → il piruvato accetta gli elettroni del NADH e viene ridotto a **lattato**: è la **fermentazione lattica**.
3. **Senza ossigeno, nei lieviti** → il piruvato viene decarbossilato e ridotto a **etanolo + CO₂**: è la **fermentazione alcolica**.

> **Concetto chiave · A che cosa serve la fermentazione**
>
> La fermentazione **non produce ATP aggiuntivo**: la resa resta di **2 ATP netti** per glucosio, tutti dalla glicolisi.
>
> Il suo unico scopo è **rigenerare NAD⁺**, perché la glicolisi possa continuare. Nient'altro.
>
> E il lattato non è «un rifiuto»: nel fegato può essere riconvertito in piruvato e poi in glucosio — è il **ciclo di Cori**, che costa ATP al fegato per restituire glucosio al muscolo.

Nota una differenza che a volte si chiede: la fermentazione lattica **non libera CO₂** (il piruvato a 3 C diventa lattato a 3 C), quella alcolica sì.

> **Dalla biologia alla medicina · Eritrocita, piruvato chinasi e lattato**
>
> Il **globulo rosso maturo non ha mitocondri**: tutto il suo ATP viene dalla glicolisi, e il suo NADH è riossidato dalla **lattico deidrogenasi**. Da questo fatto discendono conseguenze cliniche precise.
>
> - Un **difetto della piruvato chinasi** (reazione 10) riduce l'ATP disponibile: le pompe ioniche non tengono, la membrana si deteriora, le cellule vengono distrutte precocemente. È l'**anemia emolitica cronica**.
> - L'**acidosi lattica** compare quando la glicolisi anaerobia supera la capacità ossidativa dei tessuti: ipossia grave, sepsi, ipoperfusione.
> - Molte **cellule tumorali** consumano molto glucosio e producono lattato **anche in presenza di ossigeno** (**effetto Warburg**): non perché manchino i mitocondri, ma perché è una via rapida di ATP e di intermedi per crescere.
>
> Un'ultima precisazione terminologica: *fermentazione* non è sinonimo di *respirazione anaerobica*. La respirazione anaerobica ha una catena respiratoria, con un accettore finale diverso dall'O₂ (per esempio nitrato o solfato, in certi batteri). La fermentazione non ha catena del tutto.

## 8. Il mitocondrio: una struttura che serve a una funzione

Il mitocondrio è un organello a **doppia membrana**, e la sua architettura è il presupposto di tutto quello che viene dopo.

- **Membrana esterna**: permeabile alle piccole molecole, grazie a proteine-canale dette **porine**.
- **Spazio intermembrana**: il compartimento fra le due membrane. Qui si **accumulano i protoni** pompati dalla catena.
- **Membrana interna**: molto selettiva, ripiegata in **creste** che ne moltiplicano la superficie. Contiene la **catena respiratoria** e l'**ATP sintasi**.
- **Matrice**: lo spazio racchiuso dalla membrana interna. Contiene gli enzimi del **ciclo di Krebs**, la PDH, il **DNA mitocondriale** e ribosomi propri.

Perché questa descrizione conta? Perché un gradiente di protoni si può mantenere **solo** in un compartimento chiuso e **poco permeabile** ai protoni. La membrana interna è esattamente questo. Senza quella barriera non ci sarebbe chemiosmosi, e senza chemiosmosi non ci sarebbe la gran parte dell'ATP.

> **Approfondimento · L'origine endosimbiontica**
>
> I mitocondri hanno un **DNA circolare** proprio, **ribosomi** simili a quelli batterici e si dividono per scissione, indipendentemente dalla cellula. Questi dati sostengono l'**ipotesi endosimbiontica**: i mitocondri discenderebbero da batteri aerobi inglobati da una cellula ospite e mai più digeriti.
>
> Lo stesso vale per i **cloroplasti**, discendenti di **cianobatteri**.
>
> *Materiale integrativo: utile per capire, non indispensabile per il nucleo della lezione.*

## 9. Dal piruvato all'acetil-CoA: il complesso PDH

Il piruvato entra nella matrice e viene trasformato in **acetil-CoA** dal **complesso della piruvato deidrogenasi (PDH)** — non un enzima singolo, ma un grande complesso di più enzimi che lavorano in serie.

La reazione è **irreversibile** e fa **tre** cose in una volta:

1. **decarbossila** il piruvato: esce una **CO₂**;
2. **ossida** il frammento a 2 carboni, riducendo **NAD⁺ a NADH**;
3. **lega** il gruppo acetile al **coenzima A**, formando acetil-CoA.

Per ogni piruvato: **1 acetil-CoA + 1 NADH + 1 CO₂**. Per glucosio, raddoppiando: 2 acetil-CoA, 2 NADH, 2 CO₂.

Fai il conto dei carboni: il glucosio ne aveva 6, e **2 sono già usciti come CO₂** quando la PDH ha finito. I restanti 4 escono nel ciclo di Krebs.

La PDH ha bisogno di diversi **cofattori vitaminici**: la **tiamina (vitamina B₁)**, l'acido pantotenico (B₅, che fa parte del CoA), la niacina (da cui il NAD⁺), la riboflavina (da cui il FAD) e l'acido lipoico.

> **Dalla biologia alla medicina · Tiamina, alcolismo e acidosi lattica**
>
> La **carenza di tiamina** — tipica dell'alcolismo cronico e della malnutrizione grave — riduce l'attività della PDH. Il piruvato non riesce a diventare acetil-CoA, si accumula e viene convertito in **lattato**: compare **acidosi lattica**.
>
> Il danno colpisce soprattutto i tessuti più dipendenti dal metabolismo ossidativo del glucosio: **cervello e cuore**.
>
> È l'esempio più limpido di come un singolo cofattore vitaminico sia indispensabile a un singolo passaggio metabolico — e di come la sua mancanza si veda in clinica.

> **Errori frequenti · capitoli 7-9**
>
> - Dire che la fermentazione produce più ATP: non ne produce affatto in più.
> - Dire che «il piruvato entra nel ciclo di Krebs»: entra come **acetil-CoA**, dopo la PDH.
> - Dimenticare che la PDH produce **anche** NADH e CO₂, non solo acetil-CoA.

## 10. Il ciclo di Krebs

Il **ciclo di Krebs** — detto anche **ciclo dell'acido citrico** o **degli acidi tricarbossilici** — avviene nella **matrice mitocondriale** e ossida completamente il gruppo acetile dell'acetil-CoA a **due CO₂**, trasferendo gli elettroni a NAD⁺ e FAD.

Si chiama **ciclo** perché l'ultimo composto, l'**ossalacetato**, è anche il primo reagente: la via **non consuma i propri intermedi**, li rigenera. Un intermedio funziona come un carrello che gira: carica l'acetile, lo smonta, torna al punto di partenza.

### Le otto reazioni

| N. | Reazione | Enzima | Prodotti notevoli |
|---|---|---|---|
| 1 | acetil-CoA + ossalacetato → citrato | citrato sintasi | condensazione 2 C + 4 C → 6 C |
| 2 | citrato → isocitrato | aconitasi | isomerizzazione |
| 3 | isocitrato → α-chetoglutarato | isocitrato deidrogenasi | **NADH + CO₂** |
| 4 | α-chetoglutarato → succinil-CoA | α-chetoglutarato deidrogenasi | **NADH + CO₂** |
| 5 | succinil-CoA → succinato | succinil-CoA sintetasi | **GTP** (o ATP) |
| 6 | succinato → fumarato | **succinato deidrogenasi** | **FADH₂** |
| 7 | fumarato → malato | fumarasi | idratazione |
| 8 | malato → ossalacetato | malato deidrogenasi | **NADH** |

Due osservazioni che vale la pena fissare.

- Le **tre** reazioni che producono NADH sono la **3**, la **4** e la **8**; l'**unica** che produce FADH₂ è la **6**; l'**unica** che produce GTP è la **5**; le **due** decarbossilazioni che liberano CO₂ sono la **3** e la **4**.
- L'enzima della reazione 6, la **succinato deidrogenasi**, è l'unico del ciclo **inserito nella membrana interna**, e non è soltanto un enzima del ciclo: è anche il **complesso II** della catena respiratoria. È il punto di contatto fisico fra le due vie.

Le reazioni canoniche sono **otto**. Alcuni testi — compreso il libro di riferimento della lezione — ne contano **nove**, perché separano passaggi che altrove sono considerati insieme: è una differenza di convenzione, non di chimica.

> **Concetto chiave · Il bilancio del ciclo**
>
> **Per un giro (1 acetil-CoA)**: **3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂**.
>
> **Per glucosio** (2 acetil-CoA, quindi **2 giri**): **6 NADH + 2 FADH₂ + 2 GTP + 4 CO₂**.
>
> Il modo più rapido di ricordarlo: **3-1-1-2 per giro**, e per glucosio si raddoppia.
>
> Nota la sproporzione: il ciclo produce **un solo** composto ad alta energia diretto (il GTP) e **quattro** coenzimi ridotti. Il suo vero prodotto non è l'ATP, sono gli elettroni.

> **Attenzione all'esame · I carboni non escono nel giro in cui entrano**
>
> Le due CO₂ che escono in un giro (reazioni 3 e 4) **non** sono i due carboni dell'acetile appena entrato: sono carboni che venivano dall'ossalacetato. I carboni dell'acetile uscono nei giri successivi.
>
> Per il **bilancio complessivo** non cambia nulla — per ogni acetil-CoA ossidata escono due CO₂ — ma la domanda «quali carboni escono?» ha questa risposta e non quella intuitiva.
>
> Sommando PDH (2 CO₂) e Krebs (4 CO₂): i **6 carboni** del glucosio escono tutti come CO₂.

### Regolazione, e un ciclo che guarda in due direzioni

Il ciclo è regolato dallo **stato energetico** della cellula:

- **inibiscono** gli enzimi chiave (citrato sintasi, isocitrato deidrogenasi, α-chetoglutarato deidrogenasi) il **NADH**, l'**ATP** e il **succinil-CoA**: tutti segnali di abbondanza;
- **attivano** l'**ADP** e il **Ca²⁺** (quest'ultimo sale quando la cellula lavora, per esempio nel muscolo in contrazione).

Da qui si capisce una domanda classica: se la catena respiratoria è bloccata, il NADH non viene riossidato, il **NAD⁺ scarseggia** e il ciclo **rallenta fino a fermarsi** — anche se nessuna delle sue otto reazioni usa ossigeno.

Il ciclo è inoltre **anfibolico**: partecipa al catabolismo **e** all'anabolismo. I suoi intermedi vengono prelevati come materiale da costruzione:

- **citrato** → sintesi degli acidi grassi;
- **α-chetoglutarato** e **ossalacetato** → amminoacidi;
- **succinil-CoA** → gruppo **eme** dell'emoglobina.

Ma se gli intermedi vengono sottratti, il carrello si svuota e il ciclo si ferma. Per questo esistono reazioni di rifornimento, dette **anaplerotiche**: la principale è la carbossilazione del **piruvato a ossalacetato**.

> **Errori frequenti · capitolo 10**
>
> - Dire che il Krebs «produce molto ATP»: ne produce **uno** (come GTP) per giro.
> - Dimenticare il raddoppio: per glucosio i giri sono **due**.
> - Pensare che il ciclo funzioni senza ossigeno: non lo usa direttamente, ma dipende dalla riossidazione dei coenzimi, che richiede ossigeno.

## 11. La catena respiratoria

La **catena di trasporto degli elettroni** è un insieme di quattro grandi complessi proteici e due trasportatori mobili, tutti nella **membrana mitocondriale interna**. Il percorso degli elettroni è questo:

**NADH** → complesso **I** (NADH deidrogenasi) → **ubichinone (coenzima Q)** → complesso **III** (citocromo bc₁) → **citocromo c** → complesso **IV** (citocromo c ossidasi) → **O₂** → **H₂O**

**FADH₂** → complesso **II** (succinato deidrogenasi) → **ubichinone** → *e da qui lo stesso percorso di sopra*

Tre cose da notare.

- Il **FADH₂ salta il complesso I**: entra più in basso nella catena. Vedremo alla sezione 13 che è esattamente il motivo per cui rende meno ATP.
- I due **trasportatori mobili** sono l'**ubichinone**, che si muove dentro la membrana (è liposolubile), e il **citocromo c**, una piccola proteina solubile che si muove nello spazio intermembrana.
- L'**ossigeno** è l'**accettore finale** degli elettroni: viene ridotto ad **acqua**. L'ossigeno che respiriamo serve a questo — è l'ultimo anello, non il primo.

### Protoni pompati: 4 – 0 – 4 – 2

Il passaggio degli elettroni nei complessi **I, III e IV** è accoppiato al **pompaggio di protoni** dalla matrice allo spazio intermembrana. Per ogni coppia di elettroni:

| Complesso | I | II | III | IV |
|---|---|---|---|---|
| H⁺ traslocati | **4** | **0** | **4** | **2** |

Il **complesso II non pompa**: trasferisce soltanto gli elettroni all'ubichinone. È la riga che le domande d'esame mettono alla prova più spesso.

Da qui i due totali da sapere a memoria:

- un **NADH**, che entra dal complesso I: 4 + 4 + 2 = **10 H⁺**;
- un **FADH₂**, che entra dal complesso II: 4 + 2 = **6 H⁺**.

> **Attenzione all'esame · Traslocati ≠ consumati**
>
> Nel complesso IV, per formare H₂O dall'ossigeno, si **consumano** protoni presi **dalla matrice** (2 H⁺ per ogni ½ O₂). Sono protoni **diversi** dai 2 che vengono **traslocati** nello spazio intermembrana.
>
> Chi legge «2 protoni nel complesso IV» rischia di sommare le due cose e arrivare a 12 invece di 10. I protoni consumati per fare acqua non attraversano la membrana e **non contano** nel gradiente.
>
> Una nota di onestà: i valori 4/0/4/2 sono quelli adottati nella lezione. Per il complesso I il numero è stato discusso in letteratura (3 oppure 4 H⁺ per coppia di elettroni), e per questo testi diversi riportano stime leggermente diverse.

## 12. La chemiosmosi e l'ATP sintasi

Il pompaggio crea un **gradiente elettrochimico di protoni**, chiamato anche **forza protonmotrice**: lo spazio intermembrana diventa più **acido** e più **positivo**, la matrice meno acida e più negativa.

Quella differenza è **energia immagazzinata**, nello stesso senso in cui l'acqua trattenuta da una diga è energia immagazzinata.

L'**ATP sintasi** (chiamata anche **complesso V**) è la turbina della diga. È fatta di due parti:

- **F₀**: un canale incastonato nella membrana, attraverso cui i protoni possono rientrare;
- **F₁**: la testa catalitica, che sporge **nella matrice**.

Il flusso dei protoni che rientrano a favore di gradiente attraverso F₀ fa **ruotare** una parte dell'enzima; la rotazione produce cambi di forma in F₁, e quei cambi di forma catalizzano la sintesi di **ATP da ADP + Pᵢ**.

Questo accoppiamento fra gradiente protonico e sintesi di ATP si chiama **teoria chemiosmotica**, e fu proposta da **Peter Mitchell**.

Da notare: l'ATP si forma **nella matrice**, cioè dalla parte **opposta** a quella in cui i protoni si sono accumulati. Tornerà utile alla sezione 19, nel confronto con il cloroplasto.

## 13. Perché 2,5 e 1,5 ATP

Quanti ATP rende un NADH? Il conto è questo, ed è tutto qui:

- un NADH fa pompare circa **10 protoni**;
- per sintetizzare **un** ATP servono circa **4 protoni** — 3 che attraversano l'ATP sintasi, più 1 speso per il trasporto di ADP e fosfato dentro la matrice;
- quindi **10 : 4 ≈ 2,5 ATP per NADH**.

Per il FADH₂, che entra dal complesso II e fa pompare solo 6 protoni: **6 : 4 ≈ 1,5 ATP per FADH₂**.

Sono valori **medi e approssimati**, non numeri interi di molecole: nascono da un rapporto fra protoni.

> **Attenzione all'esame · 2,5 e 1,5, non 3 e 2**
>
> I testi più vecchi riportano **3 ATP per NADH e 2 per FADH₂**, e di conseguenza **36–38 ATP per glucosio**. Erano stime arrotondate, fatte prima di conoscere il numero effettivo di protoni pompati.
>
> I valori attuali sono **2,5 e 1,5**, e la resa totale **30–32 ATP**. Se una domanda chiede «secondo le stime attuali», la risposta è 2,5 — e il 3 è il distrattore messo lì per chi ha studiato su un testo vecchio.

## 14. Inibitori e disaccoppianti

Le sostanze che interferiscono con la catena respiratoria hanno **bersagli precisi**, e distinguerli è una domanda tipica.

| Sostanza | Bersaglio |
|---|---|
| **rotenone** | complesso I |
| **antimicina A** | complesso III |
| **cianuro**, **monossido di carbonio**, **azide** | complesso IV (si legano al ferro dell'eme) |
| **oligomicina** | F₀ dell'ATP sintasi |

I primi tre sono **inibitori della catena**: bloccano il flusso degli elettroni. L'effetto si propaga in entrambe le direzioni — il NADH non viene più riossidato, il gradiente cala, l'ATP crolla, il consumo di O₂ **si ferma**.

L'**oligomicina** agisce in modo diverso, perché colpisce la turbina e non la catena: bloccando il **rientro** dei protoni, il gradiente **aumenta**, e a quel punto pompare altri protoni diventa sempre più difficile. La catena **si frena da sé**: il consumo di O₂ cala, ma con il gradiente **alto**.

I **disaccoppianti** fanno la cosa opposta. Il **2,4-dinitrofenolo** e la proteina fisiologica **UCP1** del tessuto adiposo bruno rendono la membrana **permeabile ai protoni**: il gradiente si dissipa **senza passare dall'ATP sintasi**. L'energia esce come **calore**, l'ATP si forma poco, e il consumo di ossigeno **aumenta** — perché la catena lavora a pieno ritmo, senza il freno del gradiente.

> **Da ricordare · Tre scenari da non confondere**
>
> | | Consumo di O₂ | Gradiente | ATP |
> |---|---|---|---|
> | **Inibitore della catena** (cianuro) | si ferma | cala | crolla |
> | **Inibitore dell'ATP sintasi** (oligomicina) | cala | **alto** | si ferma |
> | **Disaccoppiante** (DNP, UCP1) | **aumenta** | cala | si riduce, e si fa **calore** |

> **Dalla biologia alla medicina · Cianuro e monossido di carbonio**
>
> Il **cianuro** lega il ferro del citocromo c ossidasi: gli elettroni non raggiungono l'ossigeno, la catena si ferma, l'ATP crolla. L'ossigeno **nel sangue c'è**, ma la cellula **non può utilizzarlo**: il danno colpisce soprattutto cervello e cuore, i tessuti che non tollerano un calo di ATP.
>
> Il **monossido di carbonio** ha un doppio effetto: occupa l'emoglobina al posto dell'ossigeno **e** inibisce il complesso IV.
>
> Il **disaccoppiamento**, invece, non è solo veleno: è un meccanismo **fisiologico** di termogenesi. Il neonato e gli animali ibernanti producono calore così, con UCP1 nel tessuto adiposo bruno.

> **Errori frequenti · capitoli 11-14**
>
> - Dire che l'ossigeno «entra nel Krebs»: è l'accettore finale della **catena**, non del ciclo.
> - Dire che i complessi «producono» ATP: l'ATP lo sintetizza l'**ATP sintasi**, i complessi pompano protoni.
> - Pensare che inibitori e disaccoppianti facciano la stessa cosa: i primi **fermano** il consumo di O₂, i secondi lo **aumentano**.

## 15. Il bilancio completo

### Le navette del NADH citosolico

C'è un problema di logistica da risolvere. La glicolisi produce NADH nel **citosol**, ma la membrana mitocondriale interna è **impermeabile al NADH**: quella molecola non può entrare.

Gli elettroni entrano allora per interposta persona, attraverso due **navette**:

- la **navetta malato-aspartato** (fegato, cuore, rene) li consegna nella matrice **come NADH**: conserva tutto il rendimento, **≈ 2,5 ATP** ciascuno;
- la **navetta del glicerolo-3-fosfato** (muscolo scheletrico, tessuto adiposo bruno) li cede al **FAD** di una deidrogenasi di membrana: valgono quindi come FADH₂, **≈ 1,5 ATP** ciascuno.

È per questo che la resa totale non è un numero unico: **dipende dal tessuto**.

### Il conto, tappa per tappa

| Tappa | Prodotti per glucosio | ATP diretto | ATP ossidativo (navetta malato-aspartato) |
|---|---|---|---|
| Glicolisi | 2 NADH (citosolici) | 2 | 5 (2 × 2,5) |
| PDH | 2 NADH | 0 | 5 |
| Krebs | 6 NADH + 2 FADH₂ + 2 GTP | 2 | 15 + 3 = 18 |
| **Totale** | **10 NADH + 2 FADH₂** | **4** | **28** |

> **Concetto chiave · 30–32 ATP per glucosio**
>
> Con la navetta **malato-aspartato**: 4 + 10 × 2,5 + 2 × 1,5 = **32 ATP**.
>
> Con la navetta **glicerolo-3-fosfato**: i 2 NADH citosolici valgono 1,5 ciascuno, quindi 4 + 8 × 2,5 + 4 × 1,5 = **30 ATP**.
>
> I **4 ATP diretti** sono: 2 netti dalla glicolisi + 2 GTP dal Krebs. Tutto il resto — circa 28 — viene dalla fosforilazione ossidativa. **La catena respiratoria produce quasi il 90% dell'ATP.**
>
> I vecchi 36/38 si ottengono usando 3 e 2 ATP per coenzima, e non vanno più dati come risultato definitivo.

> **Attenzione all'esame · Tre bilanci da non confondere**
>
> Quasi tutti gli errori su questo capitolo nascono dal non dichiarare **l'unità di riferimento**.
>
> | Unità di riferimento | NADH | FADH₂ | ATP/GTP diretti | CO₂ |
> |---|---|---|---|---|
> | 1 glucosio, **solo glicolisi** | 2 | 0 | 2 netti | 0 |
> | 1 piruvato → acetil-CoA (**PDH**) | 1 | 0 | 0 | 1 |
> | 1 giro di **Krebs** (1 acetil-CoA) | 3 | 1 | 1 | 2 |
> | **1 glucosio intero** | 10 | 2 | 4 | 6 |
>
> Prima di rispondere a una domanda sui numeri, chiediti sempre: **per glucosio, per piruvato o per giro?**

## 16. Non solo glucosio: grassi e proteine

Il glucosio è il combustibile di riferimento, non l'unico.

Gli **acidi grassi** vengono demoliti nella matrice mitocondriale dalla **β-ossidazione**, che li taglia a pezzi di **2 carboni** sotto forma di acetil-CoA, producendo a ogni giro **NADH e FADH₂**. L'acetil-CoA entra nel ciclo di Krebs e i coenzimi nella catena: la macchina è la stessa, cambia solo il modo di entrarci.

Gli acidi grassi sono ricchi di legami C–H, cioè molto **ridotti**, e per questo rendono molto più energia **per grammo** dei carboidrati. Hanno però un limite: il metabolismo dei grassi è **soltanto aerobio**. Senza ossigeno e senza mitocondri la β-ossidazione non parte — ed è il motivo per cui l'eritrocita, privo di mitocondri, può usare **solo** glucosio.

Gli **amminoacidi**, dopo la rimozione del gruppo amminico, forniscono scheletri carboniosi che entrano nel metabolismo come **piruvato**, **acetil-CoA** o direttamente come **intermedi del ciclo di Krebs** (α-chetoglutarato, succinil-CoA, fumarato, ossalacetato).

> **Da ricordare · Perché il Krebs è un incrocio**
>
> - **Riceve** acetil-CoA da glucosio (via PDH), da acidi grassi (β-ossidazione) e da alcuni amminoacidi.
> - **Fornisce** intermedi alle biosintesi: è anfibolico.
> - **Trasferisce** gli elettroni ai coenzimi, che li portano alla catena.
>
> È questo convergere di tutte le vie che gli vale il nome di **via comune finale dell'ossidazione**.

> **Dalla biologia alla medicina · Ipossia, malattie mitocondriali e ROS**
>
> In **ipossia** la catena rallenta: l'ATP cala, le pompe ioniche vanno in difficoltà, la glicolisi e il lattato aumentano, la cellula si gonfia, compare acidosi. I tessuti più vulnerabili sono **cuore e cervello**.
>
> Le **malattie mitocondriali** nascono da mutazioni di geni — mitocondriali o nucleari — che codificano componenti dei complessi, e colpiscono i tessuti ad alto fabbisogno energetico: cervello, muscolo, cuore. Il DNA mitocondriale ha **trasmissione materna**, perché i mitocondri dello zigote vengono dalla cellula uovo.
>
> Una piccola frazione di elettroni può **sfuggire** dalla catena e formare **radicali dell'ossigeno (ROS)**: in eccesso danneggiano lipidi, proteine e DNA. La cellula si difende con la superossido dismutasi, il **glutatione** (rigenerato grazie al NADPH) e altri antiossidanti — un altro posto in cui il NADPH mostra di essere il coenzima della riparazione e della sintesi.

## 17. La fotosintesi: la fase luminosa

Fin qui abbiamo visto come si **spende** il glucosio. Ora vediamo come si **costruisce**, a spese della luce.

L'equazione complessiva della fotosintesi è:

**6 CO₂ + 6 H₂O + luce → C₆H₁₂O₆ + 6 O₂**

### Dove avviene

Nel **cloroplasto**, un organello a doppia membrana che contiene un **terzo** sistema di membrane: i **tilacoidi**, sacchetti appiattiti impilati in **grana** e immersi in un fluido detto **stroma**.

La fotosintesi si divide in due blocchi, in due posti diversi:

- le **reazioni luminose**, nella membrana del **tilacoide**: producono **ATP, NADPH e O₂**;
- il **ciclo di Calvin**, nello **stroma**: usa ATP e NADPH per **fissare la CO₂**.

> **Attenzione all'esame · Non si dice «fase oscura»**
>
> Per il secondo blocco si preferisce **reazioni luce-indipendenti**. Non «avvengono al buio»: dipendono da ATP e NADPH, che vengono dalla luce, e diversi enzimi del ciclo sono essi stessi **attivati dalla luce**. Al buio, dopo poco, il ciclo si ferma.

### Pigmenti e fotosistemi

La luce è assorbita da **pigmenti**: le **clorofille a e b**, che assorbono soprattutto nel blu-viola e nel rosso, e i **carotenoidi**. Il **verde** è la parte dello spettro che viene assorbita poco e quindi **riflessa**: per questo le foglie ci appaiono verdi.

I pigmenti non lavorano sparsi: sono organizzati in **fotosistemi**. Molte molecole fanno da **antenna** — raccolgono i fotoni e passano l'energia per risonanza da una molecola all'altra — fino a un **centro di reazione**, una coppia speciale di clorofilla a che, eccitata, **cede un elettrone**.

- Centro di reazione del **fotosistema II**: **P680** (assorbe al massimo intorno a 680 nm).
- Centro di reazione del **fotosistema I**: **P700**.

### Lo schema a Z

Nel flusso **non ciclico** (o lineare) l'elettrone fa questo percorso:

**luce → P680 (fotosistema II)** → plastochinone → **citocromo b₆f** → plastocianina → **fotosistema I (P700)**, dove una **seconda** eccitazione luminosa lo porta a un livello energetico ancora più alto → ferredossina → **NADP⁺ → NADPH**

Disegnando i livelli energetici lungo il percorso viene una forma a **Z**: da qui il nome **schema a Z**. Due «salite» date dalla luce, e fra loro una «discesa» che pompa protoni.

> **Attenzione all'esame · Il II lavora prima del I**
>
> La numerazione è **storica**, segue l'ordine di scoperta. Funzionalmente il **fotosistema II agisce per primo** e il fotosistema I per secondo. È un dettaglio su cui le domande insistono.

> **Concetto chiave · L'ossigeno viene dall'acqua**
>
> P680, cedendo il suo elettrone, resta «scoperto» e deve rimpiazzarlo. Lo prende **dall'acqua**, che viene ossidata — un processo chiamato **fotolisi**:
>
> **2 H₂O → O₂ + 4 H⁺ + 4 e⁻**
>
> L'ossigeno che la fotosintesi libera deriva quindi dall'**H₂O**, **non dalla CO₂**. Lo si è dimostrato marcando l'acqua con l'isotopo **¹⁸O**: l'ossigeno prodotto risulta marcato. Se invece si marca la CO₂, l'ossigeno liberato non lo è — il suo ossigeno finisce nei carboidrati e nell'acqua prodotta.
>
> E i **protoni** liberati dalla fotolisi rimangono nel **lume** del tilacoide: contribuiscono al gradiente.

### Fotofosforilazione

Il **citocromo b₆f** pompa protoni nel **lume** del tilacoide; insieme ai protoni della fotolisi creano un **gradiente**: il lume diventa acido, lo **stroma** alcalino.

L'**ATP sintasi del cloroplasto** (**CF₀CF₁**) fa rientrare i protoni dal lume verso lo stroma e sintetizza **ATP**.

> **Concetto chiave · L'orientamento è invertito rispetto al mitocondrio**
>
> | | Mitocondrio | Cloroplasto |
> |---|---|---|
> | I protoni si accumulano | nello **spazio intermembrana** | nel **lume** del tilacoide |
> | L'ATP si forma | nella **matrice** | nello **stroma** |
>
> Il principio è identico: l'ATP si forma **sempre** nel compartimento **verso** il quale i protoni rientrano, cioè dove sporge la testa catalitica dell'enzima. Nel cloroplasto quel compartimento è lo stroma, ed è esattamente dove serve, perché lì lavora il ciclo di Calvin.

### Flusso ciclico e non ciclico

| | Fotosistemi coinvolti | Prodotti |
|---|---|---|
| **Non ciclico** (lineare) | PSII **e** PSI | **O₂ + NADPH + ATP** |
| **Ciclico** | **solo PSI** | **solo ATP** |

Nel flusso **ciclico** gli elettroni, invece di andare al NADP⁺, tornano dalla **ferredossina** al **citocromo b₆f**: contribuiscono al gradiente, e quindi all'ATP, ma non c'è fotolisi (**nessun O₂**) né riduzione del NADP⁺ (**nessun NADPH**).

A che serve? Il ciclo di Calvin consuma ATP e NADPH in rapporto **3 : 2**, e il solo flusso lineare produce un po' meno ATP di quanto ne serva: il flusso ciclico **aggiusta il rapporto**.

> **Errori frequenti · capitolo 17**
>
> - Dire che l'O₂ deriva dalla CO₂.
> - Parlare di «fase oscura» invece di reazioni luce-indipendenti.
> - Dire che il fotosistema II viene dopo il I.
> - Dimenticare che nel cloroplasto il gradiente è nel **lume** e l'ATP si forma nello **stroma**.

## 18. Il ciclo di Calvin

Il **ciclo di Calvin-Benson** avviene nello **stroma** e ha **tre fasi**.

**1. Fissazione.** La **RuBisCO** — nome per esteso: ribulosio-1,5-bisfosfato carbossilasi/ossigenasi — lega una **CO₂** al **RuBP** (ribulosio-1,5-bisfosfato, **5 C**), formando un intermedio instabile a 6 C che si scinde immediatamente in **due molecole di 3-fosfoglicerato (3-PGA)**, da 3 C ciascuna.

**2. Riduzione.** Ogni 3-PGA viene **fosforilato dall'ATP** e **ridotto dal NADPH** a **gliceraldeide-3-fosfato (G3P)**. Questa è la molecola-prodotto del ciclo: la stessa G3P che compare nella glicolisi, qui però costruita invece che demolita.

**3. Rigenerazione.** La maggior parte delle G3P, con un'altra serie di reazioni e con altro ATP, serve a **rigenerare il RuBP**, perché il ciclo possa ricominciare.

### Il bilancio: tre giri per una G3P

Per ogni **CO₂** fissata servono **3 ATP e 2 NADPH**. Ma una G3P ha **3 carboni**, quindi per ottenerne una **netta** servono **3 CO₂**, cioè **tre giri** del ciclo.

| Unità | CO₂ fissate | ATP | NADPH | Prodotto netto |
|---|---|---|---|---|
| 1 giro | 1 | 3 | 2 | — |
| **3 giri** | 3 | **9** | **6** | **1 G3P** (3 C) |
| **6 giri** | 6 | **18** | **12** | 2 G3P → **1 glucosio** (6 C) |

> **Attenzione all'esame · Il ciclo non produce glucosio**
>
> Il prodotto del ciclo di Calvin è la **G3P**. Da due G3P la pianta costruisce glucosio, e da lì amido, cellulosa, amminoacidi e tutto il resto — ma è un passaggio successivo, fuori dal ciclo.
>
> E attenzione a non confondere il bilancio per **3 CO₂** (9 ATP, 6 NADPH, una G3P) con quello per **6 CO₂** (18 ATP, 12 NADPH, un glucosio).

> **Approfondimento · RuBisCO e fotorespirazione**
>
> La RuBisCO non è un enzima perfetto: può legare **O₂** al posto della CO₂ (è l'attività **ossigenasica** che il suo nome porta con sé). Il risultato è la **fotorespirazione**, un processo che consuma energia senza fissare carbonio e abbassa la resa, tanto più quanto più la giornata è calda e secca.
>
> Alcune piante hanno strategie per concentrare la CO₂ intorno all'enzima: sono le piante **C₄** (mais, canna da zucchero) e **CAM** (piante grasse).
>
> Per questa lezione basta ricordare tre aggettivi: la RuBisCO è **lenta**, **abbondantissima** (è probabilmente la proteina più diffusa sulla Terra) e **non perfettamente specifica**.
>
> *Materiale integrativo.*

## 19. Mitocondrio e cloroplasto a confronto

| Carattere | **Mitocondrio** | **Cloroplasto** |
|---|---|---|
| Processo | respirazione cellulare (catabolismo) | fotosintesi (anabolismo) |
| Sorgente di elettroni | NADH, FADH₂ (dal cibo) | **H₂O** (dalla fotolisi) |
| Accettore finale | **O₂ → H₂O** | **NADP⁺ → NADPH** |
| Energia iniziale | chimica | **luminosa** |
| Gradiente protonico | accumulo nello **spazio intermembrana** | accumulo nel **lume** del tilacoide |
| Dove si forma l'ATP | **matrice** | **stroma** |
| Scambio di gas | consuma O₂, produce CO₂ | consuma CO₂, produce O₂ |
| Origine | endosimbiosi di un batterio aerobio | endosimbiosi di un cianobatterio |

Le due vie sono quasi **simmetriche**: la respirazione ossida molecole organiche e riduce O₂ ad acqua; la fotosintesi ossida l'acqua e riduce CO₂ a zuccheri.

Ma attenzione a non dire che una è l'inverso dell'altra: usano **enzimi diversi**, in **compartimenti diversi**, e nessuna delle due è il semplice film all'indietro della prima. Ciò che hanno davvero in comune è il **meccanismo**: elettroni che scendono di livello → gradiente di protoni → ATP sintasi.

## 20. Tre esercizi guidati sui bilanci

Qui il procedimento è scritto per intero. Prova a farli da solo, e solo dopo confronta.

**Esercizio 1 · Quanti ATP da una molecola di piruvato?**

*Dati:* 2,5 ATP per NADH, 1,5 per FADH₂, 1 GTP = 1 ATP.

- PDH: 1 NADH → 2,5
- Krebs, un giro: 3 NADH → 7,5; 1 FADH₂ → 1,5; 1 GTP → 1

Totale: 2,5 + 7,5 + 1,5 + 1 = **12,5 ATP per piruvato**.

*Verifica incrociata:* per glucosio i piruvato sono due → 25 ATP. Aggiungi i 2 ATP netti della glicolisi e i suoi 2 NADH (5 ATP con la navetta malato-aspartato): 25 + 2 + 5 = **32**. Torna con il bilancio totale della sezione 15.

**Esercizio 2 · Quanti protoni pompati per ossidare un glucosio?**

- 10 NADH × 10 H⁺ = 100 H⁺
- 2 FADH₂ × 6 H⁺ = 12 H⁺

Totale **112 H⁺** (supponendo che tutti i NADH, anche i citosolici, entrino dal complesso I). Con ≈ 4 H⁺ per ATP: circa **28 ATP ossidativi**, che sommati ai 4 diretti danno **32**.

*Con la navetta del glicerolo-3-fosfato* i 2 NADH citosolici entrano come FADH₂, cioè 6 H⁺ ciascuno: 8 × 10 + 4 × 6 = **104 H⁺**, circa 26 ATP ossidativi e **30** totali.

**Esercizio 3 · Quante CO₂ e quanti ATP per un glucosio fotosintetico?**

Un glucosio ha 6 C, quindi servono **6 CO₂** e **6 giri** del ciclo di Calvin. A 3 ATP e 2 NADPH per CO₂: **18 ATP e 12 NADPH**.

E quanto O₂ si libera? I 12 NADPH richiedono 24 elettroni; ogni O₂ prodotto dalla fotolisi libera 4 elettroni, quindi 24 : 4 = **6 O₂**. Che è esattamente quanto dice l'equazione complessiva: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.

> **Da ricordare · I concetti indispensabili**
>
> - L'ATP trasferisce energia **accoppiando** reazioni esergoniche a reazioni endergoniche, e si rigenera di continuo.
> - **NADH e FADH₂** portano elettroni alla catena; il **NADPH** fornisce potere riducente all'anabolismo.
> - **Glicolisi**: 2 ATP netti e 2 NADH per glucosio; il NAD⁺ va rigenerato (ossigeno o fermentazione).
> - **Krebs**: per acetil-CoA 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂.
> - **Catena**: protoni pompati **4 / 0 / 4 / 2**; O₂ accettore finale; l'ATP sintasi sfrutta il gradiente.
> - **Resa**: 30–32 ATP per glucosio (2,5 per NADH, 1,5 per FADH₂).
> - **Fotosintesi**: l'O₂ viene dall'**acqua**; il ciclo di Calvin spende 9 ATP e 6 NADPH per ogni G3P netta.

## 21. Schemi riassuntivi

### Le vie a confronto

| Via | Sede | Ossigeno | Entra | Esce | ATP diretto |
|---|---|---|---|---|---|
| Glicolisi | citosol | no | glucosio (6 C) | 2 piruvato, 2 NADH | 2 netti |
| Fermentazione | citosol | no | piruvato, NADH | lattato (o etanolo + CO₂), NAD⁺ | 0 |
| PDH | matrice | sì, indirettamente | piruvato | acetil-CoA, NADH, CO₂ | 0 |
| Krebs | matrice | sì, indirettamente | acetil-CoA | 3 NADH, 1 FADH₂, 1 GTP, 2 CO₂ (per giro) | 1 per giro |
| Catena + ATP sintasi | membrana interna | sì, è l'accettore finale | NADH, FADH₂, O₂ | H₂O, NAD⁺, FAD, **ATP** | oltre 25 per glucosio |
| Fase luminosa | tilacoide | lo **produce** | H₂O, luce, NADP⁺, ADP | O₂, NADPH, ATP | ATP per fotofosforilazione |
| Ciclo di Calvin | stroma | no | CO₂, ATP, NADPH | G3P, ADP, NADP⁺ | consuma ATP |

### Dove si trova cosa

| Compartimento | Che cosa avviene |
|---|---|
| Citosol | glicolisi, fermentazioni, parte citosolica delle navette |
| Membrana mitocondriale esterna | permeabile alle piccole molecole (porine) |
| Spazio intermembrana | accumulo di H⁺ (il gradiente) |
| Membrana mitocondriale interna | complessi I–IV, ubichinone, citocromo c, ATP sintasi |
| Matrice mitocondriale | PDH, ciclo di Krebs, β-ossidazione, DNA mitocondriale |
| Lume del tilacoide | accumulo di H⁺, fotolisi dell'acqua |
| Membrana del tilacoide | PSII, citocromo b₆f, PSI, ATP sintasi del cloroplasto |
| Stroma | ciclo di Calvin, formazione di ATP |

### Formulario del bilancio energetico

| Quantità | Valore |
|---|---|
| ATP per NADH mitocondriale | ≈ **2,5** (10 H⁺ pompati ÷ ≈ 4 H⁺ per ATP) |
| ATP per FADH₂ | ≈ **1,5** (6 H⁺ ÷ ≈ 4) |
| Glicolisi, per glucosio | 2 ATP netti + 2 NADH + 2 piruvato |
| PDH, per glucosio | 2 NADH + 2 CO₂ + 2 acetil-CoA |
| Krebs, per acetil-CoA | 3 NADH + 1 FADH₂ + 1 GTP + 2 CO₂ |
| Krebs, per glucosio | 6 NADH + 2 FADH₂ + 2 GTP + 4 CO₂ |
| Totale coenzimi per glucosio | 10 NADH + 2 FADH₂ |
| Resa totale | **32 ATP** (navetta malato-aspartato) · **30 ATP** (glicerolo-3-fosfato) · 36–38 valori tradizionali |
| Calvin, per CO₂ | 3 ATP + 2 NADPH |
| Calvin, per G3P netta (3 CO₂) | 9 ATP + 6 NADPH |
| Calvin, per glucosio (6 CO₂) | 18 ATP + 12 NADPH |
| ΔG°′ idrolisi dell'ATP | ≈ −30,5 kJ/mol (≈ −7,3 kcal/mol) |
| ΔE°′ da NADH a O₂ | 1,14 V, cioè ΔG°′ ≈ −220 kJ/mol per 2 e⁻ |

## 22. Glossario

| Termine | Definizione |
|---|---|
| **Anabolismo** | insieme delle vie che costruiscono molecole complesse consumando energia |
| **Anaplerosi** | reazioni che riforniscono il ciclo di Krebs dei suoi intermedi |
| **Antenna** | insieme di pigmenti che raccolgono la luce e la convogliano al centro di reazione |
| **ATP sintasi** | enzima che sintetizza ATP sfruttando il flusso di protoni a favore di gradiente |
| **Catabolismo** | insieme delle vie che demoliscono molecole liberando energia |
| **Chemiosmosi** | accoppiamento fra gradiente protonico e sintesi di ATP |
| **Coenzima Q (ubichinone)** | trasportatore mobile di elettroni nella membrana mitocondriale interna |
| **Disaccoppiante** | sostanza o proteina che dissipa il gradiente protonico senza produrre ATP |
| **Forza protonmotrice** | gradiente elettrochimico di protoni che alimenta l'ATP sintasi |
| **Fosforilazione ossidativa** | sintesi di ATP guidata dalla catena respiratoria |
| **Fotofosforilazione** | sintesi di ATP guidata dalla luce, nel cloroplasto |
| **Fotolisi dell'acqua** | ossidazione di H₂O nel fotosistema II, con formazione di O₂, H⁺ ed elettroni |
| **G3P** | gliceraldeide-3-fosfato: il prodotto netto del ciclo di Calvin |
| **Glicolisi** | via citosolica di 10 reazioni che converte il glucosio in due piruvato |
| **NAD⁺/NADH** | coppia redox che trasporta elettroni nel catabolismo |
| **NADP⁺/NADPH** | coppia redox che fornisce potere riducente all'anabolismo |
| **Navetta** | sistema che porta nel mitocondrio gli elettroni del NADH citosolico |
| **PDH** | complesso della piruvato deidrogenasi: piruvato → acetil-CoA |
| **RuBisCO** | enzima che fissa la CO₂ al RuBP nel ciclo di Calvin |

## 23. Parole da saper scrivere

In Biologia, **dieci** delle 31 domande della prova sono **a completamento**: la risposta la scrivi tu, e un errore di ortografia la annulla. Da questa lezione:

`esergonica` · `endergonica` · `ossidazione` · `riduzione` · `deidrogenasi` · `coenzima` · `glicolisi` · `piruvato` · `lattato` · `fermentazione` · `acetil-CoA` · `ossalacetato` · `citrato` · `isocitrato` · `α-chetoglutarato` · `succinil-CoA` · `succinato` · `fumarato` · `malato` · `anfibolico` · `anaplerotico` · `ubichinone` · `citocromo` · `chemiosmosi` · `matrice` · `creste` · `tilacoide` · `grana` · `stroma` · `clorofilla` · `carotenoidi` · `plastocianina` · `ferredossina` · `fotolisi` · `RuBisCO` · `gliceraldeide` · `ortofosfato` · `disaccoppiante` · `oligomicina` · `rotenone`

> **Attenzione all'esame · Maiuscole, sigle e trattini**
>
> - **NAD⁺** e **NADP⁺** si scrivono con il **più**: NAD e NADP da soli, in una risposta, sono ambigui (è la forma ossidata che porta la carica).
> - **acetil-CoA** vuole il **trattino** e la **A maiuscola** del coenzima A.
> - **α-chetoglutarato** si può scrivere anche *alfa-chetoglutarato*: scrivilo per esteso se non trovi la lettera greca.
> - **RuBisCO** e **RuBP** sono sigle: *rubisco* minuscolo si incontra spesso, ma la forma corretta è quella.

## 24. Mettiti alla prova

Le **quaranta domande** di questa lezione non stanno qui sotto: le trovi nel riquadro **«Ora provaci»** in fondo alla pagina, una alla volta, con la correzione e la spiegazione alla fine. Trenta sono a scelta multipla con cinque alternative, come nella prova vera; dieci chiedono di **scrivere** la risposta, come le domande a completamento.

Con domanda e soluzione sulla stessa pagina l'occhio arriva alla risposta prima che il ragionamento sia finito: si esce convinti di aver capito senza essersi mai messi alla prova.

Le ritrovi anche in **Esercitati → Biologia**.

Restano cinque **domande di ragionamento**, che non hanno una risposta da crocettare e si discutono a lezione. Provaci per iscritto: se sai rispondere a queste, il capitolo è tuo.

1. Perché un maratoneta con carenza di PDH (per esempio da deficit di tiamina) accumula lattato anche a riposo?
2. Se il complesso IV è bloccato dal cianuro, perché si ferma anche il ciclo di Krebs?
3. Perché un disaccoppiante aumenta il consumo di ossigeno ma riduce l'ATP?
4. Perché l'ossigeno prodotto nella fotosintesi non può derivare dalla CO₂?
5. Perché il flusso ciclico serve alla cellula vegetale, se non produce NADPH?

## Da verificare prima di pubblicare

Note per l'insegnante, non visibili agli studenti.

- **Il numero della lezione non coincide con quello del docente.** I file si chiamano `LEZIONE_04_METABOLISMO_*` e la dispensa in copertina scrive «Lezione 4», ma sul sito **SF-BIO-01-L04 è già «Lezione 4 · I virus»**: le quattro dispense precedenti sono albero della vita, molecole, procarioti e virus. Perciò questa è entrata come **L05, «Lezione 5»**. Se la numerazione del docente è quella giusta e sul sito va riallineata, si rinumera: va cambiato il codice di questo appunto e di quello dei virus, e aggiornato il `topic` delle domande collegate. È una decisione tua, non mia.
- **L'argomento di programma.** Il codice tiene questa dispensa nell'unità **SF-BIO-01** («Le basi dell'organizzazione biologica e molecolare della vita»), per non spezzare la serie delle lezioni del corso. Nella tassonomia MUR, però, mitocondri e cloroplasti cadono piuttosto in **SF-BIO-05** («Le strutture cellulari: biogenesi, morfologia e funzioni»). Se preferisci l'aderenza al syllabus, si sposta.
- **Il quiz della dispensa non è stato ricopiato nel testo, ed è un'altra versione.** Il capitolo 13 della dispensa ha **30 domande a quattro alternative** (A–D). L'esercitazione già caricata sul sito viene invece dal file `LEZIONE_04_METABOLISMO_DOMANDE.pdf` e ha **30 domande a cinque alternative + 10 a completamento**, cioè la forma della prova vera. Sono **gli stessi concetti nello stesso ordine**, in versione più vicina all'esame: per questo non ho caricato anche il quiz della dispensa, che avrebbe duplicato tutto con distrattori più facili. Se vuoi comunque la versione a quattro alternative come allenamento più semplice, si importa in mezz'ora.
- **Le cinque domande di ragionamento sono senza risposta, di proposito.** Le soluzioni ci sono (capitolo 14.2 della dispensa) ma non le ho messe nell'appunto: metterle due righe sotto la domanda vanifica l'esercizio, e la piattaforma non sa correggere una risposta aperta. I concetti che servono per rispondere sono tutti nelle spiegazioni delle quaranta domande dell'esercitazione. Se preferisci che le soluzioni siano visibili, si aggiungono in fondo.
- **Le figure non ci sono.** La dispensa cita 30 figure (`Figura 1.1`, `Figura 4.2`…) che sono le immagini delle slide: non si recuperano nella conversione. Dove la figura portava informazione — le due fasi della glicolisi, i protoni per complesso, le navette, lo schema a Z, il confronto mitocondrio/cloroplasto — **ho riscritto il contenuto come tabella o come elenco**, perché si legge anche da telefono. Mancano comunque il disegno della struttura dell'ATP, quello del mitocondrio, quello del cloroplasto e la mappa concettuale della slide 80: se li vuoi, vanno aggiunti come immagini a parte.
- **I numeri sono stati ricontrollati uno per uno.** Glicolisi 4 − 2 = 2; Krebs 3-1-1-2 per giro; protoni 4/0/4/2, quindi 10 e 6; 10 : 4 = 2,5 e 6 : 4 = 1,5; totale 4 + 25 + 3 = 32 con la navetta malato-aspartato e 4 + 20 + 6 = 30 con quella del glicerolo-3-fosfato; piruvato 12,5; Calvin 3 ATP + 2 NADPH per CO₂, quindi 9 + 6 per G3P e 18 + 12 per glucosio; 24 elettroni ÷ 4 = 6 O₂. Tutti coerenti con la dispensa e fra loro.
- **Due punti dove la dispensa stessa segnala un'incertezza**, e che ho riportato come tali: il numero di protoni del **complesso I** (3 o 4 per coppia di elettroni, discusso in letteratura) e il numero di **reazioni del ciclo di Krebs** (otto canoniche, nove nel libro di testo del corso, per una differenza di convenzione). Se a lezione hai dato un numero preciso, conviene allineare l'appunto e togliere l'alternativa, perché nelle domande a completamento una cifra diversa vale errore.
- **«Lattico deidrogenasi» o «lattato deidrogenasi».** La dispensa usa *lattico deidrogenasi* (sezione 7 dell'appunto, riquadro sull'eritrocita): l'ho lasciata come la scrive il docente. La forma più diffusa nei testi è *lattato deidrogenasi* (LDH). Da decidere quale usare, per coerenza con le esercitazioni.
- **ΔG°′ e l'apostrofo.** Nella conversione del PDF il simbolo dell'apice primo si staccava e finiva a inizio riga (si leggeva `ΔG° di circa ′`): nell'appunto è stato rimesso al posto giusto come **ΔG°′**. Se nelle slide quel simbolo non c'è, si può togliere e scrivere solo ΔG°.
- **Il valore «−50 kJ/mol» nelle condizioni cellulari** è nella dispensa ed è corretto come ordine di grandezza, ma è un dato che nei testi varia (−48 a −57 kJ/mol a seconda di pH, Mg²⁺ e rapporto ATP/ADP). L'appunto scrive «intorno a −50», senza spacciarlo per un valore esatto.
- **Effetto Warburg.** La dispensa lo spiega bene («non un'assenza di mitocondri»), e l'ho mantenuto: è un punto in cui gli studenti arrivano spesso con l'idea sbagliata. È però materia da oncologia, non da semestre filtro: se a lezione non l'hai trattato, il riquadro si taglia senza perdite.
- **Bibliografia non riportata nell'appunto.** Il capitolo 15 della dispensa elenca le fonti (libro di testo del corso pp. 130–149, JoVE, Lodish, Taiz, OpenStax, due articoli PMC sul complesso I, Govindjee per lo schema a Z). Negli appunti del sito le fonti stanno nel blocco iniziale del file, non nel testo visibile allo studente: se vuoi che le veda, si aggiunge una sezione finale.

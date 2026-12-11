---
codice: SF-FIS-02-L01
percorso: SEMESTRE_FILTRO
materia: Fisica
titolo: "Cinematica · Il moto rettilineo uniforme e uniformemente accelerato"
stato: bozza
fonti:
  - "Presentazione del docente: fisica_vettoriecinematica.pptx (40 diapositive, dicembre 2026), sbobinata per il sito"
  - "Appunto SF-FIS-01-L02 per il richiamo su scalari e vettori"
  - "Esercitazione in classe «Cinematica: il moto rettilineo uniforme» (16 quesiti del docente)"
---

**Come si descrive il moto di un corpo: posizione, velocità, accelerazione, e le due leggi orarie da cui discende tutto.** Lezione 3 del corso di Fisica, prima parte della meccanica.

**Come usare questa dispensa:** questa è la **sbobina della lezione**, ricostruita dalle diapositive del docente: l'ordine è il suo, le parole sono state scritte per essere lette. Le formule, che nelle slide sono immagini, sono state riscritte per intero. Studia una sezione alla volta con carta e penna: la cinematica si impara facendo i conti, non leggendoli. Le sezioni 2 e 3 sembrano filosofia e invece sono la parte che all'esame si sbaglia di più. Per le domande, premi **«Ora provaci»** in fondo alla pagina. Se non hai letto **Grandezze fisiche, misura ed errori**, leggila prima: qui si danno per note le unità di misura, le conversioni e i vettori.

## 1. Che cos'è la cinematica

La **cinematica** è la parte della meccanica che **descrive** il moto: dove si trova un corpo, quanto velocemente si sposta, come cambia la sua velocità.

Non si chiede **perché** il corpo si muove. Di quello si occupa la **dinamica**, con le forze e i princìpi di Newton, che vengono dopo. La distinzione è utile tenerla da subito: in cinematica non compaiono né forze né masse. Si parla solo di **spazio** e **tempo**.

Le tre grandezze di tutto il capitolo sono:

| Grandezza | Che cosa dice | Unità (S.I.) |
|---|---|---|
| **posizione** *s* | dove si trova il corpo | metro (m) |
| **velocità** *v* | quanto rapidamente cambia la posizione | metro al secondo (m/s) |
| **accelerazione** *a* | quanto rapidamente cambia la velocità | metro al secondo quadrato (m/s²) |

Ognuna è la «rapidità di variazione» di quella sopra. Se tieni presente questa catena — posizione → velocità → accelerazione — la struttura del capitolo è già chiara.

## 2. Il moto è relativo: il sistema di riferimento

Il docente apre la lezione con una domanda, e conviene fermarsi a pensarci prima di leggere la risposta.

> Sei fermo in stazione, seduto su un treno, e dal finestrino vedi l'altro treno che si muove. Senza guardare nient'altro — né la banchina, né un palo, né il cielo — **sei in grado di dire quale dei due treni si stia muovendo davvero?**

No. E non perché manchino informazioni che potresti procurarti: **la domanda, così posta, non ha risposta**. Dire «questo corpo è in moto» senza dire *rispetto a che cosa* non significa nulla.

Da qui la definizione:

> **Concetto chiave · Moto relativo**
>
> Un corpo è in **moto relativo** quando, al trascorrere del tempo, **cambia la sua posizione nello spazio rispetto a un altro corpo**.
>
> Ha senso parlare di moto **solo** dopo aver fissato un secondo corpo rispetto al quale valutarlo. Quel riferimento si chiama **sistema di osservazione** (o sistema di riferimento).

Questo non è un cavillo: è ciò che rende possibile misurare. Fissare un sistema di riferimento vuol dire scegliere tre cose:

1. un **origine**, cioè il punto da cui si contano le posizioni (la posizione 0);
2. un **verso positivo**, perché «5 metri a destra» e «5 metri a sinistra» non sono lo stesso posto;
3. un **istante iniziale**, l'istante che chiamiamo t = 0.

Tutti i numeri che scriverai dopo — posizioni, velocità, accelerazioni — hanno senso **solo** rispetto a quella scelta. Cambiare riferimento cambia i numeri, e questa non è un'imprecisione: è il modo in cui funziona la fisica.

> **Attenzione all'esame**
>
> Due passeggeri seduti nello stesso vagone sono **fermi** l'uno rispetto all'altro e **in moto a 300 km/h** rispetto alla stazione. Entrambe le affermazioni sono vere insieme. Quando una domanda dà una velocità, chiediti sempre **rispetto a quale riferimento** è misurata.

## 3. Il punto materiale

Seconda semplificazione, e anche questa è una scelta deliberata.

Il docente prende l'esempio di un ciclista in gara. Per studiarne la corsa, che cosa serve davvero sapere? La **posizione** del ciclista istante per istante. Il movimento dei pedali, la rotazione del manubrio, le braccia che si spostano: tutto questo non cambia la risposta alla domanda «dov'è arrivato e quando».

Allora si immagina il ciclista come se fosse **un punto**. Questa è la semplificazione del **punto materiale**: un corpo di cui si considera soltanto la posizione, e nel quale si pensa concentrata tutta la massa, trascurandone forma e dimensioni.

Quando è lecito farlo? Quando le dimensioni del corpo sono **piccole rispetto al moto che si studia**:

- la Terra attorno al Sole: la Terra è un punto (il suo diametro è 1/10 000 dell'orbita);
- un'automobile su un viaggio di 200 km: è un punto;
- la stessa automobile che fa manovra in un parcheggio: **non** è un punto, qui la forma conta.

> **Da ricordare**
>
> Il punto materiale non è un'approssimazione «grossolana»: è il modello che rende il problema risolvibile. Tutta la cinematica di questo capitolo è cinematica **del punto materiale**.

## 4. Posizione, spostamento, traiettoria

Con un riferimento fissato e un punto materiale da seguire, si possono definire le grandezze.

- La **posizione** *s* è la distanza dall'origine, con il segno dato dal verso positivo. Non è una proprietà del corpo: è una coordinata.
- La **traiettoria** è la linea che il punto descrive muovendosi. In questo capitolo è sempre una **retta**: per questo si parla di **moti unidimensionali** o **rettilinei**, e basta una sola coordinata *s*.
- Lo **spostamento** Δs è la **variazione di posizione**: Δs = s₂ − s₁. Ha un segno, e dipende **solo dai due estremi**, non dal percorso fatto in mezzo.

La lettera greca Δ (delta) significa sempre «variazione di», e si legge come «valore finale meno valore iniziale».

> **Attenzione all'esame · Spostamento e distanza percorsa non sono la stessa cosa**
>
> Fai 100 m verso destra e poi 100 m verso sinistra, tornando al punto di partenza.
>
> - La **distanza percorsa** è **200 m**: è un numero positivo, uno scalare, e conta tutta la strada fatta.
> - Lo **spostamento** è **zero**: la posizione finale coincide con quella iniziale.
>
> Da qui una conseguenza che le domande sfruttano: in un percorso chiuso, di andata e ritorno, la **velocità media calcolata come spostamento diviso tempo è nulla**, pur avendo camminato per mezz'ora. La velocità media di cui si parla in questo capitolo è sempre quella definita dallo spostamento.

## 5. Il diagramma orario

Qui comincia il metodo del docente: prima si **misura**, poi si disegna, e solo alla fine si scrive la formula.

Misuriamo la posizione del ciclista **ogni 20 secondi** e scriviamo i dati in tabella:

| t (s) | 0 | 20 | 40 | 60 | 80 | 100 |
|---|---|---|---|---|---|---|
| **s (m)** | 0 | 50 | 75 | 143 | 249 | 263 |

Se questi punti si riportano su un grafico con il **tempo sull'asse orizzontale** e la **posizione sull'asse verticale**, si ottiene il **diagramma orario**: la rappresentazione grafica di come la posizione cambia nel tempo.

Guarda la tabella e calcola quanta strada il ciclista fa in ciascun intervallo di 20 secondi: 50 m, poi 25, poi 68, poi 106, poi 14. **In intervalli di tempo uguali percorre spazi diversi.** Un moto fatto così si chiama **moto vario**.

> **Concetto chiave · Che cosa si legge in un diagramma orario**
>
> - Un tratto che **sale** = il corpo si allontana dall'origine nel verso positivo.
> - Un tratto **orizzontale** = il corpo è **fermo** (il tempo passa, la posizione no).
> - Un tratto che **scende** = il corpo torna indietro.
> - **Quanto è inclinato** il grafico dice **quanto è veloce** il corpo. Questa è l'idea da cui nasce tutto il resto.

## 6. La velocità media

La prima domanda ragionevole da fare ai dati è: quanto è stato veloce, in media?

> **Velocità media** = rapporto fra lo **spazio percorso** e l'**intervallo di tempo** impiegato a percorrerlo.
>
> **v_m = Δs / Δt**

L'unità del S.I. è il **metro al secondo (m/s)**, perché è un rapporto fra metri e secondi.

Applichiamola al nostro ciclista, intervallo per intervallo — sono i conti che il docente fa sulla diapositiva:

| Intervallo (s) | Tragitto (m) | v_m (m/s) |
|---|---|---|
| 0 – 20 | 50 | 2,50 |
| 20 – 40 | 25 | 1,25 |
| 40 – 60 | 68 | 3,40 |
| 60 – 80 | 106 | 5,30 |
| 80 – 100 | 14 | 0,70 |

Il risultato è il punto della sezione: **nel moto vario la velocità media non è costante**. Dipende dall'intervallo che scegli. Dire «la velocità media del ciclista è 3,40 m/s» senza dire *fra quali istanti* è un'affermazione incompleta.

> **Attenzione all'esame · La velocità media non è la media delle velocità**
>
> Se percorri metà strada a 40 km/h e l'altra metà a 60 km/h, la velocità media **non** è 50 km/h. Bisogna tornare alla definizione: spazio **totale** diviso tempo **totale** — e il tempo passato a 40 km/h è maggiore, quindi pesa di più. (Il risultato esatto è 48 km/h.)
>
> Mediare le velocità è l'errore più comune dell'intero capitolo.

## 7. La velocità istantanea

La velocità media risponde a «quanto sei andato veloce in quel tratto». Ma il tachimetro di un'auto risponde a un'altra domanda: **quanto vai veloce adesso**. Come si definisce quell'«adesso»?

L'idea del docente è di **rimpicciolire l'intervallo**. Riprendiamo il ciclista all'istante t₀ e calcoliamo la velocità media su intervalli sempre più corti che partono da lì:

| Δt (s) | Δs (m) | v (m/s) |
|---|---|---|
| 20 | 50 | 2,50 |
| 15 | 37 | 2,46 |
| 10 | 25 | 2,50 |
| 5 | 13 | 2,60 |
| 1 | 2 | 2,00 |

Al diminuire di Δt diminuisce anche Δs, ma il loro **rapporto** tende a stabilizzarsi intorno a un valore: quello è la velocità **in quell'istante**.

> **Concetto chiave · Velocità istantanea**
>
> La **velocità istantanea** è il valore a cui tende la velocità media quando l'intervallo di tempo Δt diventa **molto piccolo** (tende a zero).
>
> **v = Δs / Δt**, con Δt → 0
>
> Sul diagramma orario corrisponde alla **pendenza della curva in quel punto**: più il grafico è ripido, più il corpo è veloce.

Da qui, una definizione che classifica i moti:

> **Se il rapporto Δs / Δt è lo stesso qualunque intervallo di tempo si scelga, il moto si dice UNIFORME.** A quel rapporto costante si dà il nome di **velocità**.

Nel moto uniforme, cioè, velocità media e velocità istantanea **coincidono** e non c'è bisogno di distinguerle. È il caso della sezione 9.

## 8. L'accelerazione

La velocità istantanea, in generale, cambia nel tempo: è una funzione del tempo, **v = v(t)**. La grandezza che misura **quanto rapidamente cambia** è l'accelerazione, e si costruisce esattamente come la velocità, ma un piano più in alto.

> **Accelerazione media** nell'intervallo Δt:
>
> **a_m = Δv / Δt**
>
> **Accelerazione istantanea**: il valore a cui tende l'accelerazione media quando Δt tende a zero.

L'unità è il **metro al secondo quadrato (m/s²)**, che si legge «metri al secondo, ogni secondo»: un'accelerazione di 3 m/s² significa che ogni secondo la velocità aumenta di 3 m/s.

Il **segno** dell'accelerazione dice che cosa sta succedendo alla velocità:

- se v′ > v, allora **Δv > 0** e **a > 0**: moto **accelerato**;
- se v′ < v, allora **Δv < 0** e **a < 0**: moto **decelerato** (o ritardato).

E se l'accelerazione **non cambia** nel tempo, il moto prende un nome:

- **moto uniformemente accelerato**: a costante, a > 0;
- **moto uniformemente decelerato**: a costante, a < 0.

> **Attenzione all'esame · Accelerazione nulla non vuol dire fermo**
>
> a = 0 significa che la **velocità non cambia**: il corpo può essere fermo (v = 0) oppure muoversi a velocità costante, anche altissima. Un'auto a 130 km/h in autostrada, con il tachimetro immobile, ha accelerazione **zero**.
>
> E un corpo può avere **velocità zero e accelerazione diversa da zero**: è il caso del sasso lanciato in alto, nell'istante in cui si ferma in cima prima di ricadere. In quell'istante v = 0 ma a = g.

## 9. Il moto uniforme (moto rettilineo uniforme)

Il **moto uniforme** è il moto con **velocità costante**. Vediamolo come lo costruisce il docente: prima il grafico, poi l'equazione.

### Il diagramma orario è una retta

Nel moto uniforme il rapporto Δs/Δt è lo stesso per ogni intervallo, e questo ha una conseguenza immediata sul grafico: i punti stanno **su una retta**.

I numeri dell'esempio del docente:

| Intervallo | Spazio | Δs / Δt |
|---|---|---|
| Δt₀ = 10 s | Δs₀ = 45 m | **4,5 m/s** |
| Δt = 20 s | Δs = 90 m | **4,5 m/s** |
| Δt′ = 40 s | Δs′ = 180 m | **4,5 m/s** |

Tre intervalli diversi, un solo valore. Quel rapporto costante, in geometria, si chiama **pendenza** della retta.

> **Concetto chiave**
>
> Nel moto uniforme la **velocità è la pendenza costante della retta** che rappresenta il diagramma orario.
>
> Retta più inclinata = corpo più veloce. Retta orizzontale = corpo fermo. Retta che scende = corpo che torna verso l'origine (velocità negativa).

### L'equazione oraria

Dalla definizione di velocità, v = Δs/Δt, si ricava la legge che dà la posizione a ogni istante. Scriviamo Δs = s − s₀ e Δt = t (prendendo t = 0 come istante iniziale):

**v = (s − s₀) / t** → **s − s₀ = v · t** → 

> **Equazione oraria del moto uniforme**
>
> **s = s₀ + v · t**
>
> dove **s₀** è la posizione all'istante t = 0, detta **posizione iniziale**.
>
> Se il corpo parte **dall'origine**, cioè s₀ = 0, l'equazione si riduce a **s = v · t**.

Le due forme sono la stessa cosa: s₀ serve quando all'istante zero il punto materiale **non si trova nell'origine** del sistema di osservazione.

Il docente lo mostra con due famiglie di grafici:

- cinque rette che partono dall'origine con velocità 30, 60, 90, 120, 150 km/h: **cambia la pendenza**, cioè la velocità;
- due rette parallele con la stessa velocità di 30 km/h, una con s(0) = 0 km e l'altra con s(0) = 2 km: **stessa pendenza, quota di partenza diversa**. Il secondo corpo è semplicemente partito 2 km più avanti.

### I due grafici del moto uniforme

| | Che forma ha | Perché |
|---|---|---|
| **posizione-tempo** (s, t) | **retta inclinata** | la posizione cresce a ritmo costante |
| **velocità-tempo** (v, t) | **retta orizzontale** | la velocità non cambia |

Nel grafico velocità-tempo, l'**area** del rettangolo sotto la linea (base t, altezza v) vale v · t, cioè **lo spazio percorso**. Ci torniamo alla sezione 11: è una regola che vale per tutti i moti.

## 10. Il moto uniformemente accelerato

Ora l'accelerazione è costante e diversa da zero.

> **Attenzione all'esame · Qui la retta è nell'altro grafico**
>
> Nel moto uniformemente accelerato è il grafico **velocità-tempo** a essere una **retta**, **non** il diagramma orario. Il diagramma orario (posizione-tempo) è una **parabola**.
>
> Il docente lo scrive esplicitamente sulla diapositiva, perché è lo scambio che si fa più spesso: «moto accelerato, quindi la retta…» — sì, ma nel grafico della **velocità**.

I numeri dell'esempio:

| t (s) | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| **v (m/s)** | 0 | 3 | 6 | 9 | 12 |

Ogni secondo la velocità aumenta di 3 m/s: l'accelerazione è **a = Δv/Δt = 3 m/s²**, costante. I punti (t, v) stanno su una retta di pendenza 3.

### Le tre leggi

**1. Come cambia la velocità.** Dalla definizione a = Δv/Δt, con Δv = v − v₀:

> **v = v₀ + a · t**
>
> Con partenza da fermo (v₀ = 0): **v = a · t**.

**2. Come cambia la posizione** (la legge oraria):

> **s = s₀ + v₀ · t + ½ · a · t²**
>
> Con partenza dall'origine e da fermo (s₀ = 0, v₀ = 0): **s = ½ · a · t²**.

Il termine ½ a t² è la novità rispetto al moto uniforme, ed è anche il motivo per cui il diagramma orario è una parabola: la posizione dipende dal **quadrato** del tempo.

**3. La legge senza il tempo.** Combinando le due precedenti si elimina t, e si ottiene una relazione utilissima quando il tempo non è noto né richiesto:

> **v² = v₀² + 2 · a · Δs**

Se **a < 0** (moto decelerato) le formule sono le stesse: basta mettere il valore dell'accelerazione **con il suo segno**. Non esistono «formule della decelerazione» a parte.

### Perché compare quel ½

Vale la pena capirlo invece di impararlo a memoria, ed è la domanda che il docente lascia aperta sulla diapositiva «per calcolare lo spazio percorso bisogna tenere presente che…».

Nel moto uniformemente accelerato la velocità cresce **linearmente**: parte da v₀ e arriva a v. Allora la sua **media** è semplicemente la media dei due estremi:

v_media = (v₀ + v) / 2

E lo spazio percorso è velocità media × tempo:

Δs = [(v₀ + v) / 2] · t

Sostituendo v = v₀ + a t:

Δs = [(v₀ + v₀ + a t) / 2] · t = **v₀ t + ½ a t²**

Il ½ non è un coefficiente arbitrario: viene dalla **media fra velocità iniziale e finale**. Sul grafico velocità-tempo è la stessa cosa dell'**area di un triangolo**, base per altezza **diviso due**.

## 11. L'area sotto il grafico velocità-tempo

Questa regola vale per qualunque moto, e nei test compare spesso come domanda sul grafico.

> **Concetto chiave**
>
> Nel grafico **velocità-tempo**, l'**area** compresa fra la linea e l'asse dei tempi è lo **spazio percorso**.
>
> - Moto **uniforme**: l'area è un **rettangolo** → Δs = v · t.
> - Moto **uniformemente accelerato da fermo**: l'area è un **triangolo** → Δs = ½ · v · t = ½ · a · t².
> - Moto accelerato con v₀ ≠ 0: l'area è un **trapezio** → rettangolo (v₀ t) + triangolo (½ a t²).

Le tre formule della sezione 10 e le tre figure geometriche sono la stessa affermazione detta in due modi.

## 12. La caduta dei gravi

L'ultima diapositiva porta il discorso sul caso particolare più importante: la caduta libera.

Il problema è antico. **Galileo** lo studiò non lasciando cadere i corpi — troppo veloce per i cronometri del Seicento — ma facendo rotolare una sfera su un **piano inclinato**, dove lo stesso moto avviene «rallentato» e si può misurare.

Il risultato degli esperimenti è questo:

> **Concetto chiave · La caduta dei gravi**
>
> I corpi cadono con **accelerazione costante**, la stessa per tutti, chiamata **accelerazione di gravità**:
>
> **g = 9,8 m/s²**
>
> La caduta libera è quindi un **moto uniformemente accelerato** con a = g. Le leggi sono quelle della sezione 10, con g al posto di a: partendo da fermo,
>
> **v = g · t** e **h = ½ · g · t²**

Due conseguenze da capire bene.

- L'accelerazione **non dipende dalla massa**: una piuma e una palla di piombo, **in assenza di aria**, cadono insieme. Che nella realtà la piuma arrivi dopo è colpa della resistenza dell'aria, non della sua massa.
- Il **verso** di g è sempre verso il basso. Se scegli come positivo il verso verso l'alto, nelle formule va scritto **a = −9,8 m/s²**: è la scelta del riferimento (sezione 2) che decide il segno.

> **Attenzione all'esame · Il valore di g**
>
> Nelle prove si trova **9,8 m/s²** (il valore della lezione), a volte **9,81**, e spesso approssimato a **10 m/s²** per fare i conti a mente. Guarda sempre che valore dà il testo: se non lo dà, usa 9,8.

## 13. Un richiamo necessario: km/h e m/s

Non è una formula della cinematica, ma senza questa conversione metà degli esercizi non si chiudono, e all'esame è una delle richieste più frequenti.

Un chilometro all'ora è 1000 metri in 3600 secondi:

1 km/h = 1000 m / 3600 s = 1/3,6 m/s ≈ 0,278 m/s

> **Da ricordare**
>
> - da **km/h a m/s**: si **divide per 3,6**
> - da **m/s a km/h**: si **moltiplica per 3,6**
>
> Qualche valore utile da riconoscere a vista: 36 km/h = 10 m/s · 72 km/h = 20 m/s · 90 km/h = 25 m/s · 108 km/h = 30 m/s.

Il controllo di coerenza, se hai un dubbio sul verso della conversione: il numero in **km/h è sempre il più grande** dei due (3,6 volte), perché un'ora è molto più lunga di un secondo.

## 14. Un richiamo sui vettori

La prima parte della lezione del docente ripercorre scalari e vettori, che hai già nell'appunto **Grandezze fisiche, misura ed errori · Scalari e vettori**. Qui basta richiamare le quattro cose che servono nella cinematica.

- Un **vettore** è caratterizzato da **modulo**, **direzione** e **verso** (e, quando conta, dal punto di applicazione). Si scrive con una freccia sopra, v⃗, o in grassetto; il solo modulo si scrive v oppure |v⃗|.
- Due vettori sono **uguali** se hanno modulo, direzione e verso uguali — anche se sono applicati in punti diversi. Il vettore **opposto** di v⃗ è −v⃗: stesso modulo, stessa direzione, **verso opposto**. Due vettori opposti hanno **risultante nulla**.
- **Direzione** e **verso** non sono sinonimi: la direzione è la retta (verticale, orizzontale, inclinata di 30°), il verso è uno dei due sensi di percorrenza su quella retta. Due vettori su una stessa retta hanno la **stessa direzione** anche se puntano in parti opposte.
- Un vettore si può **scomporre** in due componenti perpendicolari rispetto a una direzione scelta: v_∥ = v · cos α e v_⊥ = v · sen α, dove α è l'angolo fra il vettore e quella direzione.

Perché serve qui: **spostamento, velocità e accelerazione sono vettori**. Nel moto rettilineo, però, la direzione è una sola — la retta della traiettoria — e tutta l'informazione vettoriale si riduce a un **segno**: più se il corpo va nel verso positivo, meno se va nell'altro. È il motivo per cui in questo capitolo si può lavorare con numeri e non con frecce.

L'unità di misura di una grandezza vettoriale, infine, è l'unità con cui si esprime il suo **modulo**: la velocità si misura in m/s, che sia scritta come vettore o come numero.

## 15. Esercizi guidati

Il procedimento è scritto per intero: prova prima da solo.

**1. Conversione e moto uniforme.**

*Un'auto viaggia a velocità costante di 72 km/h. Quanta strada percorre in 15 secondi?*

Prima la conversione: 72 : 3,6 = **20 m/s**. Poi l'equazione oraria con s₀ = 0:

s = v · t = 20 · 15 = **300 m**

Il controllo: 15 secondi sono un quarto di minuto, a 20 m/s fanno 300 m. Ragionevole.

**2. Moto uniforme con posizione iniziale.**

*Due ciclisti vanno nello stesso verso a 4,5 m/s. Il primo parte dall'origine, il secondo da 2 km più avanti. Dove si trovano dopo 10 minuti? Il primo raggiunge il secondo?*

Dieci minuti sono 600 s.

- primo: s = 0 + 4,5 · 600 = **2700 m**
- secondo: s = 2000 + 4,5 · 600 = **4700 m**

La distanza fra loro è 4700 − 2700 = **2000 m**, la stessa di prima. **Non lo raggiunge mai**: con la stessa velocità le due rette del diagramma orario sono **parallele** e non si incontrano.

**3. Moto uniformemente accelerato da fermo.**

*Un corpo parte da fermo con accelerazione costante di 3 m/s². Quanto vale la sua velocità dopo 4 s, e quanta strada ha percorso?*

v = a · t = 3 · 4 = **12 m/s**

s = ½ · a · t² = ½ · 3 · 16 = **24 m**

Verifica con la velocità media: la velocità è passata da 0 a 12 m/s, quindi in media 6 m/s; 6 · 4 = 24 m. Torna.

**4. La legge senza il tempo.**

*Un'auto a 20 m/s frena con accelerazione costante e si arresta in 50 m. Quanto vale l'accelerazione?*

Si arresta, quindi v = 0. Uso v² = v₀² + 2 a Δs:

0 = 20² + 2 · a · 50 → 0 = 400 + 100 a → a = **−4 m/s²**

Il segno meno dice che l'accelerazione è opposta al moto: sta frenando. Il valore assoluto, 4 m/s², è l'intensità della decelerazione.

**5. Caduta libera.**

*Un sasso cade da un ponte e tocca l'acqua dopo 2 s. Quant'è alto il ponte, e con che velocità arriva? (g = 9,8 m/s²)*

h = ½ · g · t² = ½ · 9,8 · 4 = **19,6 m**

v = g · t = 9,8 · 2 = **19,6 m/s** (cioè circa 70 km/h)

Che i due numeri vengano uguali è una coincidenza del caso t = 2 s, non una regola.

## 16. Riepilogo: le formule da sapere

| | **Moto uniforme** (a = 0) | **Moto uniformemente accelerato** (a costante) |
|---|---|---|
| Velocità | **v costante** | **v = v₀ + a t** |
| Posizione | **s = s₀ + v t** | **s = s₀ + v₀ t + ½ a t²** |
| Senza il tempo | — | **v² = v₀² + 2 a Δs** |
| Grafico s-t | retta inclinata | **parabola** |
| Grafico v-t | retta **orizzontale** | **retta inclinata** (pendenza = a) |
| Spazio = area sotto v-t | rettangolo | triangolo (o trapezio se v₀ ≠ 0) |

| Definizione | Formula | Unità |
|---|---|---|
| velocità media | v_m = Δs / Δt | m/s |
| velocità istantanea | v = Δs / Δt con Δt → 0 | m/s |
| accelerazione media | a_m = Δv / Δt | m/s² |
| caduta libera | a = g = 9,8 m/s² | m/s² |
| conversione | km/h → m/s: **: 3,6** | — |

## 17. Errori tipici

- **Mediare le velocità** invece di fare spazio totale diviso tempo totale (sezione 6).
- **Confondere spostamento e distanza percorsa**: in un andata e ritorno lo spostamento è nullo.
- **Scambiare i grafici**: nel moto uniformemente accelerato la retta è nel grafico **velocità-tempo**; il diagramma orario è una parabola.
- **Dimenticare la conversione** km/h → m/s prima di usare le formule: mescolare unità diverse nella stessa formula dà risultati senza senso.
- **Dimenticare il ½** nella legge oraria del moto accelerato, o metterlo anche davanti a v₀ t.
- **Dimenticare v₀ e s₀** quando il corpo non parte da fermo o non parte dall'origine.
- **Trattare la decelerazione come una formula a parte**: è la stessa, con a negativa.
- **Pensare che a = 0 significhi corpo fermo** (sezione 8).
- **Credere che i corpi pesanti cadano più in fretta**: in assenza d'aria cadono insieme.
- **Non dichiarare il sistema di riferimento** e poi non sapere che segno dare a g o a una velocità.

## 18. Parole da saper scrivere

In Fisica, **16** delle 31 domande della prova sono a completamento: la risposta la scrivi tu, e un errore di ortografia la annulla. Da questa lezione:

`cinematica` · `dinamica` · `traiettoria` · `spostamento` · `diagramma orario` · `pendenza` · `velocità media` · `velocità istantanea` · `accelerazione` · `uniforme` · `uniformemente accelerato` · `decelerato` · `punto materiale` · `sistema di riferimento` · `moto relativo` · `caduta libera` · `grave` · `parabola` · `modulo` · `direzione` · `verso`

> **Attenzione all'esame · Le unità**
>
> - **m/s** e **m/s²**: il secondo è «metri al secondo **quadrato**», non «al secondo per secondo» e non «m²/s».
> - **km/h** si scrive così, non «kmh» né «Km/h»: il simbolo del chilo è **k** minuscolo.
> - Una velocità senza unità non è una risposta: 20 m/s e 20 km/h differiscono di un fattore 3,6.

## 19. Mettiti alla prova

Le domande di questa lezione non stanno qui sotto: le trovi in **Esercitati → Fisica**, una alla volta, con la correzione e la spiegazione alla fine. Sono due esercitazioni, una per metà della lezione.

- **Cinematica: il moto rettilineo uniforme** — le **sedici domande** svolte in classe, tutte da **scrivere**, come le domande a completamento della prova vera. È quella che trovi anche nel riquadro **«Ora provaci»** in fondo a questa pagina.
- **Cinematica: moto accelerato e caduta dei gravi** — **ventidue domande** sulle sezioni 8–13: dieci a scelta multipla sui concetti e sulla lettura dei grafici, dodici a completamento con i conti.

Fai la prima dopo aver letto fino alla sezione 9, la seconda quando arrivi in fondo.

Con domanda e soluzione sulla stessa pagina l'occhio arriva alla risposta prima che il ragionamento sia finito: si esce convinti di aver capito senza essersi mai messi alla prova.

## Da verificare prima di pubblicare

Note per l'insegnante, non visibili agli studenti.

- **Questa è una sbobina, non una conversione.** Le 40 diapositive sono quasi tutte titoli, schemi e grafici: il testo continuo non c'era, e il discorso è stato **ricostruito** seguendo l'ordine delle slide. Dove la diapositiva poneva una domanda senza rispondere (i due treni, il ciclista, «per calcolare lo spazio percorso bisogna tenere presente che…») ho scritto la risposta come la darebbe la lezione. **Va riletta sapendo questo**: se a lezione una spiegazione è stata data diversamente, qui si corregge.
- **Tutte le formule mancavano.** Nelle slide le equazioni sono **immagini**: nell'estrazione del testo non si recupera nulla. Compaiono righe come «L'equazione oraria diventa:» seguite dal vuoto. Le ho **riscritte io**: s = s₀ + v t, v = v₀ + a t, s = s₀ + v₀ t + ½ a t², v² = v₀² + 2 a Δs, v = g t, h = ½ g t². Sono le forme standard e sono coerenti fra loro, ma **vanno confrontate con le slide** per verificare le lettere usate a lezione (per esempio se la posizione iniziale è scritta s₀ o x₀).
- **La derivazione del ½ è una mia aggiunta** (sezione 10). Nelle slide non c'è: c'è solo la frase sospesa «bisogna tenere presente che:» con la formula come immagine. Ho messo il passaggio dalla velocità media perché evita di impararlo a memoria. Se a lezione è stato ricavato con l'area del grafico, il testo si allinea in due minuti.
- **La legge v² = v₀² + 2aΔs non è nelle slide**, o almeno non nel testo recuperabile. L'ho aggiunta perché nelle prove ufficiali serve quasi sempre (l'esercizio 4 non si risolve altrimenti). **Da confermare** che sia stata data a lezione, altrimenti va segnata come «formula in più».
- **Le prime 15 diapositive non sono in questo appunto.** Sono grandezze fisiche, definizione operativa, S.I., grandezze derivate, prefissi, conversioni, unità pratiche (litro, tempo) e leggi fisiche: tutto già scritto, e più in dettaglio, nell'appunto **SF-FIS-01-L02**. Ricopiarle qui avrebbe creato due versioni della stessa cosa da tenere allineate. Nella sezione 13 ho tenuto solo la conversione km/h ↔ m/s, perché senza quella gli esercizi di cinematica non si fanno. **Se preferisci che questa dispensa sia autosufficiente**, le sezioni si riportano.
- **Le diapositive 16–24 sui vettori** (modulo/direzione/verso, vettori uguali e opposti, regola del parallelogramma, differenza, scomposizione, prodotto per uno scalare, prodotto scalare) sono anch'esse già in SF-FIS-01-L02, sezioni 14–17. Qui sono condensate nella sezione 14 come richiamo di quattro punti, con il rimando. Il **prodotto scalare** (diapositiva 24: a⃗ · b⃗ = a b cos φ, con i casi φ = 0°, 90°, 180°) **non** l'ho ripetuto: non serve nella cinematica rettilinea e sta già nell'altro appunto.
- **Il codice è SF-FIS-02-L01**, cioè la prima dispensa dell'argomento **«Meccanica»** (1,4 CFU, il più pesante del programma di Fisica). Le due dispense precedenti stanno in SF-FIS-01 («Introduzione ai metodi della fisica»), che è l'argomento dei metodi e della misura: la cinematica non ci appartiene. Conseguenza pratica: nella pagina dell'appunto l'argomento visualizzato sarà **Meccanica**.
- **Il titolo non segue la numerazione «Lezione N».** Gli appunti di Fisica hanno titoli descrittivi («Basi matematica 1 · Calcolo letterale ed equazioni», «Grandezze fisiche, misura ed errori · Scalari e vettori»), e ho seguito quella convenzione. In apertura, però, il sommario dice «Lezione 3 del corso di Fisica»: **da verificare che sia la terza**, perché le lezioni in diretta di Fisica sul sito sono già sei e la corrispondenza fra diretta e dispensa non è uno a uno.
- **Le due esercitazioni collegate, e una da rileggere.** Il riquadro «Ora provaci» mostra **«Cinematica: il moto rettilineo uniforme»**, le 16 domande a completamento del foglio svolto in classe, che però coprono solo il moto uniforme. Per la seconda metà dell'appunto (sezioni 8–13) ho scritto **«Cinematica: moto accelerato e caduta dei gravi»**: 10 domande a scelta multipla e 12 a completamento, con le spiegazioni. Sono **domande nostre, non del docente**: i testi, i numeri e i distrattori li ho scelti io sul modello delle prove ufficiali, e **vanno rilette** prima di considerarle definitive. I conti sono verificati uno per uno (20 m/s e 80 m con a = 2,5 m/s²; 0,5 m/s²; 29,4 m/s e 44,1 m con g = 9,8; 5 m/s² e 6 s nella frenata; 25 m/s; 2 s e 19,6 m nel lancio; 8 m/s; 78 m) e ogni esercizio ha una verifica incrociata nella spiegazione. Il riquadro «Ora provaci» mostra solo la più vecchia delle due: la seconda si trova da Esercitati → Fisica, e l'appunto lo dice nella sezione 19.
- **Nelle domande a completamento non si chiedono valori col segno.** La correzione automatica non perdona: chi scrive «5» dove la chiave è «−5» prende errore, e il meno sulla griglia dell'esame non si scrive. Perciò la domanda sulla frenata chiede il **modulo** dell'accelerazione, e il valore con segno è spiegato nella correzione. Il segno è invece oggetto di una domanda a scelta multipla, dove non può generare equivoci.
- **I numeri degli esempi sono quelli delle slide, e tornano.** Le posizioni del ciclista (0, 50, 75, 143, 249, 263 m) danno esattamente le velocità medie della tabella del docente (2,50 · 1,25 · 3,40 · 5,30 · 0,70 m/s); i tre intervalli del moto uniforme danno tutti 4,5 m/s; la tabella velocità-tempo (0, 3, 6, 9, 12 m/s) dà a = 3 m/s². Ho ricalcolato tutto. **Una sola riga non torna del tutto**: nella tabella della velocità istantanea (diapositiva 32) il rapporto Δs/Δt per Δt = 15 s dà 2,47 e la slide scrive 2,46, e per Δt = 1 s dà 2,00 mentre il valore dovrebbe avvicinarsi a 2,50 se è lì che si sta andando. Sono i numeri del docente, presi dal grafico a occhio: li ho riportati **così come sono**, ma la tabella non dimostra bene la convergenza. Se vuoi, si sostituiscono con numeri che convergono in modo pulito.
- **g = 9,8 m/s²**, come nelle slide. Le prove ufficiali a volte usano 9,81 e a volte approssimano a 10: è la stessa questione già segnalata per l'appunto SF-FIS-01-L02. **Da decidere una convenzione** e usarla in dispense ed esercitazioni.
- **Figure non importate.** I grafici delle slide (diagramma orario del ciclista, le rette del moto uniforme a cinque velocità, la retta velocità-tempo del moto accelerato) sono immagini. Dove il grafico portava informazione l'ho reso come **tabella di dati** più descrizione; i disegni veri e propri mancano. Il paragrafo sull'area sotto il grafico (sezione 11) si capirebbe molto meglio con tre figure: rettangolo, triangolo, trapezio. Se le vuoi, vanno aggiunte a parte.
- **Nelle slide alcune lettere greche e simboli si sono persi** nella conversione: nella diapositiva 21–22 la componente perpendicolare è scritta «v =» invece di «v_⊥ =», e il simbolo ⊥ compare come spazio vuoto. Nella sezione 14 l'ho scritto per esteso. Non è un errore del docente, è la conversione.

# Scheda palestra

Un'app per il telefono con la scheda di allenamento: **Scheda A, B e C**, gli **esercizi** (CrossFit e addominali) e il **calendario**.
Per ogni esercizio vedi la foto del macchinario, il movimento, i muscoli che alleni, e puoi cambiare serie, ripetizioni, recupero e note.

Funziona anche senza rete e si può installare sul telefono come un'app vera.

<table>
<tr>
<td width="260" valign="top"><img src="docs/1-scheda.png" width="240" alt="Scheda A"></td>
<td valign="top">

### 1. La scheda

Ogni scheda è divisa per gruppi muscolari. Per ogni esercizio vedi foto, serie, ripetizioni e recupero.

Tocca un esercizio per aprirlo.

Con **Foto / Tabella** scegli come vedere l'elenco.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/2-esercizio.png" width="240" alt="Dettaglio esercizio"></td>
<td valign="top">

### 2. Il dettaglio dell'esercizio

In alto c'è la foto. Con **Macchinario / Movimento / Muscoli** scegli cosa vedere.
Con i pulsanti in alto a destra **scatti** o **scegli dalla galleria** la foto del tuo macchinario.

Nella sezione **Serie, ripetizioni, recupero e note**:

- **Serie**: quante serie, con − e + (es. `3`)
- **Ripetizioni**: ripetizioni per serie (es. `12`)
- **Recupero**: pausa tra le serie (es. `1'30"`)
- **Note**: altezza sedile, presa…

Poi tocca **Salva** in alto: salva tutto insieme.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/3-muscoli.png" width="240" alt="Muscoli allenati"></td>
<td valign="top">

### 3. I muscoli che alleni

Con **Muscoli** vedi il corpo davanti e dietro:

- **colore pieno** = muscoli principali
- **colore chiaro** = muscoli secondari

Sotto c'è anche l'elenco scritto.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/4-esercizi.png" width="240" alt="Esercizi"></td>
<td valign="top">

### 4. Gli esercizi

Tocca **Esercizi** in alto a destra: trovi tutti gli esercizi di CrossFit e degli addominali.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/5-nuova-scheda.png" width="240" alt="Nuova scheda"></td>
<td valign="top">

### 5. Crea la tua scheda

1. Tocca **+**.
2. Scrivi il nome della scheda.
3. Spunta la casella prima di ogni esercizio che vuoi.
4. Tocca **Salva**.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/7-mia-scheda.png" width="240" alt="La mia scheda"></td>
<td valign="top">

### 6. Le tue schede

Le tue schede compaiono in alto come pulsanti: toccane una per **vederla**.

Con la **matita** cambi il nome o gli esercizi, oppure la elimini.

Con **Tutti** torni all'elenco completo.

</td>
</tr>
<tr>
<td valign="top"><img src="docs/6-calendario.png" width="240" alt="Calendario"></td>
<td valign="top">

### 7. Il calendario

Tocca un giorno per segnare quale scheda hai fatto: ogni tocco passa ad **A → B → C → vuoto**.

Con **Esercizi** vedi l'allenamento di oggi e spunti le serie fatte.

</td>
</tr>
</table>

## I tuoi dati

I dati restano **solo sul telefono**: pesi, note, schede, calendario e foto.
Ogni tanto fai una copia: **⚙ Impostazioni → Salva copia**. Per rimetterla: **Ripristina copia**.

## Come aprirla

L'app è fatta di file normali (HTML, CSS e JavaScript), senza installare niente.

- **Sul computer:** apri `index.html` con il browser.
- **Sul telefono:** pubblica la cartella su un sito (per esempio GitHub Pages), apri l'indirizzo e scegli **Aggiungi a schermata Home**.

## File principali

| File | A cosa serve |
|---|---|
| `index.html` | tutta l'app: schede, esercizi, dettaglio, calendario |
| `dati.js` | salvataggio sul telefono e copia di backup |
| `anatomia.js` | il disegno del corpo per la vista Muscoli |
| `sw.js` | fa funzionare l'app anche senza rete |
| `img/` | foto dei macchinari e dei movimenti |
| `docs/` | le immagini di questo README |

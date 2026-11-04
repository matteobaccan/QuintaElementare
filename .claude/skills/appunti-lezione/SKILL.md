---
name: appunti-lezione
description: Use when the user points at a photo or scan of handwritten lesson notes, a school poster, a mind map or a "schema" and wants it transcribed, redrawn, turned into a clean picture, or turned into a quiz, test, worksheet or verifica - keywords appunti, schema, cartellone, lezione, ridisegna, rifai, verifica, quiz, domande, vero o falso, scelta multipla, scuola, homework, study sheet.
---

# Appunti di lezione: da foto a cartellone rifatto e verifica

Trasforma le foto di cartelloni o schemi fatti a mano in due artefatti:

1. **un cartellone rifatto per ogni foto** (PNG + PDF): lo *stesso* cartellone,
   riconoscibile a colpo d'occhio, ma pulito e leggibile;
2. **una verifica** (DOCX + PDF) con le soluzioni per chi corregge.

**Due regole che non si discutono:**

- **Non stravolgere le immagini.** Ridisegnare vuol dire rifare *quel*
  cartellone: stessa disposizione dei riquadri, stessi colori, stessi disegni,
  un'immagine per ogni foto. Si migliora solo la leggibilità.
- **Chiedi quante domande per tipo**, prima di scrivere la verifica. Non
  decidere da solo numero e tipi di domande.

**Principio guida della verifica:** si deve poter superare leggendo *solo* quegli
appunti. Nessuna domanda richiede conoscenze che non stanno sul foglio.

**I sorgenti sono la fonte di verità** (gli HTML dei cartelloni, `appunti.json`,
`verifica.json`). PNG, PDF, DOCX e `appunti.md` sono generati: non si modificano
a mano, si corregge il sorgente e si rigenera.

## Quando usarla

- "ridisegna / rifai questo cartellone", "riscrivi questo schema al computer"
- "fammi una verifica da questi appunti", "genera domande su questa foto"
- Una cartella con una o più foto di appunti e nient'altro

Non usarla per: quiz da un testo già digitale (salta al passo 4), o per
correggere verifiche già svolte.

## Workflow

I comandi si lanciano **dalla radice del repo**; gli output nascono nella
cartella della lezione, accanto alle foto.

### 1. Leggi **tutte** le immagini

Elenca la cartella e apri con **Read** ogni foto (visione nativa, niente OCR).
Più foto = più cartelloni: contale e trattale una per una, non fonderle.
Se una zona è illeggibile **non inventarla**: chiedi, oppure `[illeggibile]`.

Per ogni foto annota: titolo e suo colore, ogni riquadro (posizione, colore del
bordo e dell'etichetta), il testo, le parole evidenziate e con quale colore,
**ogni disegno** (cosa rappresenta, dove sta, quali etichette e frecce ha).

### 2. Trascrivi il contenuto in `appunti.json`

È la trascrizione testuale (serve anche per scrivere la verifica e per
`appunti.md`). Più foto vanno in un unico file, con le sezioni nell'ordine dei
cartelloni.

```json
{
  "title": "The Universe",
  "subject": "Science - Class 5",
  "accent": "#17B8C4",
  "layout": { "orientation": "landscape", "columns": 2 },
  "keywords_label": "KEYWORDS TO REMEMBER",
  "keywords": ["big bang", "13.8 billion years ago"],
  "sections": [
    { "heading": "THE BIG BANG", "color": "#8BC34A",
      "blocks": [ { "type": "text", "text": "... **big bang** ..." } ] }
  ]
}
```

- `**doppi asterischi**` = evidenziato sul foglio.
- Trascrizione **fedele**: correggi solo i refusi evidenti ("HEART" per
  "EARTH", "wich"), non aggiungere contenuti che non sono sul foglio, nemmeno
  se sai che sono veri. Le formule del cartellone restano com'erano.
- Blocchi: `text`, `list` (`items[]`), `flow` (`steps[]`, `caption`: sequenze
  con le frecce), `table` (`headers[]`, `rows[][]`: confronti), `caption`.

### 3. Rifai i cartelloni, uno per foto

Copia il modello nella lezione e scrivi un HTML per ogni foto:

```bash
mkdir -p <lezione>/cartelloni
cp .claude/skills/appunti-lezione/templates/cartelloni/* <lezione>/cartelloni/
# poi scrivi <lezione>/cartelloni/01-<Titolo>.html, 02-..., uno per foto
python <lezione>/cartelloni/render.py
```

Produce `NN-<Titolo>-rifatto.png` (A4 verticale, ~240 dpi) per ogni HTML e
`Cartelloni-rifatti.pdf` con tutte le pagine. Serve Chrome o Edge (headless).

Il modello contiene:

| File | Cosa dà |
|---|---|
| `style.css` | pagina A4 794x1123 px, `.title`, `.box` con `.tag` sul bordo (`--c` colore bordo, `--t` etichetta), `.row`, evidenziatori `.hl .hlo .hlp .hlb .hlg`, `.chip`, `.label`; font Andika (testo) e Fredoka (titoli) |
| `art.js` | disegni SVG: `earth sun moon pluto asteroid comet star planet saturn galaxy arrow`. Uso: `<i class="art" data-art="earth" style="width:60px"></i>`, opzioni con `data-opts='{"fill":"#f00"}'`; da script `ART.earth()` restituisce l'SVG |
| `render.py` | screenshot + stampa PDF con Chrome headless, unione dei PDF |

Esempio completo: `SistemaSolare/cartelloni/` (5 cartelloni).

**Cosa vuol dire "fedele":**

- **Stessa struttura**: i riquadri dove stavano (a sinistra/destra, sopra/sotto,
  a tutta larghezza), con lo stesso colore di bordo ed etichetta. Un cartellone
  con un disegno centrale e frecce verso i riquadri resta così (vedi
  `03-The-Earth.html`, layout ad assoluto).
- **Tutti i disegni**, rifatti puliti in SVG nello stesso punto: pianeti, Terra
  a spicchi con gli strati, fasi lunari, eclissi, frecce, stelline decorative.
  Un disegno non si sostituisce con una riga di testo.
- **Stesso testo** e stesse evidenziature, con il colore dell'evidenziatore.
- **Migliora solo la leggibilità**: scrittura stampata grande (14-19 px),
  refusi corretti, spazi regolari, nessun testo sopra i disegni.

**Verifica ogni render** prima di passare oltre: apri ogni PNG con Read e
confrontalo con la sua foto. Controlla che non manchino riquadri, testi o
disegni; che niente esca dalla pagina o dai riquadri (etichette lunghe:
`class="tag two"` e `<br>`); che non restino grandi vuoti. Correggi e rigenera.

Il poster a colonne di `build_appunti.py` (sotto) **non è un ridisegno**: è un
foglio riassuntivo. Usalo solo se l'utente chiede un riassunto o una scheda.

### 4. Chiedi quante domande, poi scrivi `verifica.json`

**Prima di scrivere le domande chiedi all'utente** (AskUserQuestion) quali tipi
e quante domande per tipo, a meno che l'abbia già detto nella richiesta:

- scelta multipla: da 5 a 20
- seconda parte: domande aperte (esattamente 5) **oppure** vero/falso (5-20)

Proponi come default 5 scelta multipla + 5 aperte. Se l'utente dice "decidi
tu", usa il default e dichiaralo.

```json
{
  "title": "The Universe",
  "subject": "Science - Class 5",
  "language": "en",
  "multiple_choice": [
    { "question": "...", "options": ["...", "...", "...", "..."],
      "answer": 2, "explanation": "una riga: perché è questa" }
  ],
  "open_questions": [
    { "question": "...", "lines": 4, "model_answer": "risposta attesa in 1-3 frasi" }
  ]
}
```

oppure, al posto di `open_questions`:

```json
  "true_false": [
    { "statement": "...", "answer": false, "explanation": "la versione corretta sugli appunti" }
  ]
```

- `language`: **la lingua degli appunti** (`it` o `en`), non quella della chat.
- `answer`: indice **0-based** dell'opzione (scelta multipla), `true`/`false`
  (vero/falso).
- `lines`: righe per rispondere (3 per richiamo, 4-5 per spiegazioni).
- Con più foto, distribuisci le domande su **tutti** i cartelloni.

### 5. Genera la verifica

```bash
python .claude/skills/appunti-lezione/scripts/build_verifica.py <lezione>/verifica.json --pdf
```

Produce `Verifica-<Titolo>.docx` e `.pdf`: scelta multipla (1 pagina fino a ~7
domande, poi 2; una domanda non si spezza mai tra pagine), poi aperte o
vero/falso, poi le soluzioni (compattate in una pagina se le domande sono più
di 12). Controlla il PDF a vista; per il DOCX convertilo con LibreOffice
(`soffice --headless --convert-to pdf`) e conta le pagine.

## Regole di qualità delle domande

| Regola | Perché |
|---|---|
| Ogni risposta è verificabile sugli appunti | Altrimenti si valuta la fortuna, non lo studio |
| Distrattori plausibili e di lunghezza simile | L'opzione più lunga o più precisa si indovina |
| Distrattori presi da *altre* parti degli appunti (24 ore vs 365 giorni) | Si risponde bene solo se si è studiato |
| Niente "tutte le precedenti" / "nessuna delle precedenti" | Si risolvono per esclusione |
| La lettera corretta cambia, distribuita su A-D | Una colonna di B è un regalo |
| Vero/falso bilanciati (circa metà e metà) | Altrimenti conviene rispondere sempre uguale |
| Frasi false con *un solo* errore, preso dagli appunti | Si scoprono studiando, non per intuito |
| Le 5 aperte su livelli diversi | Richiamo, spiegazione, confronto, "perché", applicazione |
| Registro da scuola primaria, frasi brevi | Il testo della domanda non deve essere l'ostacolo |
| `explanation` cita il punto degli appunti | Serve a chi corregge |

## Errori comuni

- **Stravolgere il cartellone**: fondere più foto in un documento, cambiare la
  disposizione, perdere i disegni, usare il poster a colonne come "ridisegno".
- **Prendere solo alcune foto.** Ogni foto della cartella è un cartellone.
- **Decidere da solo quante domande fare.** Si chiede (passo 4).
- **Descrivere i disegni invece di ridisegnarli.**
- **Modificare PNG, PDF, DOCX o `appunti.md` a mano.** Si rigenerano dai sorgenti.
- **Domande su nozioni non presenti sul foglio.**
- **Aperte che si risponde con sì/no.** Chiedi "spiega", "descrivi", "perché".
- **Usare la lingua della chat** invece di quella degli appunti.

## Risoluzione problemi

| Sintomo | Causa / rimedio |
|---|---|
| Il cartellone rifatto esce dalla pagina | `.page` è 1123 px e taglia: riduci `font-size` della pagina, i disegni o i margini |
| Un'etichetta esce dal riquadro | `class="tag two"` sull'etichetta e `class="box two"` sul riquadro, testo su due righe con `<br>` |
| Font sbagliati nel render | `render.py` aspetta 8 s di tempo virtuale per Google Fonts: serve la rete |
| `No Chrome/Edge found` | Installa Chrome o Edge, o aggiungi il percorso in `CANDIDATES` di `render.py` |
| `Invalid quiz file: ...` | Lo script elenca i campi mancanti: correggi il JSON |
| `WARNING: every correct answer is the same letter` | Rimescola le opzioni |
| `WARNING: N true / M false` | Bilancia le frasi vero/falso |
| Nel DOCX le colonne vero/falso sono strette | Word legge le larghezze da `w:tblGrid`: usa `_fixed_widths` |
| Una colonna del poster riassuntivo resta vuota | `"layout": {"columns": 1}` o `"orientation": "portrait"` |
| `ModuleNotFoundError` | `pip install python-docx reportlab pymupdf` |

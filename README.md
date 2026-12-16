# QuintaElementare

![QuintaElementare Banner](assets/repo-banner.png)

Appunti di scuola primaria che partono da una foto e diventano materiale di
studio utilizzabile: il **cartellone rifatto** (uguale all'originale, ma
pulito e leggibile) al posto della foto storta, e una **verifica** pronta da
stampare.

La trasformazione è automatizzata dalla skill [`appunti-lezione`](.claude/skills/appunti-lezione/SKILL.md),
che vive dentro questo repo e si attiva da sola quando si lavora qui.

## Com'è organizzato

```
QuintaElementare/
├── .claude/skills/appunti-lezione/   la skill: istruzioni, script Python e modelli
│   ├── SKILL.md
│   ├── scripts/
│   │   ├── build_appunti.py          appunti.json  -> poster riassuntivo PDF + PNG + markdown
│   │   └── build_verifica.py         verifica.json -> verifica DOCX + PDF
│   └── templates/cartelloni/         modello HTML/SVG e script di rendering
│       ├── style.css
│       ├── art.js
│       └── render.py                 cartelloni/*.html -> PNG + Cartelloni-rifatti.pdf
├── assets/                           immagini del README (banner e diagramma del flusso)
└── <lezione>/                        una lezione = una cartella (es. TheUniverse/, SistemaSolare/, Greci/, spartani/, Electrical Energy/, life in ancient grece/, Nuclear Energy/, Thermal Energy/, clothes/, piedmont/, light/, aosta valley/)
```

Ogni lezione sta in una cartella con il nome dell'argomento. Dentro convivono
tre tipi di file:

| | File | |
|---|---|---|
| **Origine** | `TheUniverse.jpeg`, `WhatsApp Image ...jpeg` | Le foto dei cartelloni scritti a mano |
| **Fonte di verità** | `cartelloni/*.html`, `appunti.json`, `verifica.json` | Scritti a mano, si modificano solo questi |
| **Generati** | `NN-*-rifatto.png`, `Cartelloni-rifatti.pdf`, `Appunti-*.pdf`, `Appunti-*.png`, `appunti.md`, `Verifica-*.docx`, `Verifica-*.pdf`, `Soluzioni-*.docx`, `Soluzioni-*.pdf` | Riscritti a ogni esecuzione |

**I file generati non vanno modificati a mano**: la prossima esecuzione degli
script cancella le modifiche. Se una domanda non convince o una frase è
sbagliata, si corregge il JSON e si rigenera.

## Il flusso

![Flusso del progetto QuintaElementare](assets/project-workflow.png)

1. **Foto** dei cartelloni o degli schemi disegnati in classe (anche più d'una).
2. Il modello **legge ogni immagine** e ne trascrive il contenuto in
   `appunti.json`.
3. **Ogni cartellone viene rifatto** uguale all'originale — stessa disposizione,
   stessi colori, stessi disegni — ma pulito e leggibile: un HTML per foto in
   `<lezione>/cartelloni/`, esportato in PNG e PDF da `render.py` (modello in
   `.claude/skills/appunti-lezione/templates/cartelloni/`).
4. Il modello **chiede quante domande** fare per tipo (scelta multipla 5-20;
   poi vero/falso 5-20 e/o domande aperte 5-20) e le scrive in `verifica.json`,
   con soluzioni e spiegazioni.
5. `build_verifica.py` produce la **verifica**: scelta multipla, poi vero/falso
   con le caselle e/o aperte con le righe per rispondere, poi le soluzioni per
   chi corregge (esportabili anche in un file separato con `--separate-key`).

La regola che tiene insieme tutto: la verifica deve poter essere superata
leggendo *solo* quegli appunti. Nessuna domanda richiede nozioni che non stanno
sul foglio.

## Requisiti

Python 3 (testato su 3.11) e tre librerie:

```bash
pip install python-docx reportlab pymupdf
```

`pymupdf` serve per il PNG del poster riassuntivo (`build_appunti.py`, facoltativo
con `--no-png`) e per unire le pagine di `Cartelloni-rifatti.pdf` in `render.py`.

Per esportare i cartelloni HTML con `render.py` servono inoltre Google Chrome o
Microsoft Edge (in modalità headless) e una connessione internet per caricare i
font Google (`Andika` e `Fredoka`).

## Uso

Dalla radice del repo:

```bash
# cartelloni ridisegnati: PNG + Cartelloni-rifatti.pdf (aggiungi es. 03-*.html per un solo file)
python SistemaSolare/cartelloni/render.py

# poster riassuntivo: PDF + PNG + appunti.md
python .claude/skills/appunti-lezione/scripts/build_appunti.py TheUniverse/appunti.json

# verifica: DOCX + PDF (e soluzioni in un file a parte con --separate-key)
python .claude/skills/appunti-lezione/scripts/build_verifica.py TheUniverse/verifica.json --pdf
```

Gli output nascono sempre accanto al JSON. Entrambi gli script accettano `-h`.

Opzioni utili:

- `build_appunti.py --dpi 300` per un PNG da stampa, `--no-png`, `--no-md`
- `build_verifica.py --pdf` per affiancare il PDF al DOCX, `--separate-key` per salvare anche `Soluzioni-<Titolo>.docx`/`.pdf` a parte, `-o` per il nome file

Gli script validano l'input e si fermano con un messaggio esplicito: la verifica
richiede da 5 a 20 domande per ogni sezione presente (`multiple_choice`,
`true_false`, `open_questions`), avvisa se la risposta corretta è sempre la
stessa lettera e segnala se le frasi vero/falso non sono bilanciate.

## Aggiungere una lezione

Crea una cartella con l'immagine dentro e chiedi in chat:

> fammi gli appunti e la verifica da `NuovaLezione/foto.jpg`

La skill fa il resto. Le lingue seguono gli appunti: un cartellone CLIL in
inglese produce una verifica in inglese, uno in italiano una verifica in
italiano.

## Lezioni presenti

| Cartella | Argomento | Lingua |
|---|---|---|
| [`TheUniverse/`](TheUniverse/) | Universo, big bang, dimensioni e anni luce | Inglese (CLIL) |
| [`SistemaSolare/`](SistemaSolare/) | Sistema solare, galassie e corpi celesti, la Terra, la Luna, la gravità (5 cartelloni, rifatti uno a uno in `cartelloni/`) | Inglese (CLIL) |
| [`Greci/`](Greci/) | Storia greca: Dark Age, Dori, Polis, Colonizzazione, Magna Grecia, Persiani, Guerre Persiane, Filippo II, Alessandro Magno, Età Ellenistica (6 cartelloni rifatti uno a uno in `cartelloni/`, verifica con 12 scelta multipla + 12 vero/falso + 6 aperte e foglio soluzioni separato) | Inglese (CLIL) |
| [`spartani/`](spartani/) | Sparta ("The city of warriors": posizione, addestramento, governo oligarchico, stile di vita) e Atene ("The city of knowledge": democrazia, cittadini, educazione, cultura e Partenone) (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`Electrical Energy/`](Electrical%20Energy/) | Energia elettrica: definizione, ambra ed elettricità statica, pila di Alessandro Volta (1799), dalla centrale elettrica a casa, usi quotidiani, trasformazioni di energia, molecole/atomi/elettroni, conduttori e isolanti (1 cartellone rifatto in `cartelloni/`, sia in inglese sia tradotto in italiano) | Inglese (CLIL) + Italiano |
| [`life in ancient grece/`](life%20in%20ancient%20grece/) | Vita nell'antica Grecia: la casa greca (`atrium`, famiglie ricche e povere, luce e sicurezza) e le stanze (`Thalamos`, `Andron`, `Gynaikonitis`, `Apotheke`) (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`Nuclear Energy/`](Nuclear%20Energy/) | Energia nucleare: che cos'è, fissione e fusione, pro e contro (scorie radioattive, Chernobyl e Fukushima), il nucleare in Italia (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`Thermal Energy/`](Thermal%20Energy/) | Energia termica: particelle e temperatura, trasferimento del calore (conduzione, convezione, irraggiamento), come funziona (fuoco, pentola, acqua), fonti naturali e artificiali (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`clothes/`](clothes/) | Antica Grecia, vestiti e teatro: abiti di uomini, donne e donne ricche (`chiton`, `himation`, `peplos`), feste teatrali, cosa insegnava il teatro, il teatro greco (`theatron`, `skene`), attori e coro (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`piedmont/`](piedmont/) | Piemonte: confini, capoluogo e posizione, territorio (catene montuose, colline, pianure), fiumi e laghi, clima, attività economiche, città, Isole Borromee, comunità linguistiche (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`light/`](light/) | La luce: che cos'è, luce e occhi, come viaggia (onde elettromagnetiche), fotoni, fonti di luce, oggetti illuminati, i sette colori della luce bianca (arcobaleno e prisma), colore degli oggetti (riflessione e assorbimento), bianco e nero (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |
| [`aosta valley/`](aosta%20valley/) | Valle d'Aosta: posizione e confini, territorio e clima (Monte Bianco, Cervino), economia, cultura e tradizioni (`Patois`, `Batailles de Reines`, Fiera di Sant'Orso), piatti tipici (fonduta, carbonade), Parco Nazionale del Gran Paradiso (1 cartellone rifatto in `cartelloni/`) | Inglese (CLIL) |

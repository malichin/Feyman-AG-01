# Il mio quaderno di studio

App di studio per la scuola media: ogni lezione ha riassunto semplice, vocabolario,
domande "spiegalo tu" (metodo Feynman), quiz, giochi e verifica con flash card.
Funziona nel browser, senza account: i progressi restano sul dispositivo.

Sito: https://malichin.github.io/Feyman-AG-01/studio/

## Regole di lavoro

1. **Il contenuto viene dalla scuola.** Si parte sempre da quello che hanno fatto in classe:
   dispense, quaderno, diario, libro. Non si inventano argomenti.
2. **Si controlla che sia giusto.** Ogni informazione va verificata. Se c'è un dubbio
   (un appunto poco chiaro, un nome diverso dal libro, un dato che non torna) si **evidenzia**
   nella lezione e si chiede, non si corregge in silenzio.
3. **Le aggiunte si segnano.** Quello che aggiungiamo noi per spiegare meglio è marcato "In più".
4. **Vocabolario:** possiamo proporre parole e spiegazioni nostre, purché siano semplici
   e comprensibili per un ragazzo di 12 anni.
5. **Il resto resta com'è:** riassunto, Spiegalo tu, quiz, giochi, verifica.
6. **Animazioni:** devono essere vive e coinvolgenti, non statiche. Movimento, voce,
   domande "indovina cosa succede", effetti, un personaggio che guida.
7. Prima di pubblicare sul sito si chiede conferma.

## Com'è organizzata

```
studio/
  index.html              pagina iniziale: materie e lezioni
  manifest.webmanifest    per aggiungerla alla schermata Home come un'app
  icon*.png, icon.svg
  storia/
    lezione-01-mutamento-feudale/
      index.html          la lezione interattiva (4 capitoli, giochi, verifica)
      vassallaggio.html   animazione del capitolo 2
      capitoli/           i testi della lezione, un file per capitolo
  scienze/
    lezione-01-massa-volume-acqua-cristalli/
      index.html          la lezione interattiva
      capitoli/           i testi, un file per capitolo
```

## Lezioni salvate

### Storia
1. **Il mutamento feudale** ([testi per capitolo](storia/lezione-01-mutamento-feudale/capitoli/README.md))
   - Capitolo 1 · La signoria di banno
   - Capitolo 2 · Il vassallaggio
   - Capitolo 3 · I castelli e l'assedio
   - Capitolo 4 · I cavalieri
   - Verifica: 33 domande con le risposte

### Scienze
1. **Massa, volume, acqua e cristalli** ([testi per capitolo](scienze/lezione-01-massa-volume-acqua-cristalli/capitoli/README.md)), per la verifica del 17 dicembre
   - Capitolo 1 · La massa (e la bilancia Ohaus)
   - Capitolo 2 · Il volume
   - Capitolo 3 · L'acqua e i passaggi di stato
   - Capitolo 4 · I cristalli
   - Verifica: 30 domande con le risposte

### Geografia
1. In preparazione.

### Matematica
1. In preparazione.

### Italiano
1. In preparazione.

## Aggiungere una lezione

1. Creare la cartella `materia/lezione-NN-titolo/` con `index.html` e `capitoli/`,
   partendo dalla lezione 1 come modello (stessa struttura dei capitoli).
2. Aggiungere la lezione nella pagina iniziale `studio/index.html`.
3. Usare una chiave di salvataggio diversa per ogni lezione (Storia 1 usa `feudale-v1`, Scienze 1 usa `scienze-l1-v1`).

## La voce dei film

Le frasi dei film animati sono registrate una volta con **Piper** (programma libero e gratuito)
e la voce italiana **Paola** (`it_IT-paola-medium`, da huggingface.co/rhasspy/piper-voices).
I file sono nella cartella `voce/` di ogni lezione. Se una frase non ha il suo file,
la pagina usa la voce del dispositivo.

Per rigenerarle dopo aver cambiato i testi dei film:

```
pip install piper-tts            # serve anche ffmpeg
node strumenti/voce/frasi.js LEZIONE/index.html frasi.json
python3 strumenti/voce/registra.py LEZIONE/voce it_IT-paola-medium.onnx frasi.json
```
Poi aggiornare l'elenco `VOX` nella lezione con le chiavi di `frasi.json`.

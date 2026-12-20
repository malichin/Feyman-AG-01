# Sorgenti della lezione di Geografia (La Svizzera)

I file qui servono a rigenerare `geografia/lezione-01-svizzera/index.html`.

- `conv.js`: crea `map.json` (i confini dei cantoni e dei laghi) dal pacchetto npm `swiss-maps` (Interactive Things, licenza BSD; dati swisstopo/UST).
- `data.js`: capitoli, cantoni, località. `ver.js`: domande della verifica.
- `pre.js`, `app.js`: cartina, bussola, giochi. `prova.js`: prova di verifica (anno scorso + 4 varianti).
- `build.py`: unisce tutto partendo dalla lezione di Scienze come modello.

Nota: `build.py` usa ancora percorsi della cartella di lavoro temporanea; per riusarlo cambiate la variabile `G` con questa cartella.

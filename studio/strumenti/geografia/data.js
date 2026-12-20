/* geografia: dati della cartina (swiss-maps, Interactive Things, licenza BSD, dati UST/swisstopo) */
const MAP = __MAP__;
const PK = Math.cos(46.8 * Math.PI / 180), PS = 1000 / ((10.5 - 5.95) * PK);
const P = (lat, lon) => [Math.round((lon - 5.95) * PK * PS), Math.round((47.81 - lat) * PS)];
/* cantoni: numero UST, sigla, nome, capitale, km² (scheda), periodo di entrata (scheda) */
const CT = [
[1, 'ZH', 'Zurigo', 'Zurigo (Zürich)', 1700, 1353], [2, 'BE', 'Berna', 'Berna (Bern)', 5900, 1353], [3, 'LU', 'Lucerna', 'Lucerna (Luzern)', 1500, 1353],
[4, 'UR', 'Uri', 'Altdorf', 1100, 1291], [5, 'SZ', 'Svitto', 'Svitto (Schwyz)', 900, 1291], [6, 'OW', 'Obvaldo', 'Sarnen', 500, 1291],
[7, 'NW', 'Nidvaldo', 'Stans', 270, 1291], [8, 'GL', 'Glarona', 'Glarona (Glarus)', 680, 1353], [9, 'ZG', 'Zugo', 'Zugo (Zug)', 240, 1353],
[10, 'FR', 'Friborgo', 'Friborgo (Fribourg)', 1600, 1513], [11, 'SO', 'Soletta', 'Soletta (Solothurn)', 800, 1513], [12, 'BS', 'Basilea Città', 'Basilea (Basel)', 37, 1513],
[13, 'BL', 'Basilea Campagna', 'Liestal', 500, 1513], [14, 'SH', 'Sciaffusa', 'Sciaffusa (Schaffhausen)', 290, 1513], [15, 'AR', 'Appenzello Esterno', 'Herisau', 240, 1513],
[16, 'AI', 'Appenzello Interno', 'Appenzello (Appenzell)', 170, 1513], [17, 'SG', 'San Gallo', 'San Gallo (St. Gallen)', 2000, 1803], [18, 'GR', 'Grigioni', 'Coira (Chur)', 7100, 1803],
[19, 'AG', 'Argovia', 'Aarau', 1400, 1803], [20, 'TG', 'Turgovia', 'Frauenfeld', 1000, 1803], [21, 'TI', 'Ticino', 'Bellinzona', 2800, 1803],
[22, 'VD', 'Vaud', 'Losanna (Lausanne)', 3200, 1803], [23, 'VS', 'Vallese', 'Sion', 5200, 1815], [24, 'NE', 'Neuchâtel', 'Neuchâtel', 800, 1815],
[25, 'GE', 'Ginevra', 'Ginevra (Genève)', 280, 1815], [26, 'JU', 'Giura', 'Delémont', 830, 1979]
].map(([id, s, n, cap, km, y]) => ({ id, s, n, cap, km, y }));
const CTi = id => CT.find(c => c.id === id);
const PER = [[1291, '#f5c400', 'Svizzera primitiva'], [1353, '#f07c1a', 'Svizzera degli 8 cantoni'], [1513, '#3fa34d', 'Svizzera dei 13 (15) cantoni'], [1803, '#d6338a', 'Atto di mediazione'], [1815, '#5b4bd1', 'Congresso di Vienna'], [1979, '#9aa3b5', 'Nasce il Giura']];
const CAPS = { 'Altdorf': [46.881, 8.644], 'Liestal': [47.484, 7.735], 'Svitto': [47.021, 8.653], 'Sarnen': [46.896, 8.245], 'Stans': [46.958, 8.366], 'Glarona': [47.040, 9.068], 'Herisau': [47.386, 9.279], 'Appenzello': [47.331, 9.409], 'Frauenfeld': [47.557, 8.899], 'Soletta': [47.208, 7.537] };
/* le 33 località della scheda: nome, lat, lon, regione (A Altipiano, B Giura, C Alpi), acqua (1 vicino, 2 lontano), nota */
const LOC = [
['Delémont', 47.365, 7.344, 'B', 1], ['Aarau', 47.392, 8.044, 'A', 1], ['Winterthur', 47.500, 8.724, 'A', 2], ['Locarno', 46.170, 8.795, 'C', 1],
['Basilea', 47.560, 7.588, '?', 1, 'È sul Reno, nella pianura del Reno: non è né Altipiano né Alpi. Sulla scheda Giona l’ha segnata con l’asterisco «zona Reno».'],
['Sciaffusa', 47.697, 8.635, '?', 1, 'È sul Reno, a nord: come Basilea non rientra bene in nessuna delle tre regioni. Sulla scheda c’è l’asterisco «zona Reno».'],
['Baden', 47.473, 8.307, 'A', 1], ['La Chaux-de-Fonds', 47.099, 6.826, 'B', 2], ['Zurigo', 47.377, 8.540, 'A', 1], ['Friborgo', 46.806, 7.161, 'A', 1],
['Kreuzlingen', 47.650, 9.175, 'A', 1], ['Altdorf', 46.881, 8.644, 'C', 1], ['Interlaken', 46.686, 7.863, 'C', 1], ['Morges', 46.511, 6.498, 'A', 1],
['Sierre', 46.292, 7.535, 'C', 1], ['Bienne', 47.137, 7.247, 'A', 1],
['San Gallo', 47.424, 9.377, 'A', '?', 'È sull’Altipiano, ma non è su un grande fiume o lago: probabilmente va «lontano da fiumi e laghi». Chiedete alla maestra.'],
['Ginevra', 46.204, 6.143, 'A', 1], ['Lugano', 46.004, 8.951, 'C', 1], ['Sion', 46.233, 7.360, 'C', 1], ['Neuchâtel', 46.990, 6.929, 'A', 1], ['Thun', 46.758, 7.628, 'A', 1],
['Zugo', 47.166, 8.516, 'A', 1], ['Yverdon-les-Bains', 46.778, 6.641, 'A', 1], ['Coira', 46.850, 9.532, 'C', 1], ['Lucerna', 47.050, 8.309, 'A', 1], ['Nyon', 46.383, 6.240, 'A', 1],
['Chiasso', 45.832, 9.031, '?', '?', 'È al confine, all’inizio della Pianura Padana (asterisco sulla scheda): non è sulle Alpi vere e proprie e non è su un grande fiume o lago.'],
['Olten', 47.350, 7.903, 'A', 1], ['Bellinzona', 46.192, 9.017, 'C', 1], ['Losanna', 46.520, 6.633, 'A', 1], ['Berna', 46.948, 7.447, 'A', 1], ['Vevey', 46.463, 6.843, 'A', 1]
].map(([n, la, lo, r, w, nota], i) => ({ i: i + 1, n, xy: P(la, lo), r, w, nota }));
const REG = { A: 'Altipiano (pianura)', B: 'Giura (collina)', C: 'Alpi (montagna)' };
/* confini semplificati delle tre regioni naturali, come le fasce della scheda */
const JURA_L = [[46.40, 6.05], [46.62, 6.33], [46.83, 6.62], [47.02, 6.92], [47.17, 7.25], [47.25, 7.55], [47.37, 7.88], [47.50, 8.15], [47.62, 8.35]];
const ALPI_L = [[45.95, 6.05], [46.18, 6.45], [46.36, 6.80], [46.62, 7.45], [46.80, 7.80], [46.98, 8.22], [47.10, 8.62], [47.25, 9.10], [47.40, 9.55], [47.55, 9.75]];
const CT_TABLE = `<table class="tb"><tr><th>Sigla</th><th>Cantone</th><th>Capitale</th></tr>${CT.slice().sort((a, b) => a.n.localeCompare(b.n)).map(c => `<tr><td><b>${c.s}</b></td><td>${c.n}</td><td>${c.cap}</td></tr>`).join('')}</table>`;
const PER_TABLE = `<table class="tb"><tr><th>Anno</th><th>Cantoni</th><th>Chi entra</th></tr>
<tr><td><b>1291</b><br>Svizzera primitiva</td><td>3</td><td>Uri, Svitto, Untervaldo (che poi sarà diviso in Nidvaldo e Obvaldo)</td></tr>
<tr><td><b>1353</b></td><td>8</td><td>Lucerna (1332), Zurigo (1351), Glarona e Zugo (1352), Berna (1353)</td></tr>
<tr><td><b>1513</b></td><td>15</td><td>Friborgo e Soletta (1481), Basilea Campagna, Basilea Città e Sciaffusa (1501), Appenzello Esterno e Interno (1513)</td></tr>
<tr><td><b>1803</b></td><td>21 (22)</td><td>San Gallo, Argovia, Turgovia, Ticino, Vaud e Grigioni</td></tr>
<tr><td><b>1815</b></td><td>25</td><td>Vallese, Neuchâtel e Ginevra</td></tr>
<tr><td><b>1979</b></td><td>26</td><td>il Giura, prima parte del cantone di Berna, diventa indipendente</td></tr></table>`;
const POT_TABLE = `<table class="tb"><tr><th></th><th>Legislativo<br><small>fa le leggi</small></th><th>Esecutivo<br><small>governa</small></th><th>Giudiziario<br><small>giudica</small></th></tr>
<tr><td><b>Confederazione</b><br>(Berna, Palazzo federale)</td><td><b>Assemblea federale</b> = Consiglio nazionale (<b>200</b> membri) + Consiglio degli Stati (<b>46</b> membri)</td><td><b>Consiglio federale</b>: <b>7</b> consiglieri federali</td><td><b>Tribunale federale</b> di Losanna</td></tr>
<tr><td><b>Cantone</b><br>(Ticino: Bellinzona)</td><td><b>Parlamento cantonale</b>: in Ticino il <b>Gran Consiglio</b>, <b>90</b> membri</td><td><b>Consiglio di Stato</b>: da 5 a 7 membri; in Ticino <b>5</b></td><td><b>Tribunale cantonale</b></td></tr>
<tr><td><b>Comune</b><br>(es. Mendrisio)</td><td><b>Consiglio comunale</b> (Mendrisio: 60 membri) o, nei piccoli Comuni, <b>Assemblea comunale</b></td><td><b>Municipio</b>, eletto dal popolo</td><td><b>Tribunale distrettuale</b></td></tr></table>`;
const CH = [
{
id: 'cap1', n: 1, c: '#e07b00', title: 'I punti cardinali', wid: 'bussola',
sub: 'Nord, Sud, Est, Ovest e i loro sinonimi.',
pic: '__PIC1__',
sections: [
['I quattro punti cardinali', `<p class="dub"><b>⚠ Da controllare</b> Per questo argomento non abbiamo ancora le pagine di scuola: qui c’è quello che si studia di solito. Confrontate i sinonimi con il quaderno.</p>
<p>I <span class="k">punti cardinali</span> sono quattro: <b>Nord</b> (N), <b>Est</b> (E), <b>Sud</b> (S) e <b>Ovest</b> (O). Servono per <b>orientarsi</b>, cioè per sapere in che direzione andare.</p>
<p>Sulle carte geografiche di solito il <b>Nord è in alto</b>, il Sud in basso, l’Est a destra e l’Ovest a sinistra.</p>
<p><i>(In più)</i> La <b>bussola</b> ha un ago calamitato che punta sempre verso il Nord.</p>`, 'Nord in alto, Sud in basso, Est a destra, Ovest a sinistra.'],
['I sinonimi', `<p>Ogni punto cardinale ha altri nomi, i <span class="k">sinonimi</span>:</p>
<table class="tb"><tr><th>Punto</th><th>Sinonimi</th><th>Aggettivo</th></tr>
<tr><td><b>Nord</b></td><td>Settentrione, Mezzanotte</td><td>settentrionale</td></tr>
<tr><td><b>Sud</b></td><td>Meridione, Mezzogiorno</td><td>meridionale</td></tr>
<tr><td><b>Est</b></td><td>Oriente, Levante</td><td>orientale</td></tr>
<tr><td><b>Ovest</b></td><td>Occidente, Ponente</td><td>occidentale</td></tr></table>
<p>Esempio: «la Svizzera <b>meridionale</b>» vuol dire la Svizzera del Sud, cioè il Ticino.</p>`, 'Nord = Settentrione = Mezzanotte. Sud = Meridione = Mezzogiorno. Est = Oriente = Levante. Ovest = Occidente = Ponente.'],
['Perché si chiamano così', `<p><i>(In più)</i> I nomi vengono dal <b>sole</b>:</p>
<ul><li><b>Levante</b>: il sole «si leva», cioè sorge, a <b>Est</b>;</li>
<li><b>Ponente</b>: il sole «si pone», cioè tramonta, a <b>Ovest</b>;</li>
<li><b>Mezzogiorno</b>: a mezzogiorno, da noi, il sole è verso <b>Sud</b>;</li>
<li><b>Mezzanotte</b>: è la direzione opposta, il <b>Nord</b>.</li></ul>
<p><i>Settentrione</i> viene dal latino: sono le sette stelle dell’Orsa, che si vedono verso Nord.</p>`, 'Il sole sorge a Levante (Est), è a Mezzogiorno verso Sud e tramonta a Ponente (Ovest).'],
['I punti intermedi', `<p><i>(In più)</i> Tra i quattro punti ci sono i punti <b>intermedi</b>: <b>Nord-Est</b>, <b>Sud-Est</b>, <b>Sud-Ovest</b> e <b>Nord-Ovest</b>.</p>
<p>In Svizzera: il <b>Ticino</b> è a Sud, <b>Sciaffusa</b> e <b>Basilea</b> sono a Nord, <b>Ginevra</b> è a Sud-Ovest, i <b>Grigioni</b> sono a Est.</p>`, 'Tra Nord ed Est c’è il Nord-Est, e così via.']
],
keywords: ['Nord', 'Sud', 'Est', 'Ovest', 'Settentrione', 'Mezzogiorno', 'Levante', 'Ponente', 'Orientarsi'],
frasi: ['I punti cardinali sono Nord, Est, Sud e Ovest.', 'Nord = Settentrione = Mezzanotte; Sud = Meridione = Mezzogiorno.', 'Est = Oriente = Levante; Ovest = Occidente = Ponente.', 'Il sole sorge a Est e tramonta a Ovest.'],
vocab: [
['I punti e i sinonimi', [['Punti cardinali', 'Le quattro direzioni principali: Nord, Est, Sud, Ovest.'], ['Orientarsi', 'Capire dove ci si trova e in che direzione andare.'], ['Settentrione', 'Altro nome del Nord.'], ['Mezzanotte', 'Altro nome del Nord.'], ['Meridione', 'Altro nome del Sud.'], ['Mezzogiorno', 'Altro nome del Sud.'], ['Oriente', 'Altro nome dell’Est.'], ['Levante', 'Altro nome dell’Est: dove il sole si leva.'], ['Occidente', 'Altro nome dell’Ovest.'], ['Ponente', 'Altro nome dell’Ovest: dove il sole tramonta.']]],
['Strumenti', [['Bussola', 'Strumento con un ago che punta sempre a Nord.'], ['Sinonimo', 'Una parola che vuol dire la stessa cosa di un’altra.'], ['Punti intermedi', 'Le direzioni tra due punti cardinali, come il Nord-Est.']]]
],
fey: [
['Quali sono i quattro punti cardinali? Dove sono su una carta?', 'Nord in alto, Sud in basso, Est a destra, Ovest a sinistra.'],
['Dimmi due sinonimi per ogni punto cardinale.', 'Nord: Settentrione, Mezzanotte. Sud: Meridione, Mezzogiorno. Est: Oriente, Levante. Ovest: Occidente, Ponente.'],
['Perché l’Est si chiama Levante e l’Ovest Ponente?', 'A Est il sole si leva (sorge), a Ovest si pone (tramonta).'],
['In che parte della Svizzera si trova il Ticino? E Basilea?', 'Il Ticino a Sud (meridionale), Basilea a Nord (settentrionale).']
],
quiz: [
['Un altro nome del Nord è…', ['Meridione', 'Settentrione', 'Levante'], 1, 'Meridione è il Sud, Levante l’Est.'],
['Il Levante è…', ['L’Est', 'L’Ovest', 'Il Sud'], 0, 'Il sole si leva a Est.'],
['Il Ponente è…', ['Il Nord', 'L’Ovest', 'L’Est'], 1, 'Il sole tramonta (si pone) a Ovest.'],
['Il Mezzogiorno è…', ['Il Sud', 'Il Nord', 'L’Ovest'], 0, 'A mezzogiorno il sole è verso Sud.'],
['Occidente vuol dire…', ['Est', 'Ovest', 'Nord'], 1, 'Oriente è l’Est.'],
['Su una carta, l’Est è…', ['In alto', 'A destra', 'A sinistra'], 1, 'Il Nord è in alto, l’Ovest a sinistra.'],
['Il Ticino si trova nella Svizzera…', ['Settentrionale', 'Meridionale', 'Occidentale'], 1, 'Meridionale = del Sud.']
],
order: [['Gira in senso orario partendo dal Nord', ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest']]]
},
{
id: 'cap2', n: 2, c: '#2f8a3e', title: 'I fattori di insediamento', wid: 'localita',
sub: 'Perché le città svizzere sono proprio lì e non altrove.',
pic: '__PIC2__',
sections: [
['Perché proprio lì?', `<p>Conosciamo la posizione delle principali località svizzere. Ma un geografo non si accontenta di sapere <b>dove</b> si trova una città: si chiede anche <b>«perché proprio lì e non altrove?»</b>.</p>
<p>I <span class="k">fattori di insediamento</span> (o di <b>localizzazione</b>) sono le <b>qualità naturali del territorio</b> che hanno favorito l’<b>insediamento</b> delle persone, cioè il fatto che le persone ci vadano a vivere.</p>`, 'Fattori di insediamento = i motivi naturali per cui la gente è andata a vivere in un posto.'],
['Le tre regioni naturali', `<p>La Svizzera ha tre <span class="k">regioni naturali</span>:</p>
<ul><li>il <b>Giura</b>: colline, a Nord-Ovest (es. Delémont, La Chaux-de-Fonds);</li>
<li>l’<b>Altipiano</b>: la parte più pianeggiante, al centro, tra il lago Lemano e il lago di Costanza (es. Berna, Zurigo, Losanna);</li>
<li>le <b>Alpi</b>: le montagne, a Sud e a Est (es. Sion, Coira, Bellinzona).</li></ul>
<p><i>(In più)</i> Le Alpi occupano circa il 60% della Svizzera, l’Altipiano circa il 30% e il Giura circa il 10%.</p>`, 'Giura = colline. Altipiano = pianura in mezzo. Alpi = montagne.'],
['La tabella delle 33 località', `<p>Sulla scheda abbiamo diviso 33 località in:</p>
<ul><li><b>A</b> in pianura (Altipiano), <b>B</b> in collina (Giura), <b>C</b> in montagna (Alpi);</li>
<li><b>1</b> vicino a un fiume o a un lago, <b>2</b> lontano da fiumi e laghi.</li></ul>
<p>Risultato: quasi tutte sono <b>A1</b>, cioè <b>sull’Altipiano e vicino all’acqua</b>. Prova con la cartina qui sotto!</p>
<p class="dub"><b>⚠ Da controllare</b> Quattro località sono casi speciali: <b>Basilea</b> e <b>Sciaffusa</b> sono sul Reno («zona Reno»), <b>Chiasso</b> è all’inizio della Pianura Padana, <b>San Gallo</b> è sull’Altipiano ma non vicino a un grande fiume o lago. Chiedete alla maestra come vanno segnate.</p>`, 'Quasi tutte le città sono sull’Altipiano, vicino a un lago o a un fiume.'],
['Le conclusioni', `<p>Osservando dove sono le città, vediamo l’importanza di due fattori: <b>le regioni pianeggianti (l’Altipiano)</b> e <b>la vicinanza di laghi e fiumi</b>.</p>
<ul><li><b>La pianura</b> favorisce l’insediamento perché è più facile da sfruttare per l’<b>agricoltura</b> e per l’<b>industria</b>, e di solito ha un <b>clima più mite</b>. Offre spazio per le attività umane, le case e le <b>vie di comunicazione</b>.</li>
<li><b>I laghi e i fiumi</b> erano fondamentali in passato per la <b>pesca</b> e il <b>trasporto delle merci</b>, ma anche per l’agricoltura e l’energia. Oggi sono anche un’importante <b>attrazione turistica</b>.</li></ul>
<p>Per ora abbiamo visto solo i <b>fattori naturali</b>. Più avanti studieremo anche quelli <b>economici</b>.</p>`, 'Pianura: facile da coltivare e costruire, clima mite. Acqua: pesca, trasporti, energia e oggi turismo.']
],
keywords: ['Perché proprio lì?', 'Fattori di insediamento', 'Giura', 'Altipiano', 'Alpi', 'Vicino all’acqua', 'Pianura', 'Laghi e fiumi', 'Turismo'],
frasi: ['I fattori di insediamento sono le qualità naturali del territorio che hanno favorito l’insediamento delle persone.', 'La Svizzera ha tre regioni naturali: Giura, Altipiano e Alpi.', 'La maggior parte delle città si trova sull’Altipiano, vicino a un lago o a un fiume.', 'La pianura è facile da sfruttare per agricoltura e industria e ha un clima più mite.', 'Laghi e fiumi servivano per pesca e trasporti; oggi attirano anche i turisti.'],
vocab: [
['Le parole dell’insediamento', [['Insediamento', 'Un luogo dove le persone vanno a vivere e costruiscono le case.'], ['Insediarsi', 'Andare a vivere in un posto e restarci.'], ['Fattore', 'Un motivo, una causa che fa succedere qualcosa.'], ['Localizzazione', 'Il posto dove si trova qualcosa.'], ['Località', 'Un paese o una città.'], ['Territorio', 'Un pezzo di terra con le sue caratteristiche.']]],
['Il territorio', [['Regione naturale', 'Una parte del paese con lo stesso tipo di territorio.'], ['Altipiano', 'La zona più pianeggiante della Svizzera, al centro.'], ['Giura', 'La regione di colline a Nord-Ovest della Svizzera.'], ['Alpi', 'Le grandi montagne a Sud e a Est della Svizzera.'], ['Idrografia', 'L’insieme delle acque di un paese: fiumi e laghi.'], ['Clima mite', 'Un clima non troppo freddo e non troppo caldo.'], ['Vie di comunicazione', 'Strade, ferrovie e vie d’acqua.'], ['Attrazione turistica', 'Un posto che attira i turisti.']]]
],
fey: [
['Che cosa sono i fattori di insediamento?', 'Le qualità naturali del territorio che hanno favorito l’insediamento delle persone.'],
['Quali sono le tre regioni naturali della Svizzera? Dove sono?', 'Giura (colline, Nord-Ovest), Altipiano (pianura, al centro), Alpi (montagne, Sud ed Est).'],
['Dove si trova la maggior parte delle città svizzere?', 'Sull’Altipiano, vicino a un lago o a un fiume.'],
['Perché la pianura favorisce l’insediamento?', 'È più facile da sfruttare per agricoltura e industria, ha un clima più mite e c’è spazio per case e vie di comunicazione.'],
['A che cosa servivano laghi e fiumi? E oggi?', 'Pesca, trasporto delle merci, agricoltura, energia. Oggi sono anche un’attrazione turistica.']
],
quiz: [
['Che cosa si chiede un geografo?', ['Solo dove si trova una città', 'Perché una città è proprio lì', 'Quanti anni ha una città'], 1, 'Dove e anche perché proprio lì.'],
['La regione di colline a Nord-Ovest è…', ['Il Giura', 'L’Altipiano', 'Le Alpi'], 0, 'L’Altipiano è in mezzo, le Alpi a Sud.'],
['La maggior parte delle città svizzere è…', ['Sulle Alpi', 'Sull’Altipiano', 'Nel Giura'], 1, 'Spesso vicino a un lago o a un fiume.'],
['La pianura favorisce l’insediamento perché…', ['È più facile da sfruttare e ha un clima più mite', 'Ci sono più montagne', 'Fa più freddo'], 0, 'Agricoltura, industria e vie di comunicazione.'],
['In passato laghi e fiumi servivano soprattutto per…', ['Sciare', 'Pesca e trasporto delle merci', 'Fare le leggi'], 1, 'Oggi sono anche un’attrazione turistica.'],
['Lugano si trova…', ['Sull’Altipiano', 'Nel Giura', 'Sulle Alpi, vicino a un lago'], 2, 'Sul lago di Lugano, nella regione alpina.'],
['La Chaux-de-Fonds si trova…', ['Nel Giura, lontano da fiumi e laghi', 'Sulle Alpi', 'Sull’Altipiano vicino a un lago'], 0, 'È una delle poche città lontane dall’acqua.'],
['Per ora abbiamo studiato i fattori…', ['Economici', 'Naturali', 'Politici'], 1, 'Quelli economici li vedremo più avanti.']
],
order: [['Come abbiamo lavorato con la scheda', ['Troviamo le località sulla cartina', 'Guardiamo in che regione naturale sono', 'Guardiamo se sono vicino a un fiume o a un lago', 'Completiamo la tabella', 'Concludiamo: quasi tutte sono sull’Altipiano vicino all’acqua']]]
},
{
id: 'cap3', n: 3, c: '#d93a2f', title: 'I cantoni', wid: 'cantoni',
sub: 'I 26 cantoni: dove sono, le capitali e come sono entrati nella Confederazione.',
pic: '__PIC3__',
sections: [
['Un insieme di microstati', `<p>La Svizzera è formata da <span class="k">26 cantoni</span>. Ogni cantone è come un <b>piccolo Stato sovrano</b> su alcuni aspetti:</p>
<ul><li>ha la sua <b>Costituzione</b> (le regole sui diritti e i doveri) ed elegge le sue <b>autorità</b>;</li>
<li>ha le sue <b>risorse finanziarie</b>: riscuote le <b>imposte</b> con le sue leggi;</li>
<li>si occupa delle <b>scuole</b>.</li></ul>
<p>I cantoni sono divisi in <span class="k">Comuni</span>. In Ticino sono circa <b>100</b>.</p>`, 'La Svizzera ha 26 cantoni, come piccoli Stati con le loro leggi, imposte e scuole.'],
['Cantoni, capitali e sigle', `<p>Ogni cantone ha una <b>capitale</b> (capoluogo) e una <b>sigla</b> di due lettere, quella delle targhe delle auto. Tocca i cantoni sulla cartina qui sotto per impararli.</p>${CT_TABLE}`, 'Ogni cantone ha una capitale e una sigla: Ticino → Bellinzona → TI.'],
['Grandi e piccoli', `<p>I cantoni hanno <b>superfici</b> molto diverse. La Svizzera misura circa <b>42 000 km²</b>.</p>
<ul><li>i più grandi: <b>Grigioni</b> (7100 km²), <b>Berna</b> (5900), <b>Vallese</b> (5200); il Ticino è quinto (2800);</li>
<li>il più piccolo: <b>Basilea Città</b>, solo <b>37 km²</b>.</li></ul>
<p>Attenzione: una <b>grande superficie</b> non vuol dire <b>tanti abitanti</b>, e viceversa. Basilea Città ha 37 km² e circa 200 000 abitanti; i Grigioni hanno oltre 7000 km² e circa 200 000 abitanti.</p>`, 'Il più grande è il Grigioni, il più piccolo Basilea Città. Grande non vuol dire tanti abitanti.'],
['Come è nata la Confederazione', `<p>I cantoni sono entrati nella Confederazione un po’ alla volta:</p>${PER_TABLE}
<p class="dub"><b>⚠ Nota</b> Nel 1513 i cantoni erano 13: la scheda ne conta 15 perché conta già separati Basilea Città e Campagna e Appenzello Esterno e Interno, che si sono divisi più tardi. Per la verifica usate i numeri della scheda.</p>`, '1291: i 3 cantoni fondatori. Poi 8, 15, 21, 25 e nel 1979 il Giura: 26.']
],
keywords: ['26 cantoni', 'Piccoli Stati', 'Costituzione', 'Imposte', 'Scuole', 'Comuni', 'Capitale e sigla', '1291', '1979: Giura'],
frasi: ['La Svizzera è formata da 26 cantoni.', 'Ogni cantone ha la sua Costituzione, le sue imposte e si occupa delle scuole.', 'I cantoni sono divisi in Comuni.', 'Il cantone più grande è il Grigioni, il più piccolo Basilea Città.', 'Nel 1291 c’erano 3 cantoni: Uri, Svitto e Untervaldo; l’ultimo, nel 1979, è il Giura.'],
vocab: [
['Le parole dei cantoni', [['Cantone', 'Uno dei 26 Stati che formano la Svizzera.'], ['Capitale', 'La città dove si trova il governo di un cantone o di uno Stato.'], ['Sigla', 'Le due lettere che indicano un cantone, come TI.'], ['Stemma', 'Il disegno con i colori e i simboli di un cantone.'], ['Sovrano', 'Che decide da solo, senza qualcuno sopra.'], ['Microstato', 'Uno Stato molto piccolo.'], ['Semicantone', 'Mezzo cantone, come Obvaldo e Nidvaldo: oggi si dice cantone.']]],
['Soldi e territorio', [['Imposta', 'I soldi che i cittadini pagano allo Stato, al cantone o al Comune.'], ['Risorse finanziarie', 'I soldi che un cantone ha per fare le sue cose.'], ['Superficie', 'Quanto è grande un territorio, in km².'], ['Abitanti', 'Le persone che vivono in un posto.'], ['Comune', 'Un paese o una città con il suo governo, dentro un cantone.'], ['Aderire', 'Entrare a far parte di un gruppo.']]]
],
fey: [
['Quanti sono i cantoni? In che senso sono come piccoli Stati?', 'Sono 26. Hanno la loro Costituzione e autorità, le loro imposte e si occupano delle scuole.'],
['Dimmi la capitale di Ticino, Grigioni, Vallese, Vaud e Giura.', 'Bellinzona, Coira, Sion, Losanna, Delémont.'],
['Qual è il cantone più grande e quale il più piccolo?', 'Il più grande è il Grigioni (7100 km²), il più piccolo Basilea Città (37 km²).'],
['Un cantone grande ha sempre tanti abitanti?', 'No: Basilea Città è piccolissima ma ha tanti abitanti come i Grigioni.'],
['Racconta come sono entrati i cantoni nella Confederazione.', '1291 i 3 fondatori, 1353 otto cantoni, 1513 quindici, 1803 ventuno (con il Ticino), 1815 venticinque, 1979 il Giura: 26.']
],
quiz: [
['Quanti sono i cantoni svizzeri?', ['23', '26', '20'], 1, 'Sono 26 dal 1979.'],
['La capitale del Ticino è…', ['Lugano', 'Bellinzona', 'Locarno'], 1, 'Lugano è la città più grande, ma la capitale è Bellinzona.'],
['La capitale dei Grigioni è…', ['Coira', 'Davos', 'Sion'], 0, 'Sion è la capitale del Vallese.'],
['La sigla del Vallese è…', ['VD', 'VS', 'VA'], 1, 'VD è Vaud.'],
['Il cantone più grande è…', ['Berna', 'Grigioni', 'Ticino'], 1, '7100 km².'],
['Il cantone più piccolo è…', ['Zugo', 'Ginevra', 'Basilea Città'], 2, 'Solo 37 km².'],
['I tre cantoni del 1291 sono…', ['Uri, Svitto, Untervaldo', 'Zurigo, Berna, Lucerna', 'Ticino, Vallese, Grigioni'], 0, 'Sono i cantoni fondatori.'],
['Il Ticino è entrato nella Confederazione nel…', ['1291', '1803', '1979'], 1, 'Con San Gallo, Argovia, Turgovia, Vaud e Grigioni.'],
['L’ultimo cantone, nel 1979, è…', ['Il Giura', 'Ginevra', 'Neuchâtel'], 0, 'Prima era parte del cantone di Berna.'],
['Ogni cantone si occupa…', ['Della difesa nazionale', 'Delle scuole', 'Delle relazioni con l’estero'], 1, 'Difesa ed estero sono della Confederazione.']
],
order: [['La nascita della Confederazione', ['1291: Uri, Svitto, Untervaldo', '1353: Lucerna, Zurigo, Glarona, Zugo, Berna', '1513: Friborgo, Soletta, Basilea, Sciaffusa, Appenzello', '1803: San Gallo, Argovia, Turgovia, Ticino, Vaud, Grigioni', '1815: Vallese, Neuchâtel, Ginevra', '1979: Giura']]]
},
{
id: 'cap4', n: 4, c: '#2a5fd0', title: 'La Svizzera politica', wid: 'poteri',
sub: 'La nascita della Svizzera moderna, il federalismo e i tre poteri.',
pic: '__PIC4__',
sections: [
['La Svizzera moderna nasce nel 1848', `<p>La <span class="k">Svizzera moderna</span> è nata nel <b>1848</b>. Prima non era un vero Stato, ma una <b>«libera alleanza»</b> di cantoni autonomi, che potevano anche <b>staccarsi</b> dalla Confederazione.</p>
<p>La <span class="k">Costituzione del 1848</span> ha trasformato la Svizzera in uno <b>Stato federale</b>, con un’<b>autorità centrale</b> che limita il potere dei singoli cantoni:</p>
<ul><li>alcuni poteri, come gli <b>affari esteri</b>, sono solo dell’autorità centrale;</li>
<li>i cantoni <b>non possono più staccarsi</b>.</li></ul>
<p>La <b>Costituzione</b> è un testo che contiene i principi e le leggi che stanno alla base di uno Stato.</p>`, 'Nel 1848, con la Costituzione, la Svizzera diventa uno Stato federale con un governo centrale.'],
['Il nome: Confederazione Svizzera, CH', `<p>Il nome ufficiale è rimasto <b>Confederazione Svizzera</b>, in latino <b>Confoederatio Helvetica</b>: da qui la sigla <span class="k">CH</span>, che troviamo anche sulle targhe delle auto.</p>
<p>In realtà «confederazione» non è il termine giusto: una <b>confederazione</b> è un’alleanza di Stati autonomi, mentre dal 1848 la Svizzera è una <b>federazione</b>, cioè Stati uniti da un’<b>autorità centrale</b>.</p>
<p><b>Helvetica</b> viene dagli <b>Elvezi</b>, un popolo celtico che abitava la Svizzera quando arrivarono i Romani. Il nome <b>Svizzera</b> viene da <b>Svitto</b>, uno dei 3 cantoni fondatori (Uri, Svitto, Untervaldo).</p>`, 'CH = Confoederatio Helvetica. Helvetica dagli Elvezi, Svizzera da Svitto.'],
['Il federalismo: Confederazione, Cantoni, Comuni', `<p>La Svizzera è uno <span class="k">Stato federale</span>: il potere è <b>ripartito</b> tra <b>Confederazione</b>, <b>Cantoni</b> e <b>Comuni</b>, che hanno molta libertà nei loro compiti. Grazie al <b>federalismo</b> la Svizzera resta uno Stato unito, anche se ci vivono <b>quattro culture linguistiche</b> e tante differenze regionali.</p>
<ul><li><b>Confederazione</b> (Berna): relazioni con l’estero, difesa nazionale, strade nazionali, energia nucleare. Si finanzia con l’<b>imposta federale diretta</b>.</li>
<li><b>Cantoni</b>: scuole, ospedali, cultura, polizia. Riscuotono le <b>imposte cantonali</b>.</li>
<li><b>Comuni</b>: sistemazione del territorio, gestione delle scuole, assistenza, pompieri. Riscuotono le <b>imposte comunali</b>. Nelle città ci sono parlamenti e votazioni; nei piccoli Comuni i cittadini decidono nell’<b>assemblea comunale</b>.</li></ul>`, 'Il potere è diviso in tre livelli: Confederazione, Cantoni, Comuni. Così la Svizzera sta unita.'],
['I tre poteri', `<p>A ogni livello il potere è diviso in tre: <b>legislativo</b> (fa le leggi), <b>esecutivo</b> (governa) e <b>giudiziario</b> (giudica).</p>${POT_TABLE}
<ul><li>Il <b>Consiglio nazionale</b> ha 200 membri, divisi tra i cantoni secondo la <b>popolazione</b>: il Ticino ne ha <b>8</b>.</li>
<li>Il <b>Consiglio degli Stati</b> ha 46 membri: <b>2 per cantone</b> (20 cantoni) e <b>1</b> per ciascuno dei 6 ex semicantoni.</li>
<li>Il <b>Consiglio federale</b> ha 7 membri eletti dall’Assemblea federale per 4 anni; il <b>presidente</b> è uno dei 7 e resta in carica un anno.</li>
<li>Il <b>Tribunale federale</b> di Losanna è il tribunale più importante (38 giudici a tempo pieno e 19 a tempo parziale). A Lucerna c’è il tribunale delle assicurazioni, a San Gallo il Tribunale amministrativo federale, a Bellinzona il Tribunale penale federale.</li>
<li>Le elezioni ci sono di solito ogni <b>4 anni</b>; votano i cittadini svizzeri <b>maggiorenni</b>.</li></ul>`, 'Legislativo fa le leggi, esecutivo governa, giudiziario giudica: a livello di Confederazione, Cantone e Comune.']
],
keywords: ['1848', 'Costituzione', 'Stato federale', 'CH', 'Elvezi', 'Svitto', 'Federalismo', 'Confederazione, Cantoni, Comuni', 'Tre poteri'],
frasi: ['La Svizzera moderna è nata nel 1848 con la Costituzione.', 'Dal 1848 la Svizzera è uno Stato federale con un’autorità centrale.', 'CH vuol dire Confoederatio Helvetica; Helvetica viene dagli Elvezi.', 'Il potere è ripartito tra Confederazione, Cantoni e Comuni: è il federalismo.', 'I tre poteri sono legislativo, esecutivo e giudiziario.'],
vocab: [
['Lo Stato', [['Costituzione', 'Il testo con i principi e le leggi alla base di uno Stato.'], ['Stato federale', 'Uno Stato formato da cantoni uniti da un’autorità centrale.'], ['Federalismo', 'Il potere diviso tra Confederazione, Cantoni e Comuni.'], ['Confederazione', 'Alleanza di Stati autonomi; in Svizzera è il nome dello Stato centrale.'], ['Federazione', 'Insieme di Stati uniti da un’autorità centrale.'], ['Autorità centrale', 'Il governo di tutta la Svizzera, a Berna.'], ['Autonomo', 'Che si governa da solo.'], ['Alleanza', 'Un patto tra Stati per aiutarsi.'], ['Partizione politica', 'La divisione del territorio in cantoni e Comuni.']]],
['I poteri', [['Potere legislativo', 'Il potere di fare le leggi: il Parlamento.'], ['Potere esecutivo', 'Il potere di governare e far rispettare le leggi.'], ['Potere giudiziario', 'Il potere di giudicare: i tribunali.'], ['Parlamento', 'L’assemblea che fa le leggi.'], ['Bicamerale', 'Con due camere: Consiglio nazionale e Consiglio degli Stati.'], ['Consiglio federale', 'Il governo della Svizzera: 7 consiglieri.'], ['Municipio', 'Il governo di un Comune.'], ['Elvezi', 'Antico popolo celtico che abitava la Svizzera.']]]
],
fey: [
['Quando è nata la Svizzera moderna? Che cosa c’era prima?', 'Nel 1848. Prima c’era una libera alleanza di cantoni autonomi, che potevano staccarsi.'],
['Che cos’è la Costituzione?', 'Il testo con i principi e le leggi alla base di uno Stato.'],
['Perché la sigla della Svizzera è CH? Da dove viene il nome Svizzera?', 'CH = Confoederatio Helvetica (dagli Elvezi). Svizzera viene da Svitto, uno dei 3 cantoni fondatori.'],
['Che cosa permette alla Svizzera di esistere come Stato unito, con quattro culture?', 'Il federalismo: il potere è diviso tra Confederazione, Cantoni e Comuni.'],
['Quali sono i tre poteri? Chi li ha nella Confederazione?', 'Legislativo: Assemblea federale (Consiglio nazionale 200 + Consiglio degli Stati 46). Esecutivo: Consiglio federale (7). Giudiziario: Tribunale federale di Losanna.']
],
quiz: [
['La Svizzera moderna è nata nel…', ['1291', '1848', '1979'], 1, 'Con la Costituzione del 1848.'],
['Prima del 1848 i cantoni…', ['Potevano staccarsi', 'Non esistevano', 'Erano 26'], 0, 'Era una libera alleanza.'],
['CH vuol dire…', ['Confoederatio Helvetica', 'Cantoni Helvetici', 'Confederazione Hispanica'], 0, 'Helvetica dagli Elvezi.'],
['Il nome Svizzera viene da…', ['Zurigo', 'Svitto', 'Berna'], 1, 'Uno dei 3 cantoni fondatori.'],
['Le relazioni con l’estero sono compito…', ['Della Confederazione', 'Dei Cantoni', 'Dei Comuni'], 0, 'Anche la difesa nazionale.'],
['I pompieri sono compito…', ['Della Confederazione', 'Dei Comuni', 'Del Tribunale federale'], 1, 'Anche assistenza e gestione delle scuole.'],
['Il Consiglio federale ha…', ['5 membri', '7 membri', '200 membri'], 1, '200 sono i membri del Consiglio nazionale.'],
['Il Consiglio degli Stati ha…', ['46 membri', '26 membri', '90 membri'], 0, '2 per cantone e 1 per i 6 ex semicantoni.'],
['Il potere legislativo…', ['Fa le leggi', 'Giudica', 'Governa'], 0, 'Il giudiziario giudica, l’esecutivo governa.'],
['Il Tribunale federale si trova a…', ['Berna', 'Losanna', 'Bellinzona'], 1, 'A Bellinzona c’è il Tribunale penale federale.'],
['Il Gran Consiglio ticinese ha…', ['90 membri', '5 membri', '46 membri'], 0, 'Il Consiglio di Stato ticinese ne ha 5.']
],
order: [['Dalla Svizzera primitiva a oggi', ['1291: i 3 cantoni fondatori', 'Libera alleanza di cantoni autonomi', '1848: la nuova Costituzione', 'Stato federale con un’autorità centrale', '1979: nasce il cantone Giura']]]
}
];

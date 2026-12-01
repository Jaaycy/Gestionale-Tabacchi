const C='casse-v76',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
// casse-v76: «Calcola prezzo»: riga «Reparto» con i reparti IVA 22%/10% (solo se sono almeno 2): sceglie l'IVA di vendita da sola, sempre modificabile; parte da Accessori
// casse-v75: «Calcola prezzo»: sotto 1 € arrotonda a 0,10 (sopra resta 0,50), riga «Ricarico reale» dopo l'arrotondamento, pulsante «Svuota per il prodotto dopo»
// casse-v74: in fondo a Impostazioni «Domande frequenti»: 10 risposte a tendina in 3 gruppi (Conti e IVA, Brightstar e LisPoint, Dati e app)
// casse-v73: «Calcola prezzo» più ordinato: intestazioni Acquisto e Vendita, pillole sulla riga del nome, costo a pezzo e imposta come righe fisse, «Prova un altro prezzo»
// casse-v72: in Spese, sotto Ordini merce, «Calcola prezzo»: costo della confezione (con o senza IVA), pezzi, imposta di consumo (listino − netto imposte), IVA 22/10/No, ricarico → prezzo per eccesso a 0,50 € e guadagno a pezzo; anche al contrario dal prezzo
// casse-v71: tolto il riquadro «IVA da mettere da parte» dal Riepilogo (i conti IVA li fa la commercialista)
// casse-v70: fondo del Riepilogo riordinato (Dettaglio e Report larghi, PDF e CSV affiancati), niente «Inserisci/Apri chiusura», chiusure di Mese e Anno a tendina (Anno: i mesi), ritorno all'altezza lasciata da Dettaglio e Report
// casse-v69: pagina di benvenuto più chiara: presentazione nuova, campi centrati, Nome obbligatorio (gli altri facoltativi), frase privacy col lucchetto sotto «Apri bottega»
// casse-v68: nella pagina Dettaglio e confronto le frecce fanno girare solo i numeri sui rulli, la pagina resta ferma (come il Riepilogo); periodi senza chiusure: percentuale «—» invece di −100%
// casse-v67: pagina «Dettaglio e confronto» (dal pulsante in fondo al Riepilogo) al posto della tabella Dettaglio; PDF con importo · media separati; campi importo delle Spese più larghi
// casse-v66: l'onda della barra in basso è piena dove sporge, così le parole dietro non si vedono più
// casse-v65: «Incassi per pagamento» nel Report e nel PDF; dal Report il pulsante Riepilogo in basso riporta alla pagina Riepilogo
// casse-v64: calendario che non finisce più sotto la barra di stato (spazio sopra/sotto calcolato giusto), saluto un filo più in basso
// casse-v63: pagina di benvenuto alla prima apertura (3 schermate: registratore, libro mastro, saracinesca), dati della tabaccheria in Impostazioni e nel PDF, saluto, promemoria «Chiusura mancante» nella campanella
// casse-v62: la pillola del Riepilogo ora scivola davvero con il piccolo rimbalzo (prima saltava di colpo)
// casse-v61: pulsanti a pillola in stile «cuoio»: binario inciso, pillola tabacco in rilievo che scivola con un piccolo rimbalzo (anche le pillole piccole di Chiusura e Spese)
// casse-v60: avviso se esci dalla Chiusura senza salvare, conferma prima di eliminare o cambiare una spesa fissa, promemoria del backup nella campanella, aggiornamento che arriva sempre e si applica da solo, tolto codice vecchio
// casse-v59: Riepilogo con le frecce: se un mese ha una nota in più non gira più tutta la pagina, solo le righe cambiate
// casse-v58: riquadri del totale tutti come quello della Chiusura, Settimana che non salta più, uscita dall'avvio in due tempi, rosso di Elimina che segue il dito
// casse-v57: frecce del Riepilogo e del Report «da bottega»: la pagina resta ferma e solo le righe cambiate girano come un timbro datario
// casse-v56: versione scritta in fondo a Impostazioni, anno giusto nella scritta «Nessuna chiusura» del Report
// casse-v55: copia della pagina allineata (niente spostamento coi mesi), frecce del Riepilogo che restano gli stessi pulsanti, niente sfocatura sui pezzi in movimento
// casse-v54: frecce dell'anno e mesi del Report senza ridisegnare la pagina (pulsanti fermi, anni vicini preparati prima)
// casse-v53: cambio pagina morbido (la pagina vecchia sfuma via, la nuova entra dal lato giusto), altezze ferme durante il passaggio
// casse-v52: avvio senza barra sotto + immagine d'apertura, pagine più fluide, Report senza scorrimento, PDF creato da Tabby, swipe fluido
// casse-v51: IVA da mettere da parte nel Riepilogo (stima, IVA trimestrale)
// casse-v50: foglia di tabacco dettagliata (anche nell'avvio, disegnata nella pagina: niente ritardo) + avvio senza scatto
// casse-v49: effetto d'errore sui campi (ondeggia, bordo terracotta, messaggio sotto il campo)
// casse-v48: barra e goccia in un unico pezzo (effetto liquido, scatto a dente), tendine a goccia, calendario di Tabby, annullo timbrato al salvataggio, avvio più grande
// casse-v47: barra con linguetta e lampada di bottega; la linguetta e Giorno/Mese... seguono il dito; pagina disegnata dopo l'avvio dell'animazione
// casse-v45: Tabby si apre SUBITO con i file salvati sul telefono (anche con internet lento o assente)
// e intanto scarica in sottofondo la versione nuova: dopo un aggiornamento su GitHub si vede dalla seconda apertura.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
// (casse-v60) sempre dal server, mai dalla copia di 10 minuti che tiene GitHub: così la versione vecchia non resta
const net=fetch(new Request(e.request.url,{cache:'no-cache'})).then(r=>{if(r&&r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r});
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||net).catch(()=>caches.match('index.html')));
e.waitUntil(net.then(()=>{},()=>{}))});


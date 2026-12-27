# Tombola

La tombola da giocare con i telefoni: https://cdraghini-game.github.io/tombola/

1. Apri il link su TV, computer o telefono e tocca «Prepara il tavolo»: quello schermo fa da tabellone, e può anche giocare.
2. Gli altri inquadrano il QR, scrivono il nome e scelgono da 1 a 6 cartelle. A distanza si entra con «Manda il link».
3. Il tabellone estrae i numeri; ognuno segna i suoi e chiama ambo, terno, quaterna, cinquina e tombola.

## Per chi modifica

- Tutto il gioco è in `index.html`, senza niente da compilare. Il sito si aggiorna con un push su `main`.
- **Cartelle:** `serie(seme)` fa 6 cartelle con tutti i numeri da 1 a 90 una volta sola. Il seme è tavolo/partita/giocatore/cambio, quindi il tabellone ricalcola le cartelle di tutti e controlla da sé ogni vincita.
- **Vincite:** una alla volta, in ordine. Niente pareggi: vince la prima chiamata che arriva al tabellone. La riga che ha vinto un premio non vale per quello subito dopo, poi torna buona: ambo, niente terno, quaterna sì (`usate`). La tombola è della cartella intera e non ha limiti. «Vincita a voce» serve se un telefono non funziona o per le cartelle di carta.
- **Montepremi:** prima di ogni partita il tabellone chiede se fare il tombolino e propone i premi (`dividi`), in multipli di un taglio di denaro vero; chi gestisce li conferma o li cambia. Il tombolino è una seconda tombola, con un'altra cartella.
- **Dispettosa (`S.sp`):** dieci numeri speciali (`SPE`, `speciale`): 13, 17, 22, 33, 44, 48, 69, 71, 79, 90. Il tabellone decide tutto e manda il risultato; le cartelle passano di mano con `S.x`. Quelle a cui manca un numero solo non si toccano. Si segna solo a mano (`daSolo`), i telefoni non hanno il tabellone e i numeri usciti al buio o in prigione restano «?» (`celati`).
- **Dialetti (`DIA`):** a ogni numero la smorfia cambia dialetto (napoletano, milanese, siciliano, romano, marchigiano, veneto, toscano). La voce è quella italiana del dispositivo: gli accenti regionali non esistono.
- **Rete:** tabellone e telefoni si parlano attraverso tre servizi pubblici ntfy uguali tra loro (`SRV`): si manda a tutti e si ascoltano tutti. Il tabellone manda ogni volta lo stato intero, quindi un messaggio perso non fa danni. Una partita sono circa 100 messaggi: ntfy.sh ne accetta 250 al giorno, poi restano gli altri due.
- **Pagella:** a fine partita ogni telefono mostra la sua (`pagella`, `titoli`), il tabellone il riepilogo. Si calcola da `S`; i numeri dimenticati li manda il telefono (`k:"f"`).
- **Icona:** `icona-*.png` e `app.webmanifest`, per salvare il gioco sulla schermata home.
- **Prove** (Node e Playwright): `node prove/partita.js 3` (e `4`, senza soldi) per la dispettosa, `node prove/prigione.js` per il 44 e i fantasmi del 48; `node prove/partita.js 1` e `node prove/partita.js 2`, indipendenti, anche insieme. Con `vero` in fondo usano la rete vera. Le foto vanno nella cartella `OUT`.

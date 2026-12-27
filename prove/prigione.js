// Prigione vista dal telefono, senza rete: numeri nascosti durante e dopo, si recuperano solo a memoria, un errore per estrazione.  node prove/prigione.js
const {chromium}=require('playwright'),path=require('path'),OUT=process.env.OUT||require('os').tmpdir();
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https:/,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'../index.html'));
 const ko=(c,m)=>{if(!c)errs.push(m)};
 const cc=await p.evaluate(()=>{window.ko4=[];MODE='io';ch={vivo:()=>true,aperto:()=>true,rifai(){},sonda(){}};S={code:'AAAAAA',ts:1,g:1,on:true,sp:true,d:[],p:{ZZZZZZ:['Zia',1,0,1],YYYYYY:['Ugo',1,0,1]},w:[],v:[],q:0};IO=caricaIo('x');IO.i='ZZZZZZ';IO.dentro=true;
  const c=cartDi('ZZZZZZ')[0].flat().filter(Boolean),altri=[];for(let n=1;n<=90&&altri.length<4;n++)if(!c.includes(n)&&![13,17,22,33,44,48,69,71,79,90].includes(n))altri.push(n);
  S.d=[altri[0],44];arresta('ZZZZZZ',3);S.d.push(c[0]);ko4=[galera('ZZZZZZ')];S.d.push(c[1],altri[1]);ko4.push(galera('ZZZZZZ'));disegna();return{c,altri}});
 ko(await p.evaluate(()=>ko4.every(Boolean)),'esce prima di tre numeri');
 // chi è già dentro sconta la seconda pena dopo la prima
 ko(await p.evaluate(()=>{const d=S.d,g=S.gh;S.d=[1,2];S.gh=null;arresta('YYYYYY',4);arresta('YYYYYY',2);const r=[];for(let i=0;i<8;i++){r.push(galera('YYYYYY')?1:0);S.d=[...S.d,50+i]}S.d=d;S.gh=g;return r.join('')})==='11111110','pene in fila');
 const vede=n=>p.evaluate(n=>[...document.querySelectorAll('.testa .pal,.tab .on')].some(x=>x.textContent==n),n),tocca=n=>p.evaluate(n=>document.querySelector(`.crt [data-n="${n}"]`).click(),n),ha=n=>p.evaluate(n=>segni().has(n),n);
 for(const n of[cc.c[0],cc.c[1],cc.altri[1]])ko(!await vede(n),'in prigione vede '+n);ko(await vede(cc.altri[0]),'non vede quelli di prima');
 await tocca(cc.c[0]);ko(!await ha(cc.c[0]),'segna in prigione');await p.screenshot({path:OUT+'/pr-dentro.png'});
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[2]);
 ko(await vede(cc.altri[2]),'fuori non vede il numero nuovo');for(const n of[cc.c[0],cc.c[1]])ko(!await vede(n),'uscito di prigione vede '+n);await p.screenshot({path:OUT+'/pr-fuori.png'});
 await tocca(cc.c[0]);ko(await ha(cc.c[0]),'non recupera un numero ricordato');ko(!await vede(cc.c[0]),'segnato, e torna visibile nello storico');ko(await p.locator('.tab').count()===0,'il telefono ha il tabellone');
 await tocca(cc.c[5]);ko(!await ha(cc.c[5]),'segna un numero mai uscito');await tocca(cc.c[1]);ko(!await ha(cc.c[1]),'può provare a caso');
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[3]);await tocca(cc.c[1]);ko(await ha(cc.c[1]),'resta bloccato');
 // buio: «?» durante e anche dopo; un numero vecchio, fuori dalla vista, non si prova a caso; quelli in vista sì
 await p.evaluate(([c,a])=>{S.gh=null;IO.segni={};S.d=[c[2],a[0],90,c[0],c[1],a[1],a[2]];S.b=3;disegna()},[cc.c,cc.altri]);
 for(const n of[cc.c[0],cc.c[1],cc.altri[1]])ko(!await vede(n),'dopo il buio si vede '+n);ko(await vede(cc.altri[2])&&await vede(90),'non si vedono gli altri');ko((await p.locator('.testa .pal').allInnerTexts()).filter(x=>x==='?').length===3,'punti interrogativi');await p.screenshot({path:OUT+'/pr-buio.png'});
 await tocca(cc.c[6]);await tocca(cc.c[2]);ko(!await ha(cc.c[2]),'si prova a caso sui numeri vecchi');await tocca(cc.c[0]);ko(!await ha(cc.c[0]),'si prova a caso al buio');
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[3]);await tocca(cc.c[0]);ko(await ha(cc.c[0])&&!await vede(cc.c[0]),'al buio, a memoria');await tocca(cc.c[2]);ko(await ha(cc.c[2]),'numero vecchio a memoria');
 // fantasmi: coperti, un errore per estrazione, si segnano a memoria, il messaggio non svela il numero
 const f=await p.evaluate(()=>{S.gh=null;S.d=[44];S.fa=null;const m=infesta('ZZZZZZ');disegna();return{m,n:S.fa.map(x=>x[1])}});ko(f.m===2&&f.n[0]!==f.n[1],'non sono due fantasmi');ko(await p.locator('.crt .fan').count()===2,'fantasmi non disegnati');
 await tocca(f.n[0]);ko(!await ha(f.n[0]),'segna sotto il fantasma un numero non uscito');ko(!/\d/.test(await p.locator('#msg').innerText()),'il messaggio svela il numero');
 await p.evaluate(n=>{S.d.push(n);disegna()},f.n[0]);await tocca(f.n[1]);await tocca(f.n[0]);ko(!await ha(f.n[0]),'due tentativi per estrazione');
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[0]);await tocca(f.n[0]);ko(await ha(f.n[0])&&await p.locator('.crt .fan').count()===1,'il fantasma non se ne va');
 // 33: tutti liberi, i numeri si rivedono, via fantasmi e cacche
 await p.evaluate(([a,b])=>{S.d=[44];S.gh=null;S.fa=null;IO.segni={};arresta('ZZZZZZ',3);S.d.push(a);infesta('ZZZZZZ');S.ca=['ZZZZZZ',2];S.mt={c:9,m:{ZZZZZZ:[]}};disegna()},cc.c);
 ko(await p.locator('.crt .fan').count()===2&&await p.locator('.cac').count()===10&&!await vede(cc.c[0]),'preparazione del 33');
 await p.evaluate(()=>{S.d.push(33);speciale(33);disegna()});ko(await p.locator('.crt .fan,.cac').count()===0&&await vede(cc.c[0]),'il 33 non libera');await tocca(cc.c[0]);ko(await ha(cc.c[0]),'dopo il 33 non si segna');ko(/i morti.*prigionieri.*fantasmi.*cacche/.test(await p.evaluate(()=>S.e.x)),'testo del 33');
 console.log(await p.evaluate(()=>S.e.x));
 console.log('prigione: errori',errs);await b.close();process.exit(errs.length?1:0)})();

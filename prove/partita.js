// Tombola: controlla le cartelle, poi gioca partite intere con un tabellone e quattro telefoni.  node prove/partita.js [1|2|3|4] [vero]
// 1: regole, tutto a posto, segni a mano, foto, ripresa e nuova partita.  2: due servizi giù, segni automatici.  Sono indipendenti: si possono lanciare insieme.  «vero» usa la rete vera
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),OUT=process.env.OUT||require('os').tmpdir();const VERO=process.argv.includes('vero'),SOLO=+process.argv[2]||0,src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const URL0='https://x.github.io/tombola/',A={'access-control-allow-origin':'*'},ko=(c,m)=>{if(!c)throw Error(m)};
(async()=>{const b=await chromium.launch(),errs=[];let msgs={},t=0,giu=[],post=0,maxB=0;
const pag=async(url,vp)=>{const c=await b.newContext({viewport:vp,hasTouch:true,reducedMotion:'reduce'});await c.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith(URL0))return r.fulfill({body:src,contentType:'text/html'});if(/fonts\.g/.test(u))return r.continue();
  const h=u.match(/^https:\/\/(ntfy[^/]*)\/([^/?]+)/);if(!h)return r.abort();if(r.request().method()==='POST'){post++;maxB=Math.max(maxB,Buffer.byteLength(r.request().postData()))}
  if(VERO)return r.continue();if(giu.includes(h[1]))return r.abort();const k=h[0];
  if(r.request().method()==='POST'){(msgs[k]=msgs[k]||[]).push(JSON.stringify({id:'m'+(++t),event:'message',message:r.request().postData()}));return r.fulfill({body:'{}',headers:A})}
  if(u.includes('/json'))return r.fulfill({body:(msgs[k]||[]).join('\n'),headers:A});
  return r.fulfill({body:'retry: 200\n\n'+(msgs[k]||[]).map(x=>'data: '+x+'\n\n').join(''),headers:{...A,'content-type':'text/event-stream'}})});
 const p=await c.newPage();p.setDefaultTimeout(12000);p.on('pageerror',e=>errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(url);return p};
const foto=(p,n)=>p.screenshot({path:OUT+'/t'+SOLO+'-'+n+'.png'});
/* ogni telefono ha la sua pagella, il tabellone tutte, con titoli diversi e gli stessi voti */
const pagelle=async(tv,tel)=>{
 await tv.waitForFunction(()=>Object.keys(S.p).every(i=>S.f&&i in S.f));if(await tv.locator('.ov').count())await tv.click('.ov [data-a]');if(!await tv.locator('.ov .classe').count())await tv.click('.cmd [data-a=pagelle]');
 const l=await tv.locator('.classe li').evaluateAll(x=>x.map(q=>[q.querySelector('b').textContent,q.querySelector('small').textContent,q.querySelector('.voto').textContent]));ko(l.length===await tv.evaluate(()=>Object.keys(S.p).length)&&new Set(l.map(x=>x[1])).size===l.length,'pagelle: titoli doppi '+l);await foto(tv,'pagelle');
 const ts=await tv.evaluate(()=>S.ts);for(const [k,p] of tel.entries()){await p.waitForFunction(t=>S.ts>=t&&visto.ts>=t,ts);for(let i=0;i<9&&await p.locator('.ov [data-a=chiudi]').count();i++)await p.click('.ov [data-a=chiudi]');
  const [n,t]=await p.evaluate(()=>[nome(IO.i),$('.pagella').innerText]),r=l.find(x=>x[0]===n);ko(await p.locator('.pagella').count()===1&&r&&t.includes(n)&&t.includes(r[1])&&t.trim().endsWith(r[2])&&!/undefined|NaN|null/.test(t),'pagella sbagliata '+t);await p.evaluate(()=>scrollTo(0,0));await foto(p,'pagella'+k)}
 console.log('pagelle',l.map(x=>x.join(' · ')).join(' | '));await tv.click('.ov [data-a=chiudi]')};
/* 3: tombola dispettosa; 4: la stessa, senza soldi. Prima escono i dieci numeri speciali, poi si va avanti a caso fino al tombolino */
const dispetti=async(tv,tel)=>{
 await tv.click('[data-a=inizia]');await tv.click('.ov [data-sp="1"]');await tv.click('.ov [data-t="1"]');await foto(tv,'scelte');await tv.setViewportSize({width:390,height:844});await foto(tv,'scelte-tel');await tv.setViewportSize({width:1280,height:720});await tv.click('.ov [data-a=via]');
 for(const p of tel){await p.waitForSelector('.testa');ko(!await p.locator('#ia').count(),'si può ancora segnare da solo');await p.evaluate(()=>{IO.auto=true})}
 // prima di 79, 44, 48 e 17 qualcuno deve averli: li metto nel gioco solo se ci sono
 await tv.evaluate(()=>{window.coda=[5,6,7,8,17,13,22,79,71,69,44,31,32,33,34,48,90,41,42,43,45];pesca=l=>{while(coda.length){const n=coda.shift();if(l.includes(n))return n}return l[rnd(l.length)]}});
 const visti={},ids=await Promise.all(tel.map(p=>p.evaluate(()=>IO.i)));let cacca=0,fant=0,carcere=0,morti=0,furti=0,pegni=0,buio=0;
 for(let i=0;i<120&&!await tv.evaluate(()=>finita());i++){
  await tv.evaluate(()=>{fermo=0});await tv.click('.tav [data-a=estrai]');
  for(let giro=0;giro<8;giro++){
   const st=await tv.evaluate(()=>({ov:!!$('.ov'),e:S.e||null,mt:S.mt||null,ts:S.ts,v:S.v.length,q:Object.keys(S.p).map(i=>mano(i).length)}));if(!st.ov)break;
   if(st.e&&st.e.a){visti[st.e.n]=1;const p=tel[ids.indexOf(st.e.a)]||tv;await p.waitForSelector('.ov [data-sc],.ov:has-text("Evviva")');if(p!==tv&&await p.locator('.ov:has-text("Evviva")').count())await p.click('.ov [data-a=chiudi]');await p.waitForSelector('.ov [data-sc]');if(p!==tv&&st.e.n===79&&!furti)await foto(p,'ladro');await p.click('.ov [data-sc]');
     
     await tv.waitForFunction(c=>S.e.c!==c,st.e.c);if(st.e.n===79){furti++;const q=await tv.evaluate(()=>Object.keys(S.p).map(i=>mano(i).length));ko(q.reduce((a,x,k)=>a+Math.abs(x-st.q[k]),0)===2&&q.every(x=>x>0),'furto sbagliato '+st.q+' > '+q)}continue}
   if(st.e){visti[st.e.n]=1;if(!visti['f'+st.e.n+st.e.x.slice(0,5)]){visti['f'+st.e.n+st.e.x.slice(0,5)]=1;await foto(tv,'ev-'+st.e.n)}}
   await tv.click('.ov [data-a=avanti],.ov [data-a=chiudi],.ov [data-a=pagelle]')}
  const ts=await tv.evaluate(()=>S.ts);for(const p of tel)await p.waitForFunction(t=>S.ts>=t&&visto&&visto.ts>=t,ts);
  // niente si segna da solo, nemmeno a chi l'aveva attivato prima; i telefoni dopo il primo segnano a mano tutto quello che possono
  for(const p of tel.slice(1))await p.evaluate(()=>{const b=nascosti();for(const n of usciti(IO.i))if(!b.has(n)&&!segni().has(n)){const x=$(`.crt [data-n="${n}"]`);if(x){window.aMano=(window.aMano||0)+1;x.click()}}});
  // stesse cartelle e stessi numeri buoni sul tabellone e sui telefoni; nessuna cartella persa o doppia
  for(const [k,p] of tel.entries()){const a=await p.evaluate(()=>[JSON.stringify(cartDi(IO.i)),[...segni()].filter(x=>cartDi(IO.i).flat(2).includes(x)).sort().join(),galera(IO.i)]),b=await tv.evaluate(i=>{const n=nascosti();return[JSON.stringify(cartDi(i)),[...usciti(i)].filter(x=>!n.has(x)&&cartDi(i).flat(2).includes(x)).sort().join(),galera(i)]},ids[k]);ko(a[0]===b[0]&&a[2]===b[2],'cartelle diverse dopo '+await tv.evaluate(()=>ultimo()));if(k)ko(a[1]===b[1],'segni diversi: '+a[1]+' / '+b[1])}
  ko(await tv.evaluate(()=>{const l=Object.keys(S.p).flatMap(mano);return new Set(l).size===l.length&&l.length===Object.values(S.p).reduce((a,x)=>a+x[1],0)}),'cartelle perse');
  const s=await tv.evaluate(()=>({b:[...nascosti()],mt:S.mt,u:ultimo(),so:attivo(S.so),ga:Object.keys(S.p).filter(galera),nga:(S.gh||[]).map(x=>x[2])}));
  if(s.u===33)ko(!s.mt&&!s.ga.length&&await tv.evaluate(()=>!S.gh&&!S.fa&&!S.ca),'resurrezione incompleta');
  // quello che non si è visto non torna nello storico, e sul telefono non c'è il tabellone
  for(const p of tel)if(!await p.evaluate(()=>finita()))ko(await p.evaluate(()=>!$('.tab')&&!celati().some(n=>[...document.querySelectorAll('.testa .pal')].some(x=>x.textContent==n))),'lo storico svela un numero');
  // la disgrazia vale per tutti
  if(s.u===17)ko(await tv.evaluate(()=>S.r.length===1&&Object.keys(S.p).every(i=>!usciti(i).has(S.r[0]))&&sacco().includes(S.r[0])),'disgrazia sbagliata');
  if(s.b.length){buio++;ko(!(await tv.locator('.pal.pr').innerText()).includes(s.u),'numero visibile al buio');ko(!await tel[1].evaluate(u=>document.querySelector('.testa .pal').textContent.includes(u),s.u),'numero visibile sul telefono');if(buio===1){await foto(tv,'buio');await foto(tel[1],'buio-tel')}}
  if(s.so&&!visti.so){visti.so=1;await foto(tel[1],'sotto')}
  for(const [k,p] of tel.entries())if(s.ga.includes(ids[k])){carcere=Math.max(carcere,s.ga.length);if(!visti.ga){visti.ga=1;await foto(p,'prigione')}
   ko(!await p.evaluate(()=>{const t=S.d.slice(Math.min(...pene(IO.i).map(x=>x[1])));return t.some(n=>[...document.querySelectorAll('.testa .pal,.tab .on')].some(x=>x.textContent==n))}),'il prigioniero vede i numeri')}
  // le cacche: solo alla vittima, si tolgono strisciando, e togliendole non si tocca il numero sotto
  if(s.u===71){const v=await tv.evaluate(()=>S.ca&&S.ca[0]);if(v){for(const [k,p] of tel.entries())ko(await p.locator('.cac').count()===(ids[k]===v?10*await p.locator('.pg .crt').count():0),'cacche sbagliate');
    const p=tel[ids.indexOf(v)];if(p){for(let i=0;i<9&&await p.locator('.ov [data-a=chiudi]').count();i++)await p.click('.ov [data-a=chiudi]');await foto(p,'cacca');const seg=await p.evaluate(()=>[...segni()].join()),c=await p.locator('.pg .crt').first().boundingBox();
     for(const y of[.25,.5,.75]){await p.mouse.move(c.x+4,c.y+c.height*y);await p.mouse.down();await p.mouse.move(c.x+c.width-4,c.y+c.height*y,{steps:25});await p.mouse.up()}
     ko(await p.evaluate(()=>!document.querySelector('.pg .crt').querySelector('.cac')),'la cacca resta');ko(seg===await p.evaluate(()=>[...segni()].join()),'pulendo ha segnato');const q=await p.locator('.cac').count();await p.waitForFunction(q=>document.querySelectorAll('.cac').length>q,q,{timeout:9000});const q2=await p.locator('.cac').count(),n=await p.locator('.pg .crt').count();ko(q2-q<=2*n&&q2<=10*n,'le cacche tornano troppo in fretta');cacca=1}}}
  if(s.mt){
   // tutti quelli che hanno il 48 sono morti; ognuno si becca da solo e paga una volta
   const hh=await tv.evaluate(()=>[chiHa(48).sort().join(),Object.keys(S.mt.m).sort().join()]);ko(hh[0]===hh[1],'morti sbagliati');morti=hh[1].split(',').length;await foto(tel[1],'morti');
   for(const m of hh[1].split(',')){const q=tel.filter((p,k)=>ids[k]!==m).slice(0,2);for(const p of q){if(await p.locator('.ov [data-a=chiudi]').count())await p.click('.ov [data-a=chiudi]');await p.click(`[data-mo="${m}"]`)};await tv.waitForSelector('.ov:has-text("Ha parlato!")');pegni++;await foto(tv,'pegno');await tv.click('.ov [data-a=avanti]');ko(await tv.evaluate(m=>!S.mt||!S.mt.m[m],m),'ancora morto')}ko(await tv.evaluate(()=>!S.mt),'morti rimasti');ko(await tv.evaluate(()=>S.fa.length)===2*morti,'punizione sbagliata');
   {const q=hh[1].split(','),p=tel.find((p,k)=>q.includes(ids[k]));if(p){for(let i=0;i<9&&await p.locator('.ov [data-a=chiudi]').count();i++)await p.click('.ov [data-a=chiudi]');await p.waitForSelector('.crt .fan');fant=await p.locator('.crt .fan').count();ko(fant===2&&(await p.locator('.crt .fan').allInnerTexts()).join('')==='','fantasmi sbagliati '+fant);await p.evaluate(()=>$('.crt .fan').scrollIntoView({block:'center'}));await foto(p,'fantasmi')}}}
  const k=await tv.evaluate(()=>S.v.length);
  if(await tv.evaluate(()=>Object.keys(S.p).some(i=>vince(i,S.v.length,usciti(i))))){await tv.click('.cmd [data-a=voce]');await tv.locator('.ov [data-dai]').first().click();await tv.waitForFunction(k=>S.v.length>k,k);await tv.click('.ov [data-a=avanti],.ov [data-a=chiudi],.ov [data-a=pagelle]')}}
 const r=await tv.evaluate(()=>[S.d.length,finita(),new Set(S.d).size,S.ec]);ko(r[1],'non finisce');ko(await tel[1].evaluate(()=>window.aMano>10),'si è segnato da solo');console.log('dispettosa: numeri',r[0],'diversi',r[2],'eventi',r[3],'· speciali visti',Object.keys(visti).filter(Number).join(' '),'· furti',furti,'morti',morti,'pegni',pegni,'buio',buio,'prigionieri insieme',carcere,'fantasmi',fant,'cacca',cacca);
 await pagelle(tv,tel);await tel[1].reload();await tel[1].waitForSelector('text=Fine della partita');
 await tv.click('.tav [data-a=nuova]');for(const p of tel)await p.waitForSelector('text=Ci sei');ko(await tv.evaluate(()=>!S.x&&!S.z&&!S.e),'effetti rimasti')};
try{
 const tv=await pag(URL0,{width:1280,height:720});await foto(tv,'home');
 console.log('cartelle',await tv.evaluate(()=>{for(let i=0;i<5000;i++){const s=serie('prova'+i),n=s.flat(2).filter(Boolean).sort((a,b)=>a-b);if(n.length!==90||n.some((x,j)=>x!==j+1))return'numeri '+i;
  for(const c of s){if(c.some(r=>r.filter(Boolean).length!==5))return'righe '+i;for(let k=0;k<9;k++){const q=c.map(r=>r[k]).filter(Boolean);if(!q.length||q.some((x,j)=>j&&x<=q[j-1])||q.some(x=>Math.min(8,Math.floor(x/10))!==k))return'colonne '+i}}}return SMO.length===90?'ok':'smorfia '+SMO.length}));
 console.log('dialetti',await tv.evaluate(()=>DIA.every(d=>d.s.length===90&&d.s.every(Boolean)&&d.e.length===5)?DIA.map(d=>d.n).join(', '):'incompleti'));
 // regole, senza caso: due chiamate insieme; la riga dell'ambo non fa terno; un'altra riga sì
 const reg=await tv.evaluate(()=>{const s0=S;S={code:'PROVA1',ts:0,g:1,on:true,d:[],p:{AAAAAA:['A',2,0,1],BBBBBB:['B',2,0,1]},w:{},v:[],q:0,rm:{}};const sv=salva,di0=disegna,fe=festa;salva=disegna=festa=()=>{};
  try{const a=cartDi('AAAAAA')[0].map(r=>r.filter(Boolean)),b=cartDi('BBBBBB')[0].map(r=>r.filter(Boolean)),c=(i,w)=>ricevi({k:'c',i,g:1,w,n:S.d.length});
   S.d=[...new Set([...a[0].slice(0,2),...b[0].slice(0,2)])];c('BBBBBB',0);c('AAAAAA',0);c('BBBBBB',0);if(S.v.length!==1||S.v[0][1].join()!=='BBBBBB')return'pareggio';
   S.d=[...b[0]];c('BBBBBB',1);if(S.v.length!==1)return'terno sulla riga dell\'ambo';
   S.d.push(...b[1].slice(0,3));c('BBBBBB',1);if(S.v.length!==2||S.v[1][3]!==1)return'terno su un\'altra riga negato';
   S.d.push(b[1][3]);const q=S.d;S.d=q.filter(n=>n!==b[0][0]&&n!==b[0][1]);c('BBBBBB',2);if(S.v.length!==2)return'quaterna sulla riga del terno';
   S.d=q;c('BBBBBB',2);if(S.v.length!==3||S.v[2][3]!==0)return'quaterna sulla riga dell\'ambo negata';
   // tombolino: la cartella che ha fatto tombola non vale, un'altra dello stesso giocatore sì
   const cc=cartDi('BBBBBB').map(x=>x.flat().filter(Boolean));S.t=true;S.v=S.v.concat([[9,['AAAAAA'],0,0]]);S.d=[...cc[0]];c('BBBBBB',4);if(S.v.length!==5)return'tombola negata';c('BBBBBB',5);if(S.v.length!==5)return'tombolino con la stessa cartella';
   S.d.push(...cc[1]);c('BBBBBB',5);if(S.v.length!==6||!finita())return'tombolino negato';
   // premi: tornano sempre, sono multipli del taglio, crescono fino alla tombola
   for(const q of TAGLI)for(let n=1;n<=180;n++)for(const k of[5,6]){const p=q*n,u=taglio(p,q,k),m=dividi(p,k,u);if(m.reduce((a,x)=>a+x)!==p||n>=k&&m.includes(0)||m.some((x,i)=>x<0||x%q||i!==4&&x%u||i&&i<5&&x<m[i-1])||k===6&&m[5]>m[4])return'premi '+[q,n,k,m]}
   return'ok'}finally{S=s0;salva=sv;disegna=di0;festa=fe}});console.log('regole',reg);ko(reg==='ok','regole: '+reg);
 await tv.click('[data-a=apri]');const code=await tv.locator('.codice').innerText();
 const nomi=['Zia','Papà','Marta','<b>Ugo'],tel=[];
 for(const [i,n] of nomi.entries()){const p=await pag(URL0+'#'+code,{width:i?390:360,height:i?844:640});await p.fill('[name=n]',n);await p.click(`[data-c="${i+1}"]`);await p.click(`[data-mk="${i%2?'f':'m'}"]`);if(!i)await foto(p,'entra');await p.click('#fe button:not([type=button])');tel.push(p)}
 for(const p of tel)await p.waitForSelector('text=Ci sei');await tel[1].click('[data-a=cambia]');await tel[1].waitForSelector('text=Ci sei');await foto(tel[1],'attesa');
 await tv.fill('#fio [name=n]','Luca');await tv.click('#fio button');await tv.waitForSelector('text=5 giocatori');await tv.selectOption('#oq',SOLO===2||SOLO===4?'0':'10');await foto(tv,'sala');
 if(SOLO>2)await dispetti(tv,tel);else for(const g of SOLO?[SOLO]:[1,2]){
  if(!VERO)giu=g===2?['ntfy.sh','ntfy.envs.net']:[];
  await tv.click('[data-a=inizia]');if(g===1)ko(!await tv.locator('.ov [data-a=via]').count(),'parte senza chiedere il tombolino');
  await tv.click(`.ov [data-t="${g===1?1:0}"]`);if(SOLO!==2)await tv.waitForSelector('.conto:has-text("Torna tutto")');
  if(g===1){await tv.setViewportSize({width:390,height:844});await foto(tv,'premi-tel');await tv.setViewportSize({width:1280,height:720});await foto(tv,'premi');await tv.click('[data-pm="0"][data-v="1"]');await tv.waitForSelector('.conto.no');await tv.fill('[data-k="4"]','0');await tv.locator('[data-k="4"]').blur();await tv.waitForSelector('text=ne restano fuori');await tv.selectOption('#ptg','20');await tv.waitForSelector('.conto:has-text("Torna tutto")')}
  await tv.click('.ov [data-a=via]');if(g===1)ko(await tv.evaluate(()=>S.m.every(x=>x%20===0)),'taglio non rispettato');for(const p of tel){await p.waitForSelector('.testa');await p.setChecked('#ia',g===2||p!==tel[0])}
  // il telefono e il tabellone devono avere le stesse cartelle
  for(const p of tel){const [id,c]=await p.evaluate(()=>[IO.i,JSON.stringify(cartDi(IO.i))]);ko(c===await tv.evaluate(i=>JSON.stringify(cartDi(i)),id),'cartelle diverse')}
  if(g===1){await tel[0].evaluate(()=>ch.sonda());await tel[0].waitForTimeout(500);await tel[0].locator('.crt button').first().tap();await tel[0].waitForSelector('text=non è ancora uscito')}
  let ritardo=[],perso=0;const battute=[];
  for(let i=0;i<90&&!await tv.evaluate(()=>finita());i++){const t0=Date.now();await tv.evaluate(()=>{fermo=0});await tv.click('.tav [data-a=estrai]');const n=i+1;
   for(const p of tel)await p.waitForFunction(n=>S.d.length>=n,n);ritardo.push(Date.now()-t0);await tel[0].waitForTimeout(60);
   if(g===1){const u=await tv.evaluate(()=>ultimo()),c=tel[0].locator(`[data-n="${u}"]`);if(await c.count())await c.tap()}
   if(g===1&&i===20){await foto(tv,'tav');await foto(tel[0],'carte');const d=await pag(URL0+'#'+code,{width:390,height:844});await d.fill('[name=n]','Tardi');await d.click('#fe button:not([type=button])');await d.waitForSelector('text=Entri alla prossima');await d.close();
     await tv.setViewportSize({width:844,height:390});await foto(tv,'tav-tel-orizz');ko(await tv.evaluate(()=>[...document.querySelectorAll('.cmd button')].every(x=>x.getBoundingClientRect().bottom<=innerHeight)),'pulsanti tagliati');await tv.setViewportSize({width:390,height:844});await foto(tv,'tav-tel');await tv.click('.barra [data-a=vista]');await foto(tv,'host-carte');await tv.click('[data-a=vista]');await tv.setViewportSize({width:1280,height:720})
     await tel[2].reload();await tel[2].waitForSelector('.testa');await tel[2].waitForTimeout(400);ko(!await tel[2].locator('.ov').count(),'festeggia di nuovo le vincite vecchie')}
   const k=await tv.evaluate(()=>S.v.length),chi=[];for(const p of tel)if(await p.locator('.chiama').count())chi.push(p);
   if(chi.length){if(k===0)await foto(chi[0],'chiama');await Promise.all(chi.map(p=>p.click('.chiama')));await tv.waitForSelector('.ov h2');
    for(const p of chi){await p.waitForFunction(k=>S.v[k],k);if(await p.evaluate(k=>S.v[k][1][0]===IO.i,k)){await p.waitForSelector('.ov button');ko(await p.locator('.niente').count()===(SOLO===2?1:0),'battuta sul telefono');ko(await p.evaluate(()=>{const h=$('.ov h2'),r=document.createRange();r.selectNodeContents(h);const a=h.textContent;return['Quaterna!','Tombolino!'].every(t=>{h.textContent=t;r.selectNodeContents(h);const w=r.getBoundingClientRect().width;h.textContent=a;return w<=$('.ov>div').clientWidth-30})}),'titolo troppo largo');await foto(p,'evviva');await p.click('.ov button')}else{perso++;ko(!await p.locator('.ov').count(),'festeggia chi ha perso')}}
    ko((await tv.locator('.escl').innerText()).length>5,'manca esclamazione');{const b=await tv.locator('.niente').allInnerTexts();ko(SOLO===2?b.length===1&&!battute.includes(b[0]):!b.length,'battuta sbagliata');battute.push(...b)}await foto(tv,'vinto-'+k);await tv.click('.ov button')}
   if(await tv.evaluate(()=>finita()))break;
   // chi gioca sul tabellone non chiama: si prova «Vincita a voce»
   if(!chi.length&&await tv.evaluate(()=>!!vince(IO.i,S.v.length,usciti(IO.i)))){await tv.click('.cmd [data-a=voce]');await tv.click('.ov [data-dai]:has-text("Luca")');await tv.click('.ov [data-a]')}}
  await pagelle(tv,tel);await foto(tv,'fine');await tel[0].waitForSelector('text=Fine della partita');ritardo.sort((a,b)=>a-b);
  console.log('partita',g,await tv.evaluate(()=>S.d.length+' numeri · '+S.v.map((v,k)=>PRE[k]+' '+v[1].map(nome)+' '+euro(premio(k))).join(' · ')),'· ritardo medio',ritardo[ritardo.length>>1],'ms, massimo',ritardo.at(-1));
  const tot=await tv.evaluate(()=>!S.q||S.m.reduce((a,x)=>a+x,0)===piatto()&&S.m.length===quanti());ko(tot,'premi');
  const st=await tv.evaluate(()=>{const v=S.v,l=v.slice(0,4).map(x=>x[1][0]+x[2]+'/'+x[3]);return v.length===quanti()&&v.every(x=>x[1].length===1)&&l.every((x,j)=>!j||x!==l[j-1])&&v.slice(0,4).every((x,k)=>cartaK(x[2])[x[3]].filter(n=>S.d.slice(0,x[0]).includes(n)).length>=k+2)});ko(st,'pareggi o righe ripetute');console.log('chiamate arrivate seconde',perso);
  if(g===1){await tv.reload();await tv.click('[data-a=riprendi]');await tv.click('.tav [data-a=nuova]');await tv.waitForSelector('text=6 giocatori');for(const p of tel)await p.waitForSelector('text=Ci sei');
   await tv.locator('.gioc li',{hasText:'Tardi'}).locator('button').click();await tv.waitForSelector('text=5 giocatori')}}
}catch(e){errs.push(e.message)}
console.log('messaggi',post/3,'per servizio, il più lungo',maxB,'byte');console.log('errori',errs);await b.close();process.exit(errs.length?1:0)})();

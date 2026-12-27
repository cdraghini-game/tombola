// Prigione vista dal telefono, senza rete: numeri nascosti durante e dopo, si recuperano solo a memoria, un errore per estrazione.  node prove/prigione.js
const {chromium}=require('playwright'),path=require('path'),OUT=process.env.OUT||require('os').tmpdir();
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https:/,r=>r.abort());await p.goto('file://'+path.resolve(__dirname,'../index.html'));
 const ko=(c,m)=>{if(!c)errs.push(m)};
 const cc=await p.evaluate(()=>{MODE='io';ch={vivo:()=>true,aperto:()=>true,rifai(){},sonda(){}};S={code:'AAAAAA',ts:1,g:1,on:true,sp:true,d:[],p:{ZZZZZZ:['Zia',1,0,1],YYYYYY:['Ugo',1,0,1]},w:[],v:[],q:0};IO=caricaIo('x');IO.i='ZZZZZZ';IO.dentro=true;
  const c=cartDi('ZZZZZZ')[0].flat().filter(Boolean),altri=[];for(let n=1;n<=90&&altri.length<4;n++)if(!c.includes(n)&&![13,17,22,44,48,69,79,90].includes(n))altri.push(n);
  S.d=[altri[0],44];S.ga={i:'ZZZZZZ',s:2};S.gh=[['ZZZZZZ',2]];S.d.push(c[0],c[1],altri[1]);disegna();return{c,altri}});
 const vede=n=>p.evaluate(n=>[...document.querySelectorAll('.testa .pal,.tab .on')].some(x=>x.textContent==n),n),tocca=n=>p.evaluate(n=>document.querySelector(`.crt [data-n="${n}"]`).click(),n),ha=n=>p.evaluate(n=>segni().has(n),n);
 for(const n of[cc.c[0],cc.c[1],cc.altri[1]])ko(!await vede(n),'in prigione vede '+n);ko(await vede(cc.altri[0]),'non vede quelli di prima');
 await tocca(cc.c[0]);ko(!await ha(cc.c[0]),'segna in prigione');await p.screenshot({path:OUT+'/pr-dentro.png'});
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[2]);
 ko(await vede(cc.altri[2]),'fuori non vede il numero nuovo');for(const n of[cc.c[0],cc.c[1]])ko(!await vede(n),'uscito di prigione vede '+n);await p.screenshot({path:OUT+'/pr-fuori.png'});
 await tocca(cc.c[0]);ko(await ha(cc.c[0]),'non recupera un numero ricordato');ko(await vede(cc.c[0]),'segnato ma ancora nascosto');
 await tocca(cc.c[5]);ko(!await ha(cc.c[5]),'segna un numero mai uscito');await tocca(cc.c[1]);ko(!await ha(cc.c[1]),'può provare a caso');
 await p.evaluate(n=>{S.d.push(n);disegna()},cc.altri[3]);await tocca(cc.c[1]);ko(await ha(cc.c[1]),'resta bloccato');
 console.log('prigione: errori',errs);await b.close();process.exit(errs.length?1:0)})();

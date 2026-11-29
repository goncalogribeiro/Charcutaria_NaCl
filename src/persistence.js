
// IndexedDB: snapshot integral, com fallback legado e revisão otimista.
(async function initPersistence(){
 const status=$('libStatus8'), controls=['recipe8','batch8','delete8','restore8','load8'];
 const lock=on=>controls.forEach(k=>$(k).disabled=on);
 const legacyPersist=persist8; let revision=0, ready=false;
 lock(true);
 try {
  const saved=await CharcutariaDB.get('settings','library');
  if(saved){if(!Array.isArray(saved.records)||!saved.records.every(r=>r&&typeof r.name==='string'&&['receita','lote'].includes(r.kind)&&valid8(r.data)))throw Error('Biblioteca IndexedDB inválida');lib8=saved.records;revision=saved.revision||0;}
  else {revision=await CharcutariaDB.saveLibrary(lib8,0);}
  ready=true;refreshLib8();status.textContent='Biblioteca IndexedDB ativa. Exporte backups regularmente.';
 } catch(e){status.textContent='IndexedDB indisponível: armazenamento legado mantido. '+e.message;}
 finally{lock(false);}
 persist8=async function(){
  if(!ready){legacyPersist();return;}
  lock(true);const records=JSON.parse(JSON.stringify(lib8));
  try{revision=await CharcutariaDB.saveLibrary(records,revision);refreshLib8();status.textContent='Biblioteca salva no IndexedDB.';}
  catch(e){refreshLib8();status.textContent='Alterações NÃO salvas: '+e.message+'. Exporte a biblioteca antes de recarregar.';}
  finally{lock(false);}
 };
})();

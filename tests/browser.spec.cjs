const {test,expect}=require('@playwright/test');
test('navegação, biblioteca, recarga e offline',async({page,context})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:8000/index.html');
 await expect(page.locator('#nav10 a')).toHaveCount(6);
 await page.locator('#nav10 a[href="#lotes"]').click();
 await expect(page.locator('#recipe8')).toBeVisible();
 await expect(page.locator('#libStatus8')).toContainText('IndexedDB ativa');
 page.once('dialog',d=>d.accept('Receita teste'));
 await page.locator('#recipe8').click();
 await expect(page.locator('#libStatus8')).toContainText('salva no IndexedDB');
 await page.reload();
 await expect(page.locator('#library8 option')).toContainText('Receita teste');
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await page.reload();
 await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await context.setOffline(true);
 await page.reload();
 await expect(page.locator('#nav10 a')).toHaveCount(6);
 expect(errors).toEqual([]);
});
test('migração de biblioteca legada e conflito de revisão',async({page})=>{
 await page.goto('http://localhost:8000/archive/v1.0/index.html');
 await page.evaluate(()=>localStorage.setItem('charcutaria-library-v8',JSON.stringify([{kind:'receita',name:'Legado',data:snapshot8('receita')}]))); 
 await page.goto('http://localhost:8000/index.html#lotes');
 await expect(page.locator('#library8 option')).toContainText('Legado');
 const result=await page.evaluate(async()=>{const a=await CharcutariaDB.get('settings','library');await CharcutariaDB.saveLibrary(a.records,a.revision);try{await CharcutariaDB.saveLibrary(a.records,a.revision);return false;}catch(e){return e.message.includes('outra aba');}});
 expect(result).toBe(true);
});

test('consulta científica e cache offline',async({page,context})=>{await page.goto('http://localhost:8000/index.html#biblioteca');await expect(page.locator('#auditResults > div')).toHaveCount(80);await page.locator('#auditQuery').fill('cardamomo');await expect(page.locator('#auditResults > div')).toHaveCount(4);await page.locator('#auditProduct').selectOption('Embutido seco');await expect(page.locator('#auditResults > div')).toHaveCount(1);await page.evaluate(async()=>{await navigator.serviceWorker.ready;});await page.reload();await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);await context.setOffline(true);await page.reload();await expect(page.locator('#auditResults > div')).toHaveCount(80);});

test('indicadores documentais: denominador e correspondência exata',async({page})=>{await page.goto('http://localhost:8000/index.html');await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);const result=await page.evaluate(()=>{ingredients=[{n:'Coentro',d:1,on:true},{n:'Pimenta-branca',d:2,on:true}];$('mass').value='1000';$('mix10').value='2000';$('rangeContext').value='dry';const valid=indicators();$('mix10').value='999';const invalid=indicators();$('mix10').value='2000';$('rangeContext').value='precooked';const pre=indicators();return {valid,invalid,pre,pepper:!!CharcutariaEvidence.range('dry','Pimenta-branca')};});expect(result.valid).toContain('FAO1991-T7-coriander-0');expect(result.valid).toContain('Dentro da faixa');expect(result.invalid).not.toContain('FAO1991-T7');expect(result.pre).toContain('FAO1991-T7-coriander-1');expect(result.pepper).toBe(false);});

test('catálogo contém todos os ingredientes documentais sem ativação automática dos novos',async({page})=>{await page.goto('http://localhost:8000/index.html');const result=await page.evaluate(async()=>{const d=await fetch('./data/references/audit.json').then(r=>r.json());return {missing:d.claims.filter(c=>!ingredients.some(i=>i.n===c.ingredient)).map(c=>c.ingredient),newItems:ingredients.filter(i=>['Cardamomo','Anis','Alcaravia','Macis','Manjerona','Estragão','Mostarda em semente','Páprica não especificada','Pimenta não especificada'].includes(i.n))};});expect(result.missing).toEqual([]);expect(result.newItems).toHaveLength(9);expect(result.newItems.every(i=>i.d===0&&!i.on)).toBe(true);});

test('zimbro: referências múltiplas sem fusão de denominadores',async({page})=>{await page.goto('http://localhost:8000/index.html');await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);const r=await page.evaluate(()=>{ingredients=[{n:'Zimbro',d:2,on:true}];$('mass').value='1000';$('mix10').value='1200';report();return {claims:CharcutariaEvidence.forIngredient('Zimbro'),text:$('report').textContent};});expect(r.claims).toHaveLength(2);expect(r.text).toContain('EU-2016-JUN-36');expect(r.text).toContain('FAO-SSSP-T4-juniper');expect(r.text).toContain('Comparação indisponível: denominador não equiparado');expect(r.text).toContain('Dose atual: 2 g/kg de carne');});

test('inventário taxonômico cobre catálogo e permite consultar zimbro',async({page})=>{await page.goto('http://localhost:8000/index.html#biblioteca');const data=await page.evaluate(async()=>{const t=await fetch('./data/references/taxonomy.json').then(r=>r.json());return {missing:Object.keys(spices).filter(n=>!t.records.some(r=>r.name===n)),count:t.records.length};});expect(data.missing).toEqual([]);expect(data.count).toBe(43);await page.getByText('Inventário taxonômico preliminar',{exact:true}).click();await page.getByRole('textbox',{name:'Pesquisar taxonomia'}).fill('zimbro');await expect(page.getByText(/Zimbro \| Juniperus communis/)).toBeVisible();});

test('fitoquímica do zimbro preserva matriz e unidade',async({page})=>{await page.goto('http://localhost:8000/index.html#biblioteca');await page.getByText('Composição fitoquímica documentada',{exact:true}).click();await expect(page.getByText(/β-mirceno.*14.12.*% relativo.*óleo essencial comercial/)).toBeVisible();const d=await page.evaluate(()=>fetch('./data/references/phytochemistry.json').then(r=>r.json()));expect(d.records).toHaveLength(58);expect(d.records.every(r=>r.massFraction===null&&r.extractionYield===null)).toBe(true);});

test('glossário sensorial diferencia aroma de intensidade',async({page})=>{await page.goto('http://localhost:8000/index.html#biblioteca');await page.getByText('Composição fitoquímica documentada',{exact:true}).click();await expect(page.getByText(/Linalol — Flores, ervas frescas e toque cítrico/)).toBeVisible();});

test('exploração aromática não altera receita',async({page})=>{await page.goto('http://localhost:8000/index.html');const before=await page.evaluate(()=>JSON.stringify(ingredients));await page.getByRole('combobox',{name:'Família aromática'}).selectOption('Resinoso');await expect(page.getByText('Zimbro — Resinoso, pinheiro, madeira e toque cítrico',{exact:false})).toBeVisible();await expect(page.getByText('Cravo — Quente, aroma característico de cravo',{exact:true})).toHaveCount(0);expect(await page.evaluate(()=>JSON.stringify(ingredients))).toBe(before);});

test('seleção aromática explícita inicia com dose zero',async({page})=>{await page.goto('http://localhost:8000/index.html');await page.evaluate(()=>{ingredients.find(x=>x.n==='Zimbro').on=false;render();});await page.getByRole('combobox',{name:'Família aromática'}).selectOption('Resinoso');await page.getByRole('button',{name:'Selecionar (dose zero) — Zimbro',exact:true}).click();expect(await page.evaluate(()=>ingredients.find(x=>x.n==='Zimbro'))).toMatchObject({on:true,d:0});await expect(page.locator('#culinaryWheel svg')).toHaveCount(1);});

test('visão científica mantém matriz e fonte sem modificar receita',async({page})=>{await page.goto('http://localhost:8000/index.html');const before=await page.evaluate(()=>JSON.stringify(ingredients));await page.getByRole('combobox',{name:'Família aromática'}).selectOption('Resinoso');await page.getByRole('checkbox',{name:'Mostrar evidências científicas'}).check();await expect(page.getByText(/β-mirceno — 14,12 % relativo.*óleo essencial comercial/)).toBeVisible();expect(await page.evaluate(()=>JSON.stringify(ingredients))).toBe(before);});

test('intervalos fitoquímicos preservam variabilidade',async({page})=>{await page.goto('http://localhost:8000/index.html');const d=await page.evaluate(()=>fetch('./data/references/phytochemistry.json').then(r=>r.json()));expect(d.records.filter(r=>r.range&&r.unit==='% relativo')).toHaveLength(9);expect(d.records.filter(r=>r.range).every(r=>r.value===null&&r.range[0]<=r.range[1])).toBe(true);});

test('amostras de tomilho preservam fontes distintas',async({page})=>{await page.goto('http://localhost:8000/index.html');const d=await page.evaluate(()=>fetch('./data/references/phytochemistry.json').then(r=>r.json()));expect(d.records.filter(r=>r.ingredient==='Tomilho'&&r.compound==='Timol').map(r=>r.value)).toEqual([46.4,.98]);});

test('macis e noz-moscada preservam amostras distintas',async({page})=>{await page.goto('http://localhost:8000/index.html');const d=await page.evaluate(()=>fetch('./data/references/phytochemistry.json').then(r=>r.json()));expect(d.records.filter(r=>r.ingredient==='Macis').every(r=>r.plantPart==='arilo')).toBe(true);expect(d.records.filter(r=>r.ingredient==='Noz-moscada'&&r.compound==='Miristicina').map(r=>r.value)).toEqual([10.73,7.86]);});

test('balanço nominal exige dados e calcula concentração final',async({page})=>{await page.goto('http://localhost:8000/index.html');await page.evaluate(()=>{$('mass').value='1000';const x=ingredients.find(x=>x.n==='Pimenta-do-reino');x.on=true;x.d=2;render();});await page.getByRole('combobox',{name:'Ingrediente para balanço'}).selectOption('Pimenta-do-reino');await page.getByRole('spinbutton',{name:'Concentração medida (mg/kg)',exact:true}).fill('50000');await page.getByRole('spinbutton',{name:'Retenção hipotética (%)',exact:true}).fill('80');await page.getByRole('spinbutton',{name:'Massa final do produto (g)',exact:true}).fill('800');await expect(page.locator('#compoundBalanceResult')).toContainText('100 mg/kg final');await page.getByRole('spinbutton',{name:'Retenção hipotética (%)',exact:true}).fill('101');await expect(page.locator('#compoundBalanceResult')).toContainText('Não calculável');});

test('balanço restringe ingredientes por composto',async({page})=>{await page.goto('http://localhost:8000/index.html');await page.evaluate(()=>{for(const n of ['Pimenta-do-reino','Gengibre']){let x=ingredients.find(x=>x.n===n);if(!x){x={n,d:2,on:true};ingredients.push(x);}x.on=true;x.d=2;}render();report();});const i=page.getByRole('combobox',{name:'Ingrediente para balanço'});await expect(i.locator('option[value="Gengibre"]')).toHaveCount(0);await page.getByRole('combobox',{name:'Composto pungente'}).selectOption('6-gingerol');await expect(i.locator('option[value="Gengibre"]')).toHaveCount(1);await expect(i.locator('option[value="Pimenta-do-reino"]')).toHaveCount(0);});

test('persistência química distingue receita de lote e recupera parâmetros',async({page})=>{await page.goto('http://localhost:8000/index.html');const result=await page.evaluate(()=>{const n='Pimenta-do-reino';let x=ingredients.find(x=>x.n===n);if(!x){x={n,d:2,on:true};ingredients.push(x);}x.on=true;x.d=2;$('mass').value='1000';$('compoundBalanceState').value=JSON.stringify({compound:'Piperina',ingredient:n,concentration:'50000',retention:'80',finalMass:'800'});report();const lot=snapshot8('lote'),recipe=snapshot8('receita');loadSnapshot8(recipe);const recipeResult=$('compoundBalanceResult').textContent;loadSnapshot8(lot);const lotResult=$('compoundBalanceResult').textContent;const legacy=JSON.parse(JSON.stringify(lot));delete legacy.fields.compoundBalanceState;loadSnapshot8(legacy);return {lot:JSON.parse(lot.fields.compoundBalanceState),recipe:JSON.parse(recipe.fields.compoundBalanceState),recipeResult,lotResult,legacyResult:$('compoundBalanceResult').textContent};});expect(result.lot.finalMass).toBe('800');expect(result.recipe.finalMass).toBe('');expect(result.recipe.concentration).toBe('50000');expect(result.recipeResult).toContain('Não calculável');expect(result.lotResult).toContain('100 mg/kg final');expect(result.legacyResult).toContain('Não calculável');});

test('piperina conserva unidade mássica e faixa original',async({page})=>{await page.goto('http://localhost:8000/index.html');const d=await page.evaluate(()=>fetch('./data/references/phytochemistry.json').then(r=>r.json()));const p=d.records.filter(r=>r.compound==='Piperina');expect(p).toHaveLength(3);expect(p.every(r=>r.unit==='mg/kg'&&r.range[0]<=r.range[1])).toBe(true);expect(p.find(r=>r.sourceId==='PIP-KOREA-71').mean).toBe(44180);});

test('cadastro único preserva valores legados e perfis preliminares',async({page})=>{await page.goto('http://localhost:8000/index.html');const result=await page.evaluate(()=>({count:ingredientCatalog.entries.length,spices:Object.keys(spices).length,culinary:culinaryProfiles.length,chemistry:Object.keys(chemistry).length,defaults:ingredientCatalog.entries.every(e=>spices[e.name]===e.legacyDefaultGPerKg),flags:ingredientCatalog.entries.every(e=>!e.safetyValidation&&!e.operationalUse)}));expect(result).toEqual({count:43,spices:43,culinary:28,chemistry:20,defaults:true,flags:true});});

test('adaptador científico central resolve referências exatas e funciona offline',async({page,context})=>{
 await page.goto('http://localhost:8000/index.html');
 await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);
 const check=()=>page.evaluate(async()=>{const a=await ingredientEvidence.load(),b=await ingredientEvidence.load();return {same:a===b,claims:a.audit.claims.length,compounds:a.phytochemistry.records.length,taxonomy:a.taxonomy.records.length,links:ingredientCatalog.entries.every(e=>JSON.stringify(a.claimsFor(e.name).map(x=>x.id))===JSON.stringify(e.documentaryClaimIds)&&JSON.stringify(a.compoundsFor(e.name).map(x=>x.id))===JSON.stringify(e.phytochemistryIds)),unknown:a.claimsFor('desconhecido').length,pepper:!!CharcutariaEvidence.range('dry','Pimenta-branca')};});
 const expected={same:true,claims:80,compounds:58,taxonomy:43,links:true,unknown:0,pepper:false};
 expect(await check()).toEqual(expected);
 await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
 await page.reload();await expect.poll(()=>page.evaluate(()=>!!navigator.serviceWorker.controller)).toBe(true);
 await context.setOffline(true);await page.reload();
 await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);
 expect(await check()).toEqual(expected);
});

test('dosagens FAO 1985 preservam contexto e forma não especificada',async({page})=>{await page.goto('http://localhost:8000/index.html');await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);const result=await page.evaluate(()=>({fen:CharcutariaEvidence.forIngredient('Feno-grego'),white:CharcutariaEvidence.forIngredient('Pimenta-branca'),dry:CharcutariaEvidence.range('dry','Pimenta-branca'),mustard:CharcutariaEvidence.forIngredient('Mostarda em semente')}));expect(result.fen[0].originalValue).toEqual([0.5,1]);expect(result.fen[0].denominator).toBe('formulação');expect(result.fen[0].commercialForm).toBeNull();expect(result.white).toHaveLength(2);expect(result.dry).toBeUndefined();expect(result.mustard.every(x=>x.sourceId!=='FAO-SSSP')).toBe(true);});

test('alho fresco e páprica doce preservam referências contextuais',async({page})=>{await page.goto('http://localhost:8000/index.html');await expect.poll(()=>page.evaluate(()=>!!window.CharcutariaEvidence)).toBe(true);const v=await page.evaluate(()=>({fresh:CharcutariaEvidence.forIngredient('Alho fresco'),dry:CharcutariaEvidence.forIngredient('Alho seco'),sweet:CharcutariaEvidence.forIngredient('Páprica doce'),smoked:CharcutariaEvidence.forIngredient('Páprica defumada')}));expect(v.fresh.map(x=>x.originalValue[0])).toEqual([0.1,0.4,4]);expect(v.sweet[0].originalValue).toEqual([22,22]);expect(v.dry).toEqual([]);expect(v.smoked).toEqual([]);});

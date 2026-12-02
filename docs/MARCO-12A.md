# Marco 12A — escopo e matriz inicial (12A.01)

30/11/2026. Baseline: e9b9793b7599280bcd5f83a730a4ac96832bce4c. Branch exclusiva research/base-cientifica-v1.1; PR #2 draft. Não alterar main, publicar ou mesclar sem autorização.

## Mandato
Máximo rigor científico na fundamentação, mínima complexidade necessária na utilização prática. Priorizar dosagens documentadas, perfis sensoriais em linguagem comum, harmonizações fundamentadas e funcionalidades úteis. Suspender extração individual dos 345 VOCs de Merlo, matriz integral de Antonio, aminoácidos livres, TBARS, peróxidos, índices de retenção, íons e validação instrumental sem impacto prático. Preservar integralmente registros, IDs, conflitos, supersessões, quarentenas e flags. Segurança e legislação são exceções ao filtro de utilidade instrumental e frentes transversais. NaCl único sal de conservação intencionalmente adicionado não demonstra segurança. Nunca inferir aw ou liberação sanitária por perda de massa, aparência ou concentração nominal de sal. Não promover registros research_only automaticamente. Separar observação experimental, prática documentada, orientação validada e hipótese. Ausência de dados é null, não zero. Exigir fonte, localizador, forma, matriz, unidade, denominador, agentes de cura, limitações e status. Não converter óleo essencial em dose de especiaria. Harmonização tradicional não é sinergia demonstrada.

## Matriz transversal de presença documental
Fonte: arquivos reais no baseline: src/catalog.js, data/references/audit.json, taxonomy.json, phytochemistry.json. P = proposta/presença, L = lacuna no arquivo consultado, não ausência universal; números nas colunas FAO/audit e fitoquímica são contagens de registros, não validação. Default = valor legado do catálogo, não dose recomendada ou segura. Zero é valor de software, não evidência. P* = ocorrência textual no bloco R (triagem por substring, pode ser falso positivo; não comprova harmonização). Todas as restrições, fontes primárias e aplicabilidade por forma/matriz permanecem pendentes de reauditoria 12A. Identidade proposta não equivale a espécie confirmada. Nenhum perfil promovido nesta rodada.

| Nº | Entrada | Default legado | Taxonomia | Audit (n) | Perfil preliminar | Fitoquímica (n) | Receita (triagem) |
|---:|---|---:|---|---|---|---|---|
| 1 | Pimenta-do-reino preta ou branca | 0 | P | 1 | L | L | L |
| 2 | Semente de aipo | 0 | P | 1 | L | L | L |
| 3 | Cebola | 0 | P | 1 | L | L | L |
| 4 | Alho | 0 | P | 1 | L | L | P* |
| 5 | Cardamomo | 0 | P | 4 | L | 5 | L |
| 6 | Anis | 0 | P | 1 | L | 2 | L |
| 7 | Alcaravia | 0 | P | 2 | L | 2 | L |
| 8 | Macis | 0 | P | 4 | L | 5 | L |
| 9 | Manjerona | 0 | P | 3 | L | L | L |
| 10 | Estragão | 0 | P | 2 | L | 4 | L |
| 11 | Mostarda em semente | 0 | P | 2 | L | L | L |
| 12 | Páprica não especificada | 0 | P | 4 | L | L | L |
| 13 | Pimenta não especificada | 0 | P | 3 | L | L | L |
| 14 | Pimenta-do-reino | 3 | P | L | P | 4 | P* |
| 15 | Pimenta-branca | 2 | P | L | P | L | L |
| 16 | Alho seco | 3 | P | L | P | L | P* |
| 17 | Alho fresco | 8 | P | L | P | L | P* |
| 18 | Páprica doce | 5 | P | L | L | L | P* |
| 19 | Páprica defumada | 3 | P | L | L | L | L |
| 20 | Alecrim | 1 | P | L | P | 3 | P* |
| 21 | Tomilho | 1 | P | 2 | P | 6 | P* |
| 22 | Louro | 0.5 | P | 2 | P | 1 | P* |
| 23 | Zimbro | 2 | P | 2 | P | 8 | P* |
| 24 | Coentro | 3 | P | 4 | P | 4 | P* |
| 25 | Erva-doce | 2 | P | L | P | 2 | P* |
| 26 | Cominho | 1 | P | 4 | P | 2 | L |
| 27 | Noz-moscada | 0.5 | P | 4 | P | 4 | P* |
| 28 | Cravo | 0.2 | P | 4 | P | 1 | L |
| 29 | Canela | 0.3 | P | 2 | P | 2 | L |
| 30 | Gengibre | 1 | P | 4 | P | L | L |
| 31 | Orégano | 1 | P | L | P | 3 | L |
| 32 | Mostarda | 2 | P | L | P | L | P* |
| 33 | Pimenta-da-jamaica | 0.5 | P | 4 | P | L | L |
| 34 | Feno-grego | 3 | P | L | L | L | P* |
| 35 | Sálvia | 1 | P | 3 | P | L | P* |
| 36 | Pimenta-calabresa | 1.5 | P | L | P | L | L |
| 37 | Casca de laranja | 1 | P | L | L | L | L |

## Baseline verificado
Workflow 343 (46423349980), jobs static e browser aprovados; checkout do merge virtual dfe889020fa8a829ba371011630a67222775c317; 19 testes Playwright aprovados. 66 JSON; 2205 IDs no escopo -11a/-11b, 16 supersedidos, 892 excluídos não supersedidos, 1297 candidatos canônicos (não validados). CLI de índice verificada, filtro /-11[ab]\\.json$/ não inclui futuros -12a. Interface consulta audit.json; cache inclui audit, taxonomy e phytochemistry, não todo research. IndexedDB com fallback legado e revisão otimista. Não alterar índice sem testar compatibilidade.

## Próximas frentes
12A.01 complementar: localizar handoff histórico; reabrir fontes primárias e auditar abrangência do índice. 12A.02 doses e perfis por forma, 12A.03 harmonização, 12A.04 madeiras, 12A.05 formulação/maturação, 12A.06 segurança e legislação transversal desde agora, 12A.07 integração. Cada incremento com SHA, testes e limitações. Sem publicação ou merge.

## Aditivo 12A.02A — consolidação sequencial e autonomia
Aprovado pelo usuário: separar acervo científico preservado de cadastro operacional único por campo (SSOT). Recuperar antes de pesquisar novamente; auditar, selecionar, cadastrar, integrar e testar dentro do objetivo autorizado, sem aprovações intermediárias. Registrar lacunas e decisões; não promover quarentena ou confundir evidência experimental com segurança. Ordem: consolidação do acervo; ingredientes; carnes/cortes/produtos; harmonizações; formulação; madeiras/defumação; processos; maturação/lotes; integração. Segurança e legislação transversais e prioritárias. Concluir fundamentos antes de avançar; não exigir conhecimento absoluto, mas justificar lacunas residuais. Sem merge/main/publicação sem autorização.
### Inventário documental
Executar `node scripts/build-research-inventory.cjs data/research /tmp/research-inventory.json`. Indexa arrays de primeiro nível em todos os JSON, inclusive metadados auxiliares; chave única por arquivo/campo/posição, ID qualificado para referência, colisões explícitas. Não é contagem de observações independentes. Arquivos originais são autoridade; não copia valores científicos para o cadastro. Índice canônico 11A/11B preservado; registros fora dele recebem status canônico nulo, não aprovado. Deduplication-10i.json contém vínculos e supersessões por arquivo que permanecem documentais até reconciliação explícita. Não interpretar quarentena false como elegibilidade. Testes estáticos verificam cobertura, determinismo, colisões, preservação de status legado e CLI. Não há integração na interface nem nova evidência promovida nesta etapa.

### Reconciliação e materialização (12A.02A.1)
Workflow 355, run 46431450250, HEAD 3fbc1cadc1a288bf5a18c2703f2f859ec901ed22: logs static/browser conferidos, 19 testes Playwright aprovados. 66 arquivos, 3009 localizações, 2594 registros principais, 2588 identificados, 57 IDs em colisão, 72 vínculos documentais duplicados Patarata, zero vínculos não resolvidos segundo os campos testados, dois registros Zastrow disputados/supersedidos, 1297 candidatos canônicos legados (não validação). Relações preservadas no inventário; não representam nova leitura primária. 
Gerar a base documental local com `node scripts/materialize-research.cjs` (diretório padrão generated/research, não inserir no diretório de fontes). O manifesto contém hashes SHA-256 das fontes e da saída; o teste verifica reprodução e integridade. Não manter cópia manual de valores de pesquisa no cadastro. A saída gerada não é cadastro operacional. Seleção cadastral deve referenciar fonte/registro/localizador, identidade e forma, unidade/denominador, classificação e limitações; excluir quarentenas, supersedidos e conflitos não resolvidos. Candidato canônico não é aprovação. A aprovação científica é por campo e finalidade, nunca por simples presença no índice. Publicação, merge e liberação sanitária continuam fora do escopo.

### Seleção cadastral por campo (12A.02A.1)
Workflow 361 (46431943690), HEAD 177aaec7785c4bc2cbdacaa59d4a7a32eac5a4ca: logs static e browser conferidos, 19 testes aprovados; inventário materializado SHA-256 d8a490117f51d3798e3eaef4695bbb983be3df003ab1fd6a47152bc479166ff9.
Executar `node scripts/select-research-fields.cjs data/research DECISOES.json SAIDA.json`. DECISOES é array de aprovações explícitas por ingrediente, forma e campo; cada decisão requer arquivo, ID, hash SHA-256, localizador, referência, justificativa, aplicabilidade, classe de evidência e flags false. O gate bloqueia quarentenas, supersessões e relações históricas impeditivas; exige correspondência exata de valor, unidade, denominador, produto, ingrediente e forma nas dosagens. Fontes que não explicitam forma/denominador requerem antes registro auditado e contextualizado, sem inventar informação. Descrições qualitativas dependem de revisão humana/científica explícita; o gate não comprova equivalência semântica nem suficiência bibliográfica. Escopo inicial: registros identificados do array records em data/research; referências históricas em data/references ainda exigem adaptação rastreável. Saída exclusivamente documental, sem recomendação de cura, segurança ou uso operacional. Nenhuma decisão real de promoção nesta etapa; testes sintéticos não são evidência científica. Próximo módulo deverá implementar cadastro único e integração à interface, com decisões reais auditadas.

### 12A.02A.2 — primeira migração cadastral
Workflow 367, run 46432430075: static e browser conferidos (19 testes; gate de seleção aprovado). Módulo estrutural encerrado; limitações de referência, forma e interpretação semântica serão tratadas durante ingredientes, conforme autorização. Cadastro data/catalog/ingredients.js contém 43 entradas (37 especiarias + 6 complementares), 43 propostas taxonômicas, 28 descrições culinárias preliminares, 20 perfis químicos preliminares, 64 IDs documentais e 58 IDs fitoquímicos. Migração programática do baseline df3af136402ba203ab259e2c4e4e16e2e201fd85, sem novas aprovações científicas. catalog.js deriva spices e chemistry; app.js deriva culinaryProfiles com ordem original; index.html e sw.js carregam cadastro, cache r21. Testes estáticos e browser adicionais incluídos. Referências históricas permanecem preservadas, e a interface científica ainda lê audit.json, taxonomy.json e phytochemistry.json; convergência desse consumo e revisão por campo são pendências explícitas. Defaults legados não são recomendações; status preliminar preservado; nenhuma validação de segurança ou nova promoção via gate. Não avançar aos demais módulos antes da consolidação dos ingredientes. 

### 12A.02A.2 — acesso científico centralizado
Migração anterior: workflow 383 (46433255837) success; logs do 381 confirmaram 20 testes browser e registro 43/37/64/58. Novo adaptador src/ingredient-evidence.js resolve vínculos exatos, rejeita IDs duplicados ou sem vínculo e reutiliza carregamento. app.js e evidence.js consomem adaptador; taxonomia vem do cadastro; audit e fitoquímica permanecem fontes históricas, sem duplicar valores. Cache R22; teste adicional online/offline e verificações estáticas. Commit funcional 7a35d6deacd4eefad3098e8254d176a568cb2940. Nenhuma nova aprovação científica. Pendente confirmação CI e auditoria de dosagens e descritores por forma.

### 12A.02A.2 — dosagens documentais FAO
Workflow 398 aprovado; HEAD 11b210148a7f817adba58f877b14000f92180990. FAO 1991 tabela 7 reconsultada em 30/11/2026 (https://www.fao.org/4/T0279E/T0279E06.htm); ausência numérica não equivale a zero. FAO 1985 Small-scale sausage production tabelas 3–6 reconsultadas (https://www.fao.org/4/x6556e/X6556E02.htm). 12 novas referências contextuais em audit.json, vinculadas em ingredients.js: alecrim (3), feno-grego (1), mostarda (2), pimenta-branca (2), pimenta-do-reino preta (3), orégano (1). Forma comercial não especificada (null); denominador formulação; agentes de cura desconhecidos; não recomendações ou validação sanitária. Cobertura nominal de especiarias com referência 24/37 → 30/37; registros 64 → 76. Testes atualizados, cache R23. Sete lacunas nominais restantes: alho seco, alho fresco, páprica doce, páprica defumada, erva-doce, pimenta-calabresa, casca de laranja. Não transferir doses entre formas; seis ingredientes complementares ainda necessitam auditoria contextual. Valores iniciais legados não alterados. A integração segue a base documental auditada já consumida pelo adaptador; o gate genérico de seleção de data/research ainda não foi adaptado a data/references. Pendente confirmar CI e prosseguir na revisão por forma e denominador.

### 12A.02A.2 — incremento atômico de dosagens
Workflow 407 (46435918873) aprovado, logs static e browser conferidos, 22 testes. Falhas 371–374, 386–389 e 399–401 investigadas: estados intermediários incoerentes por commits separados. Adotar árvore Git única e avanço fast-forward com HEAD esperado por incremento; nunca desativar testes. FAO 1985 capítulo Fresh sausages (https://www.fao.org/4/x6556e/X6556E04.htm), alho fresco em duas formulações; Rodríguez-González et al. 2025 DOI 10.31083/JFSFQ44461 seções 2.1/2.3, alho fresco e páprica doce. Quatro vínculos novos, 80 total, 32/37 especiarias com referência nominal. Denominador experimental não explicitado além de g/kg na formulação; não comparar automaticamente. Sem recomendação ou validação sanitária. Fonte Foods 2026 DOI 10.3390/foods15183301 localizada, pendente auditoria de mistura e nitrato natural. Cinco lacunas restantes, complementares pendentes. Cache R24. Nenhuma mudança de defaults.

### 12A.02A.2 — dosagens remanescentes
AFDO 2023, pp. 77–78 (PDF índices 83–84), conferência visual: alho granulado 0,1%, fennel seeds 0,2%, páprica doce espanhola defumada 0,3%, red pepper flakes 0,1%, sobre massa crua; nitrito presente. Eric 2023, Mexican Carnitas Sausage, alho em pó 1,25 g e raspas frescas de laranja 10,5 g por 1000 g de carne. Cinco referências incorporadas ao cadastro documental, 85 total, 36/37 especiarias. Unidade original preservada e normalização explícita. Flocos mantidos como pesquisa relacionada, não dosagem de calabresa. Identidade normativa da calabresa atualizada segundo IN 419/2025 retificada em 10/11/2026; identificação do lote pendente. Cache R25, commit atômico. Não alterar defaults, não validar conservação. Complementares e auditoria geral de denominadores pendentes. Gate genérico para referências ainda pendente.

### 12A.02A.2 — complementares e calabresa
Workflow 411 aprovado, logs conferidos, 24 testes. Sete referências documentais incorporadas: calabresa por prática culinária explícita (sal de cura presente), açúcar mascavo/brown sugar, mel, sal alimentar, água, vinho jerez, vinagre de malte. 92 vínculos, 37/37 especiarias e 6/6 complementares com alguma referência nominal; não são recomendações. mL/kg preservado, sem normalização mássica; novas referências display_only. Estudo Silva e Possamai UNIVAR tabela 1 p4 (4 g em 2 kg carne e gordura) mantido research_only por falha HTTP 502 na conferência visual; ano não confirmado. Fonte Patarata recuperada historicamente, nova consulta parcial; não promover nesta rodada. Não inferir segurança, pH, aw ou composição por doses. Cache R26. Gate histórico e auditoria de denominadores ainda pendentes. 

### 12A.02A.2 — auditoria estrutural de dosagens
Workflow 413 aprovado; logs conferidos, 25 browser. Todos os 92 registros recebem política explícita, unidade normalizada, forma nula quando ausente e classe de evidência. 48 FAO 1991: comparação exclusivamente por contexto de embutido selecionado e massa real da mistura; 1 zimbro UE: exibição aritmética da dose atual por massa de carne, sem classificação de concordância; 43: exibição documental sem comparação automática. Volume sem conversão de densidade. Script audit-catalog-doses.cjs valida estrutura, fonte, faixa, conversão e política; não reaudita fonte primária nem substitui gate científico por campo. Cache R27. Gate genérico de pesquisa permanece separado; validação estrutural histórica agora explícita. Sem novas dosagens ou alteração de defaults.

### 12A.02A.2 — encerramento estrutural das dosagens
Workflow 415 (46439715809) aprovado, logs conferidos, 26 browser; auditoria de 92 registros aprovada. Gate selectHistoricalDoses integrado ao script de seleção, exigindo hash, decisão explícita, correspondência de valor, unidade, forma (null quando ausente), fonte, denominador, classe e política; rejeita registros não verificados, disputados ou duplicados. Testes exercitam os 92 registros existentes exclusivamente para exibição documental; não constituem nova auditoria primária ou aprovação científica. Classes: 82 práticas documentadas, 2 observações experimentais, 8 práticas culinárias publicadas. Nenhuma alteração de dosagem. Após aprovação CI, encerrar frente estrutural e iniciar descritores. Diagnóstico: 28/37 perfis culinários preliminares, 20/37 perfis químicos preliminares, 17/37 com registros fitoquímicos na base de referência. Sem descrição culinária: Pimenta-do-reino preta ou branca; Semente de aipo; Mostarda em semente; Páprica não especificada; Pimenta não especificada; Páprica doce; Mostarda; Feno-grego; Pimenta-calabresa. Revisar todas as entradas, não apenas lacunas; separar olfação, gosto e quimioestesia; não inferir intensidade de composição.

### 12A.02A.3 — primeira seleção sensorial documental
FDA CPG 525.750 (1980), Definitions itens 2–36 selecionados por ingrediente: 21 fichas com descrição institucional, forma, aroma/gosto/quimioestesia separados e campos ausentes null. Não constitui legislação brasileira nem ensaio sensorial; não adotar atribuição histórica de pungência do gengibre ao zingibereno. Molecules 2021 26 666 tabela 4 (ODOR-2021 existente): α-pineno, miristicina, carvona revisados, total 12/16 descritores com fonte; carvona sem enantiômero especificado não permite transferência à alcaravia. Interface científica mostra descrições documentais para perfis existentes; nove entradas sem perfil preliminar ainda não aparecem no explorador, inclusive quatro com descrição documental nova. Sem modificação da roda preliminar, doses ou segurança. Cache R28, testes novos. Restam 16 condimentos sem descrição documental nesta seleção e quatro compostos sem fonte. Artigo brasileiro de 2026 não integrado nesta rodada (redirecionamento da editora); acervo anterior preservado.

### 12A.02A.3 — glossário e acesso integral ao explorador
Workflow 419 aprovado. Quatro descritores remanescentes vinculados: estragol, timol e carvacrol (GC-O, DOI 10.1021/jf050340+, resumo); 1,8-cineol (DOI 10.1002/cbdv.201300097, resumo; eucalipto, sem atribuição de refrescância). 16/16 descritores com fonte; não equivale a validação integral do glossário. Alho seco em pó (DOI 10.3746/pnf.2022.27.4.464, tabela 2 e conclusão) e erva-doce (extratos GC-O) incorporados com ressalvas, 23/37 descrições documentais. Explorador lista os 37 condimentos sem inventar famílias para as nove entradas sem perfil preliminar; roda permanece com 28 perfis legados. Cache R29. Restam 14 descrições documentais, incluindo identidade indeterminada; nenhuma nova dose. 

### 12A.02A.3 — consolidação das identidades e formas
Workflow 421 aprovado. Nove fichas documentais adicionais a partir de FDA CPG 525.750 itens 6,17,21,22,25,27,29; Abe et al. 2020 PMC6966211; Embrapa Hortaliças dedo-de-moça. 32/37 possuem registro documental, dos quais quatro novos são somente identidade/processamento e não descrição sensorial. Pimenta não especificada: identity_required, sem descritores. Restam cebola, páprica defumada, zimbro e casca de laranja para revisão documental; não inventar atributos. Sem alterar famílias preliminares ou doses. Cache R30. Testes de não transferência. 

### 12A.02A.3 — revisão documental das últimas entradas
Workflow 423 aprovado. Quatro fichas adicionais: Choi et al. 2017 DOI 10.1016/j.foodchem.2017.03.129 (resumo; cebola); Comissão Europeia C/2025/3697 (descrição DOP, páprica); Falasca et al. 2016 (introdução, descrição bibliográfica do zimbro); PMC6977496 (flavedo e secagem, somente contexto de composição). 36/37 fichas com fonte, 31/37 com atributo sensorial não nulo, 5/37 apenas contexto, 1/37 identidade exigida; todos 37 possuem sensoryReview. Pimenta indeterminada: mensagem explícita na interface. Não se atribui aroma novo à casca a partir de composição; perfil culinário legado continua preliminar. Revisão de famílias, taxonomia global e fonte primária individual ainda pendentes. Cache R31, sem alterações de doses.

### 12A.02A.4 — vocabulário aromático e integração
14 famílias controladas, 37 perfis revisados, 27 classificados com pelo menos uma família não condicional, 14 com mapeamento documental. Mapeamento editorial a partir de descritores já cadastrados, não nova auditoria de fonte primária. Perfis legados preservados como histórico; novo aromaProfile é única fonte consumida pelo explorador e roda. Cebola fresca/seca, coentro fruto e erva-doce extrato têm associações condicionais fora da contagem; formas não selecionáveis. Corrigida divergência cardamomo/cítrico, alcaravia/herbal e ambiguidade quente. Famílias preliminares explicitadas; nenhum índice de intensidade, nova dose ou validação sanitária. Cache R32. Testes de cobertura e filtros.

### 12A.02A.5 — correspondência taxonômica e normativa
Workflow 427 aprovado. Revisão estrutural e correspondência documental dos 43 ingredientes, IN 159/2022 consolidada consultada em 30/11/2026, Anexos I e II; Kew POWO para Anis, Funcho e Alecrim. Nome visual Funcho (erva-doce), chave histórica Erva-doce preservada, sem transferência de dados. Funcho fruto: Anexo I chás, Anexo II folhas/talos; ressalva explícita. Correspondências candidatas não equivalem a autorização comercial ou sanitária. Demais nomes aceitos não auditados individualmente no Kew permanecem null. Identidade de lote e processamento não presumidos; complementares fora do escopo da lista de especiarias. Casca de laranja não localizada no Anexo II; não inferir proibição geral. Cache R33. Pendências: auditoria de fontes sensoriais e dosagens históricas, nomes botânicos aceitos restantes conforme relevância e testes CI.

### Correção do workflow 429
Job static aprovado; browser 31/32. Falha única na linha 100 de browser.spec.cjs: seletor getByText para Funcho (erva-doce) encontrou simultaneamente parágrafo do explorador e linha da tabela. Corrigido por seletores específicos e verificações independentes das duas superfícies; preservadas as asserções de identidade, chave histórica e ressalva normativa. Nenhuma mudança nos dados, aplicação, cache ou configuração de CI. Aviso Node 20 das actions v4 não é causa da falha. Nova execução CI necessária.

### 12A.02A.6 — auditoria dirigida de fontes
Workflow 431 aprovado. FDA CPG 525.750 definições reabertas integralmente: localizadores conferidos; sálvia relativamente livre de notas canforadas (item 32), retirada associação documental Canforado; manjerona e noz-moscada com aroma característico, famílias correspondentes mantidas apenas preliminares. Díaz-Maroto et al. 2005 DOI 10.1021/jf050340+ PMID 15969523 e Choi et al. 2017 PMID 28450021 conferidos no resumo. CINEOLE-2013 DOI e PMID compatíveis por metadados indexados, acesso direto bloqueado. Falasca e documento EUR-Lex com acesso direto bloqueado, não validados novamente. Cache R34. Revisão parcial, demais referências e doses ainda pendentes. 

### 12A.02A.6 — recuperação das últimas fontes
Workflow 433 aprovado. Reabertura por texto indexado e cópias originais: Hwang e Kim 2022 DOI 10.3746/pnf.2022.27.4.464 tabelas 1 e 2, 6/8 produtos 100% alho, GP6 70% e GP7 33,4%, painel ortonasal de 6 avaliadores; métodos de secagem desconhecidos. Falasca et al. 2016 DOI 10.1016/j.bse.2016.07.026, introdução, descrição bibliográfica confirmada. Capturas visuais dos PDFs falharam; texto extraído disponível. Abe et al. 2020 e Farahmandfar et al. 2020: excertos indexados e resumo; acesso direto PMC bloqueado. EUR-Lex C/2025/3697 e Embrapa: excertos institucionais indexados. Sete fichas com escopo de revisão registrado, 36/36 com status documental (não auditoria integral de todas as afirmações). Sem mudança de dose ou família. Cache R35. Auditoria das doses pendente.

## P33 — GitHub primeiro
Antes de cada incremento, consultar GitHub; se falhar, tentar reconexão novamente antes de interromper. Confirmar HEAD, branch e CI, recuperar arquivos, executar objetivo, atualizar por commit atômico com expected_sha, verificar CI e corrigir falhas. Não afirmar conexão ou alterações sem confirmação. Se persistir bloqueio, executar trabalho documental possível e informar limitações.

### 12A.02A.7 — auditoria das três fontes FAO
Workflow 435 aprovado. Conferência de 78 registros: 48 FAO 1991 tabela 7 HTML; 16 FAO 1985 tabelas 3–6 e capítulo fresh sausages HTML; 14 Heinz e Hautzinger 2007 tabela 3 p. 85 (PDF, página indexada 98, conferência visual). Todos os valores e unidades correspondem. Contextos específicos HH2007 refinados; formas botânicas de coentro/aipo, bulbo alho/cebola e erro histórico macis/flor registrados. Alho fresco formulação 2: base carne/gordura; merguez: base inclui gelo. Três registros de pimenta genérica passam a display_only, sem comparação automática por identidade indeterminada. 14 registros de outras fontes pendentes. Sem nova dose, sem validação de segurança. Cache R36.

### Correção workflow 437
Browser aprovado, static falhou na linha 222: expectativa de contagem 48 mixture_context_only e 43 display_only desatualizada após restrição de três registros de pimenta genérica. Corrigida para 45 e 46, preservando as restrições, os 92 registros e a asserção individual. Sem mudança de cache ou dados. CI pendente.

### 12A.02A.7 — conclusão da reconferência das dosagens
Workflow 439 aprovado. Restantes 14 registros conferidos nas sete fontes originais: EUR-Lex seção 3.6 por URL alternativa; RGM2025 métodos HTML; AFDO p. 77–78 visual (índices PDF 83–84); Carnitas, Butifarra, Biltong e Clube da Charcutaria listas originais de ingredientes HTML. Valores correspondentes. Zimbro forma triturada e base inclui gordura; AFDO massa crua; Carnitas pernil 70/30 e alho em duas formas; Biltong ano 2026, acidez desconhecida; RGM denominador não determinado adicionalmente; sal de cura na Calabresa. 92/92 com escopo registrado; não validação sanitária ou recomendação. Cache R37. Pendências: CI, revisão taxonômica residual e aceite final do módulo.

### 12A.02A.8 — eliminação de redundância operacional
Workflow 441 aprovado, P33 aplicado. Inventário recursivo dos 19 arquivos JS/CJS/HTML e busca de ocorrências de ranges: somente declaração em src/catalog.js, mutação residual em src/app.js e três ocorrências no arquivo histórico archive/v1.0/index.html. Removidas as duas linhas ativas, preservada a versão histórica. Fonte de comparação permanece audit.json por meio do adaptador e da política mixture_context_only. Teste estático de não reintrodução. Cache R38. Sem alteração de registros, doses ou classificação sensorial. CI e revisão taxonômica residual pendentes.

### 12A.02A.8 — revisão taxonômica dirigida
Workflow 443 aprovado. POWO consultado em 30/11/2026: Anis 846658-1, Funcho 842680-1, Alecrim 457138-1, Cardamomo 796556-1, Cravo 601421-1 (sinônimos Caryophyllus aromaticus L. e Eugenia caryophyllata Thunb.), Cominho 840882-1, Macis/Noz-moscada 586076-1, Pimenta-da-jamaica 196799-2. Nove fichas, oito espécies, sem confirmar identidade do lote. Nomes normativos históricos preservados. Cardamomo cápsula versus sementes permanece condicionado; Macis arilo distinto da semente. Não realizada nova verificação integral da vigência normativa; demais táxons e formas ambíguas não presumidos. Cache R39, CI pendente.

### 12A.02A.8 — cinco espécies adicionais
P33 aplicado; workflow 445 aprovado. Registros POWO indexados de nome aceito conferidos: Piper nigrum L. 682369-1, Allium sativum L. 528796-1, Allium cepa L. 527795-1, Apium graveolens L. 838067-1, Carum carvi L. 839677-1. Nove fichas adicionais, total 18 com referência taxonômica registrada. Sem confirmação de lote, transferência de doses, revisão normativa ou equivalência de processamento. Cache R40; CI pendente.

### 12A.02A.8 — identificação específica e candidatos comerciais
P33 aplicado, workflow 447 aprovado. Nove nomes aceitos verificados nos registros indexados POWO (URLs individuais no cadastro), total 27 fichas com referência taxonômica. Dez fichas ambíguas recebem identityResolution supplier_confirmation_required e listas não exaustivas de candidatos; pimenta genérica sem candidatos. POWO trata Brassica nigra como Mutarda nigra, Brassica × juncea como × Brassarda juncea, Lippia graveolens como Lippia origanoides, Cinnamomum cassia Nees ex Blume como C. burmanni; preservar nomenclatura documental e reconhecer alternativas. Não inferir espécie do lote nem equivalência. Não revalidada legislação nem reabertos links das 18 fichas anteriores nesta rodada. Cache R41, CI pendente. Interface de candidatos ainda não integrada; pendente antes do aceite final.

### 12A.02A.8 — integração final de identidades
P33 aplicado; workflow 449 aprovado. Explorador apresenta nome científico de referência, link taxonômico e não confirmação de lote; dez fichas ambíguas exibem ressalva de fornecedor e candidatos vinculados, sem seleção automática. Pimenta genérica sem candidato. Inventário pesquisável por nome visual, nome aceito e candidatos. Teste funcional específico e guardas estáticas. Dados anteriores preservados; nesta rodada não houve nova verificação externa dos links ou da legislação. Cache R42, aceite final condicionado ao CI.

### 12A.02A.9 — aceite funcional
Workflow 451 aprovado: static e 34/34 Playwright. Aceitação funcional com ressalvas registrada em docs/ACEITE-12A-02A.md. Transição para docs/MARCO-12A-02B.md, inventário inicial de 29 associações legadas. Sem alterações de código, cache R42 preservado. Sem merge ou publicação.


## ADITIVO DE ESCOPO 01/12/2026 — ALTERAÇÃO APROVADA
**Precedência prospectiva:** o mandato histórico de usar NaCl como único sal de conservação deixa de ser restrição absoluta a partir desta decisão. NaCl permanece preferencial se comprovadamente seguro e legal; nitrito, nitrato, sais de cura e cura vegetal indireta são admitidos para pesquisa e, eventualmente, variantes específicas **após validação e conformidade**. Preservar registros históricos sem reescrever etapas concluídas. Leia **[MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md)** antes de interpretar antigas exclusões de nitrito. Novas premissas **P34–P50** e cronograma revisado constam desse aditivo. P33, restrições de `main`, merge/publicação, separação ciência/operação e aceites permanecem em vigor.


## ADITIVO DE CRONOGRAMA 01/12/2026 — CONSERVAÇÃO ANTES DE FORMULAÇÃO
A ordem das tarefas do 12A foi reorganizada por deliberação do responsável pelo projeto. P51–P60 e sequência atualizada: **[MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md](MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md)**. A nota antiga de próximas frentes é histórica, não o cronograma ativo. Preservar P33, controles de segurança e rastreabilidade.

## Transição documental 12A.07 → 12A.03
Consultar [marco atualizado](MARCO-TRANSICAO-12A-07-12A-03-2026-12-01.md) e [prompt de retomada](PROMPT-RETOMADA-12A-03-2026-12-01.md). CI #596/#597 aprovada; nenhuma autorização operacional.

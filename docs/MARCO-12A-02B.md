# Marco 12A.02B — carnes, cortes e produtos cárneos

## Objetivo
Consolidar o cadastro de espécies/grupos de carne, cortes anatômicos e produtos cárneos, separando identificação, composição, processo e segurança. Manter as duas bases lógicas de pesquisa e cadastro operacional. P33: consultar GitHub primeiro e tentar reconectar em caso de falha. Branch research/base-cientifica-v1.1, PR #2 draft; não alterar main.

## Inventário inicial
Extraído da constante R de src/catalog.js no baseline cd801ba95c3bfa41f8f79e325cbf1549f1d5de2a. 29 associações produto/grupo, não 29 produtos validados.
| Grupo legado | Entradas |
|---|---:|
| Suína | 10 |
| Bovina | 9 |
| Ovina | 5 |
| Aves | 5 |
| Total | 29 |

- Suína: Bacon, Prosciutto di Parma, Pancetta, Guanciale, Coppa, Lonza, Lardo, Chouriço, Salame, Speck.
- Bovina: Pastrami, Bresaola, Biltong, Jerky, Charque, Carne-de-sol, Basturma, Cecina, Corned beef.
- Ovina: Fenalår, Presunto ovino, Paleta defumada, Charque ovino, Biltong ovino.
- Aves: Magret de pato, Peru defumado, Pastrami de peru, Frango defumado, Jerky de aves.

## Critérios de execução e aceite
1. Inventariar dependências de R, espécies, cortes, produtos e referências já existentes; recuperar pesquisas antes de buscar novas.
2. Separar grupos comerciais de espécies biológicas; cortes, matéria-prima e produtos acabados com IDs estáveis, aliases e contexto geográfico. Não inferir identidade anatômica por tradução.
3. Conferir denominações e cortes em documentos primários e normas relevantes; identificar produtos protegidos, definições genéricas e perfis apenas propostos. Não presumir uso exclusivo de NaCl ou segurança.
4. Consolidar em cadastro único consumido pelo código; manter chaves e compatibilidade de receitas/lotes. Preservar sugestões de ingredientes e técnicas como legadas até revisão dos módulos correspondentes.
5. Integrar UI, testes de integridade, cálculo, persistência, exportação/importação e cache. Testar antes do aceite.
6. Documentar restrições e lacunas; não converter composição, perda de massa ou Aw presumida em liberação sanitária. Legislação e segurança são transversais.
7. Aceite somente após evidência selecionada, código integrado, testes confirmados e limitações registradas. Evitar expansão para harmonização ou receitas antes da consolidação.

Status: aberto para inventário; nenhuma associação anatômica ou tecnológica nova aprovada neste marco.

### 12A.02B.01 — inventário recuperado
P33 aplicado; workflow 453 aprovado. Inventário versionado em data/inventory/meat-legacy-12b.json, extraído da constante R do commit fc8457c74f32a4cbe5dbb2cfb61ec6fa0fd23197 (blob f1e8e53d5196afe96e27f08f54d3e2522b52678c): 4 grupos comerciais, 16 rótulos de matéria-prima qualificados por grupo, 29 associações produto/grupo. Espécies biológicas e identidades anatômicas ainda null. Vínculos documentais contextuais recuperados de Merlo, Patarata, estudo de lombo, AFDO, RGM e Biltong; Botillo registrado como matriz adicional fora do cadastro. Não é revisão exaustiva dos 68 arquivos. Preservadas chaves legadas, ingredientes e índices de técnicas para futura migração. Sem alteração operacional, sem cache novo. Próximo: aprofundar acervo e verificar definições/cortes em fontes primárias antes de promover campos.

### 12A.02B.02 — correspondência nominal de matérias-primas
P33 aplicado; workflow 455 aprovado. Consulta efetiva ao portal MAPA, Portaria 744/2023 anexo tabelas 1,3,4,9 e primeira página da alteração 1076/2024. Criado data/inventory/meat-nomenclature-12b.json: 14/16 correspondências nominais, 2 condicionadas (paleta e gordura, manta), quatro referências de grupos, sem identidade anatômica detalhada ou confirmação zoológica de lote. Portaria 1485/2025 identificada para etapa de produtos. Não é auditoria integral da vigência, nem promoção operacional. Cache R42 preservado. Próximo: aprofundar limites anatômicos e espécies específicas, recuperar demais pesquisas, revisar 29 produtos.

### 12A.02B.03 — regiões anatômicas e correspondências condicionadas
Workflow 457 aprovado. Consulta nesta rodada: CFIA pork itens 5–8, poultry 2.4–2.4.4; FAO capítulos de desossa; UFPR pp. 1–2 visualmente inspecionadas. Criado data/inventory/meat-anatomy-12b.json com 16 fichas, distribuição {"regional_correspondence":8,"candidate_only":3,"material_combination":1,"muscles_documented":3,"identity_pending":1}. Não equiparar traduções, não atribuir composição percentual, não validar segurança. Sobrepaleta, toucinho e peito bovino candidatos; manta e combinação de matérias-primas sem identidade única. Fontes MAPA anteriores não reabertas. Cache R42 preservado; sem alteração operacional.

### 12A.02B.04 — triagem de identidade dos 29 produtos
P33 aplicado; workflow 459 aprovado. Criado data/inventory/meat-product-identity-12b.json cobrindo os 29 IDs, distribuição {"full_reproduction_reviewed":1,"indexed_partial":12,"pending_source_review":16}. Portaria 748/2023 art. 5 e alteração 1492/2025 consultadas em reproduções integrais HTML: agentes de cura obrigatórios para identidade bacon; NaCl isolado incompatível com RTIQ. IN22, IN92, RIISPOA, FSIS e variantes geográficas europeias somente excertos indexados; PDF não inspecionado, páginas EUR-Lex Parma/Coppa/Fenalår bloqueadas. Não promover campos por excerto. Charque bovino compatível quanto aos ingredientes obrigatórios apenas; charque ovino conflito de denominação. Sem alteração operacional ou cache. Pendentes revisão integral das fontes e demais produtos.

### 12A.02B.05 — sete PDFs recebidos
P33, workflow 461 aprovado. Recebidos sete documentos (242 páginas); leitura dirigida dos trechos indicados no inventário, não leitura integral de todos os PDFs. Atualizadas 11 fichas, distribuição {"full_reproduction_reviewed":1,"pdf_relevant_passages_reviewed":11,"pending_source_review":12,"indexed_partial":5}. Copa e salame: agentes de cura obrigatórios no texto BR22 recebido; presunto tipo Parma: opcionais; DOP Parma: carne e sal marinho. Bresaola cinco massas musculares documentadas, equivalências brasileiras condicionadas. FSIS 2023 T8 distingue rounds de Ingham 2006 (nitrito, formulação proprietária, sem repetição) de eye round em Genigeorgis e Lindroth 1984. Artigo pago não recebido, não necessário comprar. Jerky 2014 não confundir com Jerked Beef. Sem promoção operacional, sem alteração cache, vigência normativa pendente. Preservada triagem anterior nos registros alterados.

### 12A.02B.06 — triagem dos 12 restantes
P33: workflow 463 aprovado. Atualizadas 12 fichas e nota complementar de charque. 16 novas referências, escopos explícitos. FVG Lonza p.1 visualmente conferida; Marche art.3 texto, screenshot timeout, registro DOP não verificado. FAO 1985 §§2.1,2.2,4.1 HTML consultado. Demais fontes indexadas; três fichas apenas referências relacionadas, sem confirmação específica. Distribuição {"full_reproduction_reviewed":1,"pdf_relevant_passages_reviewed":12,"indexed_partial":12,"html_relevant_passages_reviewed":1,"related_source_only":3}. Nenhuma promoção operacional, nenhuma validação sanitária. Cache R42 preservado. Próximo: fechar lacunas relevantes e revisão dirigida de fontes, sem repetir downloads.

### 12A.02B.07 — seleção preliminar de campos
Workflow 465 aprovado. Conferência direta nesta rodada: MAPA Portaria 5/1988 PDF p.25 (texto e imagem, sem afirmar vigência), CFIA beef 4.3–4.5, artigo manta ovina de Petrolina introdução e §2; Petit et al. abstract indexado. Criado data/inventory/meat-field-selection-12b.json com 29 decisões preliminares de exibição, dois candidatos a matéria-prima (lagarto, plate sem equivalência BR) e manta ovina como candidata de escopo. Nenhuma equivalência tecnológica inferida; Biltong ovino sem fonte específica recuperada, manter lacuna. Status anteriores preservados sem reconferência integral nesta rodada. Sem promoção operacional, cache R42. Próximo: verificar fontes prioritárias e integrar cadastro com ressalvas explícitas e testes.

### 12A.02B.08 — migração cadastral
Workflow 467 aprovado. Cadastro data/catalog/meats.js: 4 grupos, 16 matérias-primas, 29 produtos, 2 candidatos a cortes e 1 candidato a produto. R derivada do cadastro, igualdade literal com a estrutura anterior conferida antes do commit. Nomes, ordem, cortes, ingredientes, técnicas e referências preservados. Notas documentais herdadas com escopo e flags negativas; não houve reconferência externa. Candidatos não entram na seleção automática. Carregamento e cache R43, testes estático e navegador adicionados. Exibição de notas na interface ainda pendente; CI pendente. Sem alteração de main.

### 12A.02B.09 — integração documental na interface
P33 aplicado; workflow 469 aprovado. Painel expansível da seleção de produto mostra nota, escopo, fontes, região anatômica e limitações, candidatos não automáticos e compatibilidade documental com NaCl. Relatório recebe as mesmas ressalvas; formulação livre não herda identidade. Não há nova auditoria externa nesta rodada: notas selecionadas anteriormente mantidas, inclusive lacunas e escopos parciais. Sem alteração de receitas ou dados, cache R44; CI pendente.

### 12A.02B.10 — consistência funcional
P33 aplicado; workflow 471 aprovado, logs confirmam 36/36 browser e static. Corrigidos três pontos identificados por inspeção do código: corte manual não disparava atualização imediata da nota; classificação não considerava corte alterado ou modo livre; referência complementar herdava produto oculto no modo livre. Rótulo Espécie substituído por Grupo de carne, chave species preservada para compatibilidade. Teste adicional cobre edição e recuperação de snapshot, retorno ao corte legado e modo livre. Cache R45, CI pendente. Nenhuma nova auditoria de fontes externas ou alteração cadastral.


## Aditivo de escopo 01/12/2026 — prioridade NaCl condicionada
O filtro `ingredientCompatibility` antigo continua como **descrição histórica de compatibilidade com NaCl**, e **não** como elegibilidade da identidade no catálogo ou segurança. Produtos com aditivos de cura convencionais documentados **permanecem candidatos**, sujeitos a priorização por relevância cultural, consumo demonstrado, documentação, diversidade e disponibilidade. Estratégias C0–C4 estão definidas em **[MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md)**; nenhum registro histórico muda automaticamente de classe. Encerrar 12A.02B.11-E e obter aceite funcional 12A.02B.12 antes de harmonizações; estudar sais de cura em 12A.02C e fontes vegetais em 12A.02D. Sem promoção operacional, mudança de corte ou dose.


### 12A.02B.11-E/4 — documentos de quatro candidatos prioritários (01/12/2026)
Após CI 506 e 507 aprovado no commit `db083bb891427294aee1a42d62e892cc0af9e9a7`, reabertas fontes para Jamón Serrano (BOE resolução 10/07/2026; expediente ETG/IGP com atos de 2021 anulados e retroação), Bündnerfleisch (BLW 2017 art. 8), Pinnekjøtt (MatPrat matérias-primas e preparo) e Magret séché (Label Rouge LA19/02 **edição 2023**, substitui 2019 como referência revista). Registros estruturados `primaryIdentityReview` para quatro candidatos em `data/inventory/meat-candidate-priority-12b.json`; todos C0 quanto à estratégia validada de produção, sem evidência de autorização brasileira, sem promover registros. Detalhes, URLs e ressalvas no `docs/AUDITORIA-12A-02B-11-E.md`. Aceite de carnes permanece condicionado a documentação/cobertura e testes; nenhuma alteração de dosagem, SSOT, cache ou códigos de UI.


### 12A.02B.11-E/5 — nove candidatos remanescentes (01/12/2026)
Após workflows 508 e 509 aprovados, revisadas fontes para os nove candidatos fora do foco principal, com dossiês `secondaryIdentityReview` em `data/inventory/meat-candidate-priority-12b.json`. **Alerta de perecibilidade da manta ovina** fundamentado em Pedrosa et al. (SINCORTE 2009, PDF p.1 inspecionada, e artigo SciELO), sem transformar aw/pH em limites de processo. **Drniški pršut** confirmado IGP pela UE 2015/2268 (corrigido status documental anterior); outros sete candidatos preservam distinções, fontes e lacunas. A classificação C0 se refere à ausência de validação de um processo próprio para esta aplicação, não a reprovação dos produtos tradicionais. 13/13 candidatos agora têm dossiê de fonte categorizado, 4 prioritários e 9 secundários; matrizes quantitativas de demanda continuam incompletas e `operationalUse=false`. Próximo gate: aceite funcional restrito em 12A.02B.12, sem aceitar receitas ou novos candidatos automaticamente.


### Deliberação transversal de conservação (01/12/2026)
O usuário aprovou antecipar ciência da conservação e processos **antes de formulações**. A etapa 12A.02B.12 permanece o próximo gate de **aceite funcional**, sem liberação microbiológica. Após esse gate, iniciar 12A.02E e seguir a ordem definida em **[MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md](MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md)**. Não reinterpretar dados documentais de aw/pH de produtos acabados nem perda de massa como receita segura; nenhum candidato novo é selecionado operacionalmente. CI anterior 510/511 aprovado no HEAD `6780cd56618aa9dca2a99b78b2d0761fdb3c8d16`.

### 12A.02B.12 — aceite funcional com ressalvas (01/12/2026)
Baseline `19f856dee5bb7aa735b7660444bf8f7f78ff94f2`: workflows 514 e 515 aprovados, com static success e 37/37 testes de navegador em cada execução. Confirmada integridade de 4 grupos, 16 matérias-primas, 29 associações históricas e 13 candidatos documentais. Aprovada **somente** a implantação cadastral funcional na branch de pesquisa; sem liberação científica, sanitária, jurídica ou operacional. [Aceite detalhado](ACEITE-12A-02B-12.md). Abertura da [etapa 12A.02E](MARCO-12A-02E.md) para ciência da conservação, com P51–P60 e sequência aprovada. Sem alteração de código, receitas, cache ou main.

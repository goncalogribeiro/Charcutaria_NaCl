# 12A.02B.11-E — Auditoria de abrangência dos quatro grupos (incremento preliminar)
Data: 2026-12-01. Branch: `research/base-cientifica-v1.1`. Baseline antes deste incremento: `a382fefa27312afe988735d4147260f6707b2b40`.

## Premissas
- Levantamento de **candidatos documentais**, não expansão de receitas, aprovação legal ou validação de segurança.
- 29 produtos históricos e 16 matérias-primas seguem selecionáveis conforme a projeção legada, sem nova dosagem e sem automatizar candidatos.
- Comparar identidade anatômica, espécie, processo, região protegida, agentes de cura e limitações antes de qualquer promoção.
- Sem inferir estabilidade, letalidade, ausência de nitritos/nitratos ou prazos seguros a partir de dados do produto acabado.

## Rastreamento dos quatro grupos
| Grupo | Lacuna identificada | Fonte primária/comercial e escopo | Resultado |
|---|---|---|---|
| Suínos | Jamón Serrano ETG ainda não relacionado como candidato | Ministério de Agricultura de Espanha, ETG Jamón Serrano, seção «Método de elaboración»: especificação descreve sais nitrificantes durante a salga. https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/etg/jamonserrano | Candidato documental, variante não compatível com NaCl como único agente de cura conforme fonte; sem universalização para todo presunto |
| Bovinos | Bündnerfleisch IGP não relacionado como candidato | BLW Suíça, especificação GGA revisada em 2017, PDF pp. 1–2 arts. 1, 3, 7–8: traseiro bovino e mistura de salga/agentes de cura; composição exata não inferida. https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf | Candidato documental; ver retificação do art. 8 abaixo: sal apenas é PERMITIDO condicionalmente, sem presunção de segurança; não traduzir cortes automaticamente |
| Ovinos | Pinnekjøtt, Kaddid/Gueddid ovino, Skerpikjøt, Ræstkjøt, Pastırma ovina e Sucuk ovino já registrados em quarentena no lote anterior; Manta ovina salgada preexistente | Teixeira et al. (2020), Foods 9:960, pp. 2–4 §2.1–2.2, PDF fornecido `foods-09-00960.pdf`. https://doi.org/10.3390/foods9070960 | **Não duplicar** registros. Alguns produtos podem conter agentes de cura adicionais; outras variantes não têm método NaCl específico conferido |
| Aves | Magret de canard séché é **produto processado**, diferente da definição europeia de matéria-prima magret | Le Gaulois, ficha de produto «Magret de Canard Séché»: formulação comercial declara nitrito de sódio e eritorbato de sódio. https://www.legaulois.fr/produits/magret-de-canard-seche | Candidato documental, variante comercial fora do escopo NaCl exclusivo; não alterar `aves-magret-de-pato` automaticamente |

## Critérios remanescentes de aceite
1. Investigar candidatos relevantes **em todos os quatro grupos** antes da expansão selecionável, incluindo duplicidades e nomes protegidos.
2. Quantificar cobertura de fontes por candidato, distinguindo fonte normativa, científica, comercial e mero resumo.
3. Conferir riscos e aditivos sem extrapolar entre espécies, cortes ou processos; registrar ausência de fonte explicitamente.
4. Reconciliar inventários, testes estáticos/browser e registrar aceite funcional explícito com ressalvas antes de harmonizações.

Status: **levantamento preliminar em andamento**, sem aceite funcional nem formulação aprovada.

## Incremento 2 — reconciliação de fontes e alternativas (2026-12-01)

### Retificação crítica da especificação suíça (BLW, 2017)
A leitura **integral da página 2** da especificação de **Bündnerfleisch GGA/IGP**, art. 8, corrigiu uma interpretação incompleta do primeiro incremento. O método usual faz referência a `Salz-Pökelstoff-Mischung`, **MAS** o artigo autoriza explicitamente usar *somente sal e especiarias* (`bloss Salz und Gewürze`), **desde que sejam garantidas a segurança do produto e as características químicas e organolépticas exigidas**. Logo, não é correto classificar a identidade inteira como incompatível com NaCl. Trata-se de compatibilidade de ingredientes **condicionada**, sem protocolo de segurança validado pelo projeto. Fonte oficial, inspeção visual PDF p. 2: https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf

### Retificação de escopo da formulação francesa de Magret séché
A declaração comercial da **Le Gaulois** contém nitrito de sódio e eritorbato, portanto **aquela variante** não cumpre NaCl exclusivo. Mas o *Cahier des charges Label Rouge LA 19/02* (2019), **PM38, PDF p.18**, inclui **sal e sal nitritado na lista de ingredientes permitidos**, sem demonstrar que o nitrito seja universalmente obrigatório. Assim, a identidade do produto não deve ser classificada incompatível apenas com base em uma marca. A especificação documenta também PM41, que é atributo de produto acabado, **não critério suficiente para validação sanitária**. Fonte oficial: https://info.agriculture.gouv.fr/gedei/site/bo-agri/document_administratif-24a8ca6e-d62c-42a2-aa0b-0fea5c51ffc2/telechargement

### Novos candidatos para completar os quatro grupos
| Grupo | Candidato | Fonte e escopo recuperado | Resultado de triagem |
|---|---|---|---|
| Suínos | Istarski pršut/Istrski pršut DOP | Registro definitivo **Regulamento UE 2015/1840**, art. 1; documento único de 2015 em texto indexado: pernil salgado com sal marinho/especiarias, seco sem defumação. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015R1840 | Ingredientes descritos compatíveis em tese; identidade DOP não comprova segurança, formulação ou permissão de uso da denominação no Brasil |
| Suínos | Drniški pršut IGP | Documento único publicado como **pedido**, OJ C 241/2015: pernil suíno salgado com sal marinho, prensado, defumado a frio e seco. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2015_241_R_0005 | Identidade distinta por defumação; confirmação da versão atual e da íntegra da especificação pendente |
| Aves | Presunto histórico de peito de ganso | Ana Gómez-Bravo (2014), Universidade de Washington, *Converso Cookbook*: tradição culinária de peito de ganso/pato curado com sal. https://jewishstudies.washington.edu/converso-cookbook/jewish-ham-cured-duck-goose/ | Evidência cultural de identidade, não experimento ou estudo microbiológico; sem receita selecionável |

**Cobertura parcial nesta etapa:** catálogo legado 29; candidatos documentais 13, distribuídos em 3 suínos, 1 bovino, 7 ovinos e 2 aves. Todos os candidatos agora têm groupId verificado pelo teste estático. O inventário de candidatos de campo permanece espelhado integralmente no SSOT. A auditoria de exaustividade ainda está **aberta**.

**Regra de decisão adicional:** só usar `ingredient_basis_compatible_not_safety` quando o texto primário da *variante identificada* sustentar os ingredientes; não confundir compatibilidade condicional com certificação ou liberação do processo; nunca converter limites descritivos de produtos acabados em orientação sem validação.


## Novo critério de inclusão aprovado em 01/12/2026
A presença de nitrito ou nitrato na variante histórica deixa de ser **motivo suficiente para excluir a identidade de um produto**. Rótulos como “incompatível com NaCl exclusivo” permanecem **apenas descrições daquela formulação**, não veto ao cadastro ou ao estudo de alternativas. O conjunto atual de 13 candidatos é de pesquisa, **não é ranking de popularidade**; avaliações quantitativas precisam de fontes e indicadores de consumo. Nova matriz, premissas P34–P50, classes C0–C4 e gates em **[MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md)**. Nenhum dos 13 foi selecionado operacionalmente; preservar rastros de casos com nitrito/nitrato e variações NaCl, inclusive Bündnerfleisch e Magret séché.


## Incremento 3 — triagem multicritério não arbitrária (01/12/2026)
Critérios da P35 registrados em `data/inventory/meat-candidate-priority-12b.json` com pesos 25/20/20/15/10/10. **Não se atribuiu qualquer nota numérica não sustentada**: notas e pontuações ponderadas continuam nulas para os 13 candidatos. A priorização abaixo é **fila de pesquisa qualitativa** e **não seleção operacional**. Critérios de qualidade de evidência/representatividade exigem fontes e denominadores individuais.

### Dois indicadores efetivos de demanda / circulação
- **Jamón Serrano ETG:** a associação ANICE (2026, citando dados MAPA) informa **22.005.991 peças certificadas produzidas na Espanha em 2024**, NÃO consumo mundial ou demanda brasileira. Fonte: https://www.anice.es/igp-jamon-serrano/noticias-destacadas/el-procedimiento-de-registro-de-la-igp-jamon-serrano-reanuda-su-tramitacion_50291_69_59611_0_1_in.html ; locador: parágrafo «Según los últimos datos...»; confirmar dados originais MAPA numa rodada posterior.
- **Pinnekjøtt:** revista técnica **FJØRFE 7/2025**, p. 34, comunicando sondagem MatPrat: **37%** declararam consumo de Pinnekjøtt na ceia de Natal anterior (2024). Isto é **consumo sazonal declarativo, não volume anual comercializado**. Fonte: https://nfl.no/fagbladet/072558961/34/ ; metodologia/amostra original a recuperar antes de comparações.
- **Não há métricas comparáveis** para os demais onze candidatos nesta rodada; valores preservados como `null`. Não comparar peças com proporção de entrevistados nem extrapolar população.

### Priorização documental por quatro grupos
| Grupo | Identidade | Fila de investigação | Demanda medida | Distinção ou risco de redundância |
|---|---|---|---|---|
| ovina | Manta ovina salgada | focus_secondary | ausente (null) | não equivalente a Biltong; anatomia de manta exige qualificação |
| ovina | Pinnekjøtt | focus_primary | 37 % dos respondentes que relataram consumo na véspera de Natal (Natal de 2024; levantamento citado em publicação de 2025) | não equiparar pernil Fenalår ou presunto ovino |
| ovina | Kaddid ou Gueddid ovino | hold_evidence | ausente (null) | comparar com manta salgada e biltong sem equivalência |
| ovina | Skerpikjøt | hold_evidence | ausente (null) | comparar com Ræstkjøt, sem fundir identidades |
| ovina | Ræstkjøt | hold_evidence | ausente (null) | revisar separação de Skerpikjøt para evitar falsa sinonímia |
| ovina | Pastırma ovina | hold_evidence | ausente (null) | Basturma bovina no catálogo; não equivale mudança de espécie |
| ovina | Sucuk ovino | hold_evidence | ausente (null) | salame/chouriço não comprovam equivalência para ovinos |
| suina | Jamón Serrano ETG | focus_primary | 22005991 peças (2024) | mesma família anatômica geral de presunto suíno, diferenças de especificação/denominação |
| bovina | Bündnerfleisch IGP | focus_primary | ausente (null) | comparar com Bresaola, Cecina e Basturma, sem equivalência automática |
| aves | Magret de canard séché | focus_primary | ausente (null) | matéria-prima Magret de pato já selecionável, mas produto processado distinto |
| suina | Istarski pršut / Istrski pršut DOP | focus_secondary | ausente (null) | família de presuntos suínos já representada, possível redundância de catálogo |
| suina | Drniški pršut IGP | focus_secondary | ausente (null) | família de presuntos suínos, mas defumação distinta |
| aves | Presunto histórico de peito de ganso | hold_evidence | ausente (null) | comparar com peito de pato, espécie distinta |

**Foco inicial (4 identidades, uma por grupo):** Jamón Serrano ETG (suínos), Bündnerfleisch IGP (bovinos), Pinnekjøtt (ovinos), Magret de canard séché (aves). A seleção é para **reabrir fontes e estudar processos**, não para incluir automaticamente como receita ou declarar compatibilidade sanitária. **Istarski pršut, Drniški pršut e Manta ovina salgada** na segunda fila por diversidade tecnológica/regional. As outras seis identidades em espera por lacunas e redundância; nenhum candidato apagado.

### Critérios de transição para 12A.02B.12
- Evidenciar qualidade e escopo de fontes por produto, não transformar `focus_primary` em `operationalUse`.
- Recuperar quando pertinente dados de produção/consumo do mesmo tipo, período e território antes de pontuar popularidade e calcular escore.
- Resolver se a identidade vem de fonte regulatória, artigo científico, fonte de fabricante ou tradição histórica.
- Validar paridade entre o catálogo SSOT e o inventário de candidatos. Manter 29 produtos/16 matérias-primas, testes e histórico.

**Estado:** levantamento 11-E em andamento; revisão qualitativa concluída dos 13 candidatos, mas ranking numérico, evidência uniforme e aceite 12A.02B.12 continuam pendentes.


## Incremento 4 — quatro identidades prioritárias, leitura dirigida de fontes (01/12/2026)
**Alcance:** estudos de identidade, fonte e enquadramento tecnológico C0. Não se incorporam receitas nem doses, e a existência de uma especificação/guia não configura certificação do processo nesta aplicação. Dossiês estruturados em `data/inventory/meat-candidate-priority-12b.json` no campo `primaryIdentityReview` somente para os quatro candidatos primários.

| Grupo | Produto | Fontes primárias/de referência diretamente consultadas | Verificação e decisão |
|---|---|---|---|
| Suínos | Jamón Serrano ETG | BOE Espanha, Resolução de 10/07/2026 publicada em 17/07/2026, https://boe.es/diario_boe/txt.php?id=BOE-A-2026-15653 | **Retificação de vigência:** decisão judicial levou à anulação de resoluções administrativas nacionais de 2021 sobre cancelamento ETG e continuação de registro IGP, com retroação do procedimento; **não tratar IGP como registro concedido**. O BOE não determina a composição, e o inteiro teor da ficha técnica ETG ainda precisa conferência dirigida; sem alterar identidade legada. |
| Bovinos | Bündnerfleisch IGP | BLW, especificação GGA/IGP (2017), https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf, PDF p. 2 arts. 7–8 visualmente conferidos | Cortes bovinos do traseiro e preparação salgada/seca; mistura habitual com agentes de cura, **mas sal e especiarias exclusivamente permitidos se segurança e conformidade asseguradas**. A especificação também apresenta atributos físico-químicos acabados; não constituem substituto de validação de segurança. |
| Ovinos | Pinnekjøtt | MatPrat, material de identificação anatômica e preparo culinário, https://www.matprat.no/oppdelingsguiden/lam/lammeside/pinnekjottrastoff/ e https://www.matprat.no/artikler/tilberedning/utvanning-og-damping-av-pinnekjott/ | Costelas/lateral ovina salgada e seca, eventualmente defumada; **consumo tradicional após dessalga e cocção**. Distinguir do pernil Fenalår e de produto pronto para consumo cru. Fonte de setor/culinária, não ensaio de patógenos. |
| Aves | Magret de canard séché | Ministério da Agricultura da França, **Label Rouge LA 19/02 versão de 2023**, https://info.agriculture.gouv.fr/boagri/document_administratif-9504cf3c-6af6-42ae-9bd5-8c9dcfd4cee2/telechargement, PDF p. 18 visualmente conferida | **Retificação da versão documental**: homologação de 21/07/2023 substitui referência à versão 2019 como versão prioritária revisada. PM38 permite sal e sal nitritado; isso não torna o nitrito obrigatório em todos os produtos, nem equivale a comprovação de segurança da variante sem nitrito. PM41 descreve propriedade do produto final, não aprovação microbiológica do processo. |

**Regra de vigência:** decisões judiciais/administrativas de jurisdição estrangeira e fichas de certificação devem ser versionadas e não transportadas para requisitos brasileiros. Status ETG versus IGP de Jamón Serrano requer acompanhamento do registro da UE; fonte BOE atesta somente os atos descritos. Fonte francesa 2023 é posterior à versão de 2019, mas eventual atualização após 2023 ainda requer verificação.

**Resultado:** os quatro dossiês prioritários receberam fonte e escopo específicos, todos permanecem C0 quanto à **segurança de um processo utilizável**. Os dois indicadores de mercado do incremento 3 continuam com denominadores incompatíveis; notas e `weightedScore` permanecem `null`. A cobertura de fontes dos nove demais candidatos e o aceite 12A.02B.12 continuam abertos.


## Incremento 5 — revisão dirigida dos nove candidatos remanescentes (01/12/2026)
O inventário rastreável em `data/inventory/meat-candidate-priority-12b.json` registra `secondaryIdentityReview` nos **nove candidatos antes sem dossiê específico**. A avaliação é de escopo da fonte, não validação de processo. Todas as classificações de cura operacionais continuam **C0**. A ausência de estatísticas comparáveis mantém o escore numérico `null`.

| Identidade | Evidência examinada | Decisão documental e limite |
|---|---|---|
| **Manta ovina salgada** | Pedrosa et al. (2009), resumo SINCORTE/Embrapa, PDF p.1 visualmente conferida, https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/577634/1/OPB2620.pdf ; Pedrosa et al., *Salted lamb meat blanket of Petrolina*, artigo original, https://new.scielo.br/j/cta/a/qW94qws6bvXTWJNHnzyszBN/?ilang=en&lang=en | **Alerta sanitário explícito:** os estudos de amostras de Petrolina classificam a manta como **perecível**: SINCORTE pH 6,58±0,171, aw 0,974±0,001; outro estudo pH 6,22±0,22 e aw 0,97±0,02, com preocupações microbiológicas. Os autores indicam necessidade de outros métodos de conservação associados ao sal, incluindo frio. Valores descritivos de amostras NÃO são limites seguros de processo, nem demonstram toda a produção do Nordeste. Identidade regional bem sustentada, porém não autorizar conservação ambiente. |
| **Kaddid / Gueddid ovino** | Teixeira et al. (2020), §2.1, https://pmc.ncbi.nlm.nih.gov/articles/PMC7404805/ ; artigo experimental de secagem de Kaddid (2023), https://pmc.ncbi.nlm.nih.gov/articles/PMC10606977/ | Identidade ovina magrebina (salga e secagem) e literatura experimental sobre secagem/qualidade; sem demonstração de equivalência de barreiras ou aptidão da receita ao processo doméstico. Não transportar histórico de armazenamento para garantia sanitária. |
| **Skerpikjøt** | Teixeira et al. (2020), §2.1, revisão científica | Carne ovina **fermentada e seca ao vento** das Faroé. Sem validação das condições ambientais ou de NaCl na versão pesquisada. Não fundir com Ræstkjøt. |
| **Ræstkjøt** | Teixeira et al. (2020), §2.1 | Carne ovina **semisseca** das Faroé. Distinta de Skerpikjøt na literatura, mas fonte secundária não demonstra processo independente seguro. |
| **Pastırma ovina** | Teixeira et al. (2020), §2.1 | A fonte refere pastrami em ovinos no Egito; **a equivalência terminológica de Pastırma ovina, Pastrami e Basturma bovina continua ambígua**. Necessita fonte primária por espécie e variante; não promove receita. |
| **Sucuk ovino** | Teixeira et al. (2020), §2.1–2.2 | Identidade de embutido seco/fermentado conhecida; evidência de formulação **especificamente ovina** ainda insuficiente. Não converter salame, chouriço ou sucuk de outras espécies. |
| **Istarski pršut/Istrski pršut DOP** | Regulamento (UE) **2015/1840**, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015R1840 ; documento único OJ C 186/2015, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ%3AC%3A2015%3A186%3AFULL | Registro DOP oficial. Pernil suíno com pele e gordura subcutânea removidas, sal marinho/especiarias, secagem sem defumação; não confundir com presunto genérico ou autorização de fabricação fora do território. |
| **Drniški pršut IGP** | Regulamento (UE) **2015/2268**, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015R2268 ; documento único OJ C 241/2015, https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2015_241_R_0005 | **Correção documental:** o pedido de 2015 foi seguido de REGISTRO como IGP em novembro de 2015. Pernil suíno salgado, prensado, defumado a frio e seco; diferente de Istarski pela fumaça. Vigência/integralidade atual a verificar antes de especificação operacional. |
| **Presunto histórico de peito de ganso** | Gómez-Bravo (2014), University of Washington, https://jewishstudies.washington.edu/converso-cookbook/jewish-ham-cured-duck-goose/ e https://jewishstudies.washington.edu/converso-cookbook/jewish-ham-story-behind-recipe/ | Fonte **histórico-culinária** confirma peito curado de pato/ganso em tradição sefardita, não ensaio microbiológico, consumo contemporâneo ou processo seguro. Manter em arquivo de pesquisa. |

### Conciliação com o escopo e duplicidades
- **29 produtos legados, 13 candidatos e 16 matérias-primas** preservados; os novos dossiês **não alteram** catálogo, UI, doses, ingredientes nem estratégia de cura validada.
- As famílias documentais que exigem decisão de catálogo são: presuntos suínos DOP/IGP × Parma e Serrano; cárneos salgados/secos ovinos × manta, charque e biltong; Faroé Skerpikjøt × Ræstkjøt; Magret curado × magret corte anatômico; pato × ganso; pastırma/pastrami × basturma de outras espécies.
- A história cultural e os números de vendas nacionais **não substituem** documentos de risco nem autorizam alteração de sal de cura.
- **Estado de 11-E:** triagem de identidade e limites de fonte concluída para os 13 candidatos, **mas cobertura uniforme de evidências primárias, fontes de demanda e aceite científico-sanitário não concluídos**. Isso não impede um **aceite estritamente funcional do cadastro legado** em 12A.02B.12, se testes e limitações forem documentados e não houver promoção de candidatos.

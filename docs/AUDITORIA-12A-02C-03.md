# AUDITORIA 12A.02C.03 — Decisão documental de cura por perigo, matriz e estratégia C0–C4

**Data:** 01/12/2026. **Baseline reconciliado:** `404d7a6fe90e510cf240bf6bf4f78d68e3e1e720`. **Escopo:** matriz de hipóteses e questões bloqueantes para revisão científica e legal; **não há receita, aprovação, ensaio realizado nem decisão de fabricação**. Dados: `data/research/curing-risk-decision-12a02c.json`.

## 1. Premissa interpretativa

**C0 = nenhuma estratégia de cura validada na variante**, não um método NaCl exclusivo nem uma permissão para produzir sem conservantes. As estratégias **C1–C4 são classes de hipótese** e não instruções ou níveis de sal de cura. O uso de NaCl exclusivo é uma *preferência de investigação condicionada* à identidade, segurança e conformidade por produto (premissas P34–P60; MAPA, 2000, 2020; Anvisa, 2023). Qualquer produto sem demonstração permanece C0 do ponto de vista do gate sanitário, mesmo que uma hipótese seja analisada.

## 2. Classificação documental das estratégias

| Classe | Hipótese de estudo (não liberada) | Principal condição de avaliação |
|---|---|---|
| **C0** | Estratégia não validada | Desconhecidos preservados; sem liberação |
| **C1** | NaCl como único agente de cura intencional | Identidade permissível + evidência de segurança específica |
| **C2** | Cura convencional com nitrito e/ou nitrato, inclusive misturas | RTIQ, INS, composição e processo validados para cada variante |
| **C3** | Cura indireta via fonte vegetal de nitrato/nitrito | Equivalência não presumida; aprofundamento em 12A.02D e enquadramento legal |
| **C4** | Outras barreiras de conservação, isoladas ou combinadas | Conjunto de barreiras validado; não substitui exigência obrigatória do RTIQ |

A FAO informa que efeitos de nitrito sobre crescimento microbiano são dependentes de baixa temperatura e/ou atividade de água, e sua revisão de produtos salgados salienta a interação de fatores. O FSIS (2023) adverte que salgados, fermentados e secos RTE requerem suporte científico de letalidade; não extrapolar da condição final de aw. A orientação da CFIA canadense ajuda a identificar mecanismos e variáveis, mas seus valores numéricos não foram importados (FAO, manual técnico; USDA-FSIS, 2023; CFIA, 2020).

## 3. Matriz risco × etapa × finalidade de consumo

| Grupo de perigo | Evento a distinguir | Pergunta obrigatória antes de validar |
|---|---|---|
| *Clostridium botulinum* | Esporo sobrevivente × germinação × neurotoxina | A trajetória de ambiente, pH, sal aquoso, aw, cura e embalagem previne formação de toxina? |
| *Staphylococcus aureus* | Crescimento × enterotoxina pré-formada | Há evidência para inibição durante manipulação/fermentação/secagem, não apenas estado final? |
| *Salmonella* spp. | Sobrevivência × letalidade | Há redução específica demonstrada para a espécie e apresentação cárnea? |
| STEC | Sobrevivência e persistência em bovinos/moídos | O suporte é específico para STEC, e não somente *Salmonella*? |
| *Listeria monocytogenes* | Persistência × recontaminação × armazenamento | Há controle pós-processo, incluindo fatiamento e embalagem? |
| *Clostridium perfringens* | Esporos e crescimento durante estabilização | O resfriamento/estabilização por histórico térmico foi validado? |
| *Trichinella* spp. | Sobrevivência parasitária | Procedência e tratamento apropriado foram comprovados onde aplicável? |

**Não equivalências:** ausência de crescimento ≠ inativação; controle de *Salmonella* ≠ garantia de redução de STEC/Listeria; aw final ≠ histórico seguro; cor curada ≠ eliminação de toxina; vácuo ≠ esterilidade. O aviso publicado do USDA-FSIS (2023) identifica diferentes tolerâncias de patógenos durante fermentação e secagem; a FAO descreve inibição multifatorial, sem validação específica do produto.

## 4. Identidade legal × estratégia candidata — taxonomia reconciliada

**Correção de governança:** a versão inicial desta auditoria divergia do marco P34–P50 ao atribuir C3 a nitrato convencional e C4 à mistura/vegetal. A taxonomia **oficial permanece inalterada**, e os exemplos abaixo foram corrigidos: C2 = cura convencional com nitrito e/ou nitrato; C3 = cura indireta vegetal; C4 = outras barreiras. O histórico da correção consta do JSON, e nenhuma classe foi promovida.

| Variante | RTIQ consultado | Classes de comparação documental, não autorizadas |
|---|---|---|
| Charque | IN 92/2020, sal obrigatório, agentes de cura não listados como obrigatórios | C1, C4; C2/C3 são questões legais e de pesquisa separadas |
| Carne salgada curada dessecada (*jerked beef*) | IN 92/2020: agentes de cura obrigatórios | C2; C3 não é equivalência legal automaticamente; C4 não dispensa ingrediente obrigatório |
| Copa | IN 22/2000: nitrito e/ou nitrato obrigatórios | C2; C3 e C4 apenas investigação de alternativas/complementos |
| Salame | IN 22/2000: nitrito e/ou nitrato obrigatórios | C2; C3 e C4 apenas investigação condicionada |
| Presunto tipo Parma | IN 22/2000: nitrito/nitrato opcionais | C1, C2 e C4; C3 condicionado a estudo e legislação |
| Presunto cru | IN 22/2000: agente não listado como obrigatório | C1, C2 e C4; C3 condicionado a estudo e legislação |
| Manta ovina / Pinnekjøtt | Sem correspondência RTIQ comprovada | C1 e C4 como pesquisa; C2/C3 apenas triagem separada |
| Magret/peito de ave | Sem correspondência RTIQ comprovada | C1 e C4 como pesquisa; C2/C3 apenas triagem separada |

A obrigatoriedade jurídica de ingrediente não demonstra eficácia antimicrobiana por si, e a ausência de obrigatoriedade não remove perigos. A matriz registra oito variantes exemplares, sem associar formulações aos 29 produtos históricos ou aos 13 candidatos (MAPA, 2000/2020; Anvisa, 2023).

## 5. Fontes e força da evidência

| Fonte | Trecho utilizado | Limitação |
|---|---|---|
| [MAPA IN 92/2020](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN922020RTCharqueCarneSalgadaMidoSalgado.pdf) | Arts. 2º, 4º, 14 e 16; revisão de 02C.02 | RTIQ específico, versões e registros reais ainda a reconciliar |
| [MAPA IN 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf/@@download/file) | Anexos I, III, IV e V; revisão 02C.02 | Não transferir entre identidades |
| [Anvisa IN 211/2023](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=9431&cod_modulo=310&link=S&numeroAto=00000211&orgao=DC%2FANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2023) e [RDC 778/2023](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&codTipo=&cod_menu=1696&cod_modulo=134&desItem=&desItemFim=&numeroAto=00000778&orgao=RDC%2FDC%2FANVISA%2FMS&pesquisa=true&seqAto=000&tipo=RDC&valorAno=2023) | Categorias 08.2.1.2 e 08.2.2.1; condições gerais | Versões/concentrações por produto pendentes, **nenhuma dose extraída** |
| [USDA-FSIS, 2023](https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf) | Guia RTE, seções selecionadas documentadas em 02E/02C.01 | Normas norte-americanas não são critério brasileiro |
| [FAO, secagem e cura](https://www.fao.org/4/x6932e/X6932E02.htm) e [avaliação da qualidade](https://www.fao.org/4/x6932e/X6932E05.htm) | Combinação de nitrito com temperatura/aw e risco na trajetória de secagem | Contexto tecnológico, sem validação de lote |
| [CFIA, recomendações fermentados e secos](https://inspection.canada.ca/en/food-safety-industry/preventive-control-plans/controls-food/meat/fermented-and-dried) | Controles preventivos na fermentação e na estabilidade | Limites canadenses **não importados** |
| [USDA-FSIS, aviso Federal Register 2023](https://www.federalregister.gov/documents/2023/05/05/2023-09614/availability-of-fsis-ready-to-eat-fermented-salt-cured-and-dried-products-guideline) | Tolerância relativa de patógenos | Trecho oficial, sem valor transferível |

## 6. Gate documental e continuidade

O arquivo estruturado oferece **5 classes**, **7 grupos de perigo**, **8 situações de identidade**, **7 gates condicionais** e **9 fontes rastreáveis**. Em todos os registros de estratégia, `safetyValidation=false`, `legalApproval=false` e `operationalUse=false`. Os níveis críticos, vida útil, aw/pH e dose continuam `null`.

**12A.02C.03: primeira matriz documental concluída, não aprovação de qualquer classe.** O eixo 12A.02C possui agora triagem inicial de química (01), normas (02) e decisão por perigos (03); os estudos quantitativos, validação por variante e reconciliação de alterações seguem pendentes. Próxima frente conforme cronograma: **12A.02D — revisão ampla de fontes vegetais de nitrato/nitrito e cura indireta**, antes de qualquer promoção de ingrediente.

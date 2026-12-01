# 12A.02E.06 — Instrumentação e monitoramento pragmático

**Data:** 01/12/2026. **HEAD auditado para início:** `cf535fb9309bbd0f2208014bc676fcc4062042b6`. **Categoria:** proposta documental de registro e rastreabilidade; não sistema APPCC validado, não plano de fabricação, não definição de limites críticos, não autorização de lote. Inventário: `data/research/conservation-instrumentation-12a02e.json`.

## 1. Fundamento técnico e escopo
A observação operacional de massa, tempo, temperatura ambiente, umidade relativa e geometria pode melhorar rastreabilidade de um lote em pesquisa artesanal sem permitir a inferência automática de aw ou segurança. Métodos destinados a alegações específicas (aw, pH, concentração salina efetiva, letalidade, microbiologia) requerem instrumentos, amostragem e validação apropriados ao produto. A FAO descreve controles práticos de massa, temperatura, UR e pH; o FDA distingue monitoramento, verificação e validação. **Uma rotina de registros não constitui validação de segurança** (FAO, manual de controle de qualidade; FDA, diretrizes HACCP).

## 2. Fontes auditadas e limites
| Fonte | Localizador | Nível de acesso / limitação |
|---|---|---|
| [FAO, *Manual on simple methods of meat preservation*](https://www.fao.org/4/x6932e/X6932E05.htm) | Cap. 5, quality control methods | HTML oficial, seções relevantes; descrições de métodos não são requisitos brasileiros |
| [FDA, *Water Activity (aw) in Foods*](https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods) | Seções de medida, equilíbrio e temperatura | HTML oficial, histórico; não substitui método laboratorial atual |
| [ISO 18787:2017](https://www.iso.org/standard/63379.html) | Escopo público | **Somente resumo oficial**, sem alegação de leitura da norma integral |
| [FDA, HACCP Principles & Application Guidelines](https://www.fda.gov/food/hazard-analysis-critical-control-point-haccp/haccp-principles-application-guidelines) | Princípios 4 e 6, monitoramento e verificação | HTML oficial, orientação geral, não norma nacional |
| [9 CFR 417.4 (2024)](https://www.govinfo.gov/content/pkg/CFR-2024-title9-vol2/xhtml/CFR-2024-title9-vol2-part417.html) | §417.4(a)(1–2) | Norma oficial dos EUA, consultada como **analogia conceitual** de calibração/verificação, não exigência MAPA |
| [FAO, *Manual on meat cold store operation and management*](https://www.fao.org/4/T0098E/T0098E04.htm) | Ambiente, temperatura e umidade relativa de câmaras | HTML técnico geral, não indica setpoints para charcutaria |

## 3. Instrumentação por finalidade
| Variável | Instrumento / método possível | Categoria | Restrição crítica |
|---|---|---|---|
| Massa e perda relativa | Balança, registro de tara e peça | Observacional | Massa perdida não prova teor de água, aw ou segurança |
| Temperatura e UR do ar | Termohigrômetro verificado e posição identificada | Observacional | UR do ar não é aw do produto, nem leitura local prova homogeneidade |
| Duração de etapas/interrupções | Relógio e livro/registro eletrônico | Observacional | Histórico incompleto impede avaliação de desvios |
| Geometria e pele/gordura | Régua/paquímetro, ponto anatômico registrado | Observacional | Espessura não gera previsão de difusão ou fim de processo |
| Temperatura interna | Termômetro de sonda adequado | Condicional | Medida isolada não valida letalidade tempo–temperatura |
| pH | pHmetro/método adequado à matriz | Condicional | Exige amostragem e trajetória pertinentes; valor final isolado não basta |
| aw | Medidor aw adequado ou laboratório competente | Condicional | Registro de equilíbrio, temperatura e local da amostra; **não calcular aw de massa** |
| Sal na fase aquosa | Análise de sal e água, bases explicitadas | Condicional | Não equivale à fração nominal de sal adicionado |
| Ensaio microbiológico | Laboratório e plano de amostragem adequados | Validação/verificação quando justificadas | Resultado isolado negativo não prova ausência geral de perigo |

**Observação:** categorias são de pesquisa e não definem dispensas legais ou sanitárias. O método e a necessidade real serão determinados por produto, matriz, risco, identidade legal e alegação (FDA, 1997; FAO, manual técnico).

## 4. Protocolo mínimo de dados — não é protocolo de produção
Para toda leitura: registrar lote e peça/amostra; etapa; data-hora com fuso; instrumento e identificação; unidade; método e condições; localização da sonda ou amostra (núcleo, superfície, posição da câmara); estado de calibração/verificação; resultado efetivamente medido ou `null`; incerteza/limite do instrumento quando conhecido; responsável; desvios/interrupções. **Não preencher resultados ausentes por previsão ou interpolação que pareça medida real.** Disparidades no centro versus superfície devem permanecer explícitas (FDA, 1984; FAO, manual técnico).

## 5. Gatilhos de bloqueio de inferência
1. **Alegação dependente de aw:** requer medição real apropriada; sem isso, `null` e **não aprovado**. Temperatura e equilíbrio importam (FDA, 1984; ISO, 2017 — escopo público apenas).
2. **Alegação dependente de pH/fermentação:** requer método e histórico adequados, não somente pH final (FDA, 1997).
3. **Letalidade térmica:** sonda e histórico de tempo–temperatura são necessários, porém não suficientes sem estudo validado para matriz/perigo (FDA, 1997; USDA-FSIS, 9 CFR 417.4).
4. **Sal aquoso/estabilidade:** exigir composição e amostragem reais; massa perdida e dose inicial não bastam (FAO, manual técnico).
5. **Microbiologia:** resultado negativo único não é prova universal; protocolo de coleta, alvo e desempenho analítico importam (FDA, 1997).

## 6. Limites, integridade e próximo gate
O inventário distingue **9 instrumentos/métodos**, **6 regras de decisão** e **6 fontes** com metadados de proveniência. São **regras de bloqueio de alegações** e registro, não parâmetros críticos implementados. `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`; valores numéricos de aceitação, dosagem, shelf-life e frequências universais permanecem `null`. Instrumento específico e calibração deverão ser selecionados por propósito e exigência. Não houve introdução de controles de software, receitas ou dados simulados.

**Gate documental 12A.02E.06:** pesquisa inicial estruturada; permite avançar à **12A.02E.07 — avaliação normativa brasileira por categoria**. Não aprova equipamentos, lote, processo ou enquadramento legal.

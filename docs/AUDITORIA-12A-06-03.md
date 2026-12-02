# AUDITORIA 12A.06.03 — Rastreabilidade das 42 identidades aos fluxos tecnológicos

**Data de corte:** 01/12/2026. **Baseline GitHub:** `ff220f9109d5e916121c34939115ea425abd383c`. Fontes primárias da própria base: `data/catalog/meats.js`, `data/research/meat-process-flows-12a06.json` e `data/research/meat-process-technology-12a06.json`. Matriz: `data/research/meat-process-traceability-12a06.json`.

**Resultado central:** 29 produtos históricos, 13 candidatos não selecionados, 16 matérias-primas e quatro grupos foram auditados diretamente da branch de pesquisa. **A associação a F01–F08 é hipótese documental baseada em nome/identidade, não confirmação do método, uso industrial, equivalência normativa, RTE ou segurança.** Não se alterou o catálogo operacional.

## 1. Distribuição observada no catálogo

| Grupo | Históricos | Candidatos | Total de vínculos |
|---|---:|---:|---:|
| Suína | 10 | 3 | 13 |
| Bovina | 9 | 1 | 10 |
| Ovina | 5 | 7 | 12 |
| Aves | 5 | 2 | 7 |
| **Total** | **29** | **13** | **42** |

## 2. Famílias existentes e interpretação dos vínculos

Os identificadores de F01–F08 são os da auditoria 12A.06.01: F01 peça salgada/dessecada; F02 músculo inteiro maturado; F03 embutido fermentado/seco; F04 cozido/resfriado; F05 ave com pele/gordura; F06 ovino seco ou com cocção; F07 defumado a frio/quente; F08 fresco que requer cocção. Uma hipótese múltipla, por exemplo para chouriço ou pastrami, **significa variantes alternativas possíveis**, não uma sequência de etapas a combinar.

| Exemplo real da base | Hipótese documental | Bloqueio crítico |
|---|---|---|
| Charque bovino | F01 | Diferenciar charque de carne salgada curada dessecada (MAPA, IN 92/2020) |
| Coppa/copa suína | F02 | Confirmar denominação, corte e exigência de agentes de cura (MAPA, IN 22/2000) |
| Salame suíno | F03 | Cultura, nitrito/nitrato, enterotoxina, letalidade e conservação |
| Chouriço | F03/F07/F08 | Nome cobre variantes secas/fermentadas, defumadas e frescas |
| Presunto tipo Parma / Prosciutto | F02 | Especificação geográfica não equivale ao RTIQ brasileiro sem exame |
| Pastrami bovino | F07/F04 | Verificar defumação, aquecimento, resfriamento e destinação |
| Magret de pato, produto histórico | F05 | Registro pode descrever corte, não necessariamente produto seco |
| Magret de canard séché, candidato | F05/F01 | Diferenciar corte e produto; sem transpor dose de sal ou cura |
| Pinnekjøtt, candidato | F06 | Requer caracterização do produto consumido após dessalga/cocção, sem inferir RTE |
| Jamón Serrano ETG, candidato | F02 | Documento de identidade histórica, exigências de cura e denominação protegida |
| Bündnerfleisch IGP, candidato | F02 | Sal e especiarias podem ser permitidos sob condições na especificação, mas segurança não demonstrada |
| Skerpikjøt/Ræstkjøt, candidatos | F06/F02 | Diferenciar secagem, semissecagem, fermentação, estruturas e consumo |

## 3. Registro completo e identificadores

Todos os **29 IDs históricos** foram mantidos na matriz em `links[]` com `sourceId`, `groupId`, `sourceIndex`, nomes e família(s) hipotética(s). Os 13 candidatos, que **não possuem ID estável de produto**, usam identificador interno de auditoria `candidate-01` ... `candidate-13` com **`sourceIndex`, nome e `sourceEvidenceId`**, sem gerar ID selecionável ou sobrescrever cadastro.

**Vínculos por nome não são evidências da tecnologia real**: as diferenças de cutícula/gordura/osso, processo, nitrito, cozimento e finalidade de consumo só poderão ser afirmadas com fontes de produto/variante. Nomes protegidos permanecem com ressalvas; nenhum candidato foi promovido a selecionável.

## 4. Agenda de evidência — oito prioridades

| Prioridade | Questão bloqueante |
|---|---|
| P1 — Crítica | Identidade, matéria-prima, variante concreta, consumo RTE/não RTE, geometria |
| P2 — Crítica | MAPA RTIQ e Anvisa: agente obrigatório/permitido, categoria e função |
| P3 — Crítica | aw efetiva e trajetória para produtos salgados e secos |
| P4 — Crítica | Fermentação, S. aureus/enterotoxina e letalidade de patógenos |
| P5 — Crítica | Cocção versus estabilização e recontaminação posterior |
| P6 — Alta | Evidência por espécie (aves e ovinos), sem transplantar dados |
| P7 — Alta | Defumação/HAPs e maturação/gradientes — etapas 12A.05/07 |
| P8 — Alta | Identidades estrangeiras, denominações protegidas e normas específicas |

Referenciais: MAPA IN 22/2000, IN 92/2020; USDA-FSIS (2023); Codex HACCP, conforme dossiês anteriores. O cumprimento nominal de um RTIQ não demonstra inocuidade da fabricação.

## 5. Gatilhos negativos e encerramento documental

Para **cada um dos 42 vínculos**, `safetyValidated=false`, `legalApproved=false`, `operationalUse=false`; `approvedProcess=null`, `validatedParameters=null`, `validatedShelfLife=null`, `consumptionClass=null` e `specificLegalIdentity=null`. Os dados globais mantêm `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`.

**12A.06.03 — primeira rodada documental concluída, sem liberação.** Próxima etapa no cronograma P51–P60: **12A.05.01 — defumação**, iniciando a pesquisa abrangente de madeiras adequadas, composição da fumaça, hidrocarbonetos policíclicos aromáticos e controles por tipo de processo, antes de integrar qualquer espécie ao catálogo. Posteriormente: 12A.07 maturação e gradientes.

# 12A.02C.02 — RTIQ e aditivos: obrigatoriedade por identidade, não por generalização

**Data de corte:** 01/12/2026. **Baseline:** `0b3440c69d0d0085be1bd6fc8ef076db29175502`. **Entrega:** revisão documental inicial por artigo em fontes MAPA e Anvisa; **não** parecer conclusivo sobre todos os produtos, licença, fabricação ou formulações. Matriz estruturada: `data/research/curing-rtiq-additives-12a02c.json`.

## 1. Achado central — obrigatoriedade não universal, mas real em produtos específicos

A **IN MAPA 92/2020** diferencia **charque** (arts. 2º, 4º: carne e NaCl entre ingredientes obrigatórios) de **carne salgada curada dessecada**, inclusive *jerked beef* bovino (arts. 14 e 16: carne, NaCl e agentes/sais de cura obrigatórios). O art. 16 §2º identifica nitritos e nitratos de sódio/potássio como agentes. Portanto, é **incorreto** afirmar que todos os produtos exigem nitrito/nitrato, assim como seria incorreto considerar sua retirada livre na identidade que exige agente de cura (MAPA, 2020, arts. 2º, 4º, 14, 16). **Ambas as modalidades dependem de segurança e conformidade integral**, inclusive padrões microbiológicos e físico-químicos por identidade.

A **IN MAPA 22/2000**, anexos consultados, diferencia **copa** (Anexo I: sal + nitrito e/ou nitrato obrigatórios), **presunto tipo Parma** (Anexo III: nitrito/nitrato opcionais), **presunto cru** (Anexo IV: pernil e sal obrigatórios, definição que admite curado ou não), e **salame** (Anexo V: sal e nitrito e/ou nitrato obrigatórios, com anotação de alteração IN 43/2011). A opcionalidade **não dispensa comprovação de segurança**, enquanto a obrigatoriedade do RTIQ **não informa a dose** (MAPA, 2000, anexos I, III, IV, V). O uso de um aditivo, mesmo onde permitido, deve observar a legislação Anvisa vigente.

## 2. Matriz de decisões por identidade

| Identidade examinada | Status dos agentes de cura no RTIQ consultado | Localizador |
|---|---|---|
| Charque | **Não listados** entre obrigatórios; isso não certifica autorização/dispensa de segurança | IN 92/2020, arts. 2º, 4º, 5º |
| Carne salgada curada dessecada / *jerked beef* | **Obrigatórios** nesta identidade | IN 92/2020, arts. 14 e 16 |
| Miúdo salgado dessecado × curado | Agentes enumerados como **autorizados na modalidade curada**; conferir exigibilidade completa | IN 92/2020, art. 28 |
| Copa | **Obrigatórios** | IN 22/2000, Anexo I, 4.1.1 |
| Presunto tipo Parma | **Opcionais** | IN 22/2000, Anexo III, 4.1.1–4.1.2 |
| Presunto cru | **Não listados** entre obrigatórios, definição admite cura ou não | IN 22/2000, Anexo IV, 2.1, 4.1 |
| Salame | **Obrigatórios** | IN 22/2000, Anexo V, 4.1.1 |
| Presunto cozido / de aves | **Não classificado** nesta rodada por artigo | Portaria SDA 765/2023, índice MAPA |
| Manta ovina / Pinnekjøtt / magret | Equivalência legal **não comprovada** | Portaria 1485/2025, índice MAPA; atos por identidade pendentes |

**Sem prescrição numérica:** mesmo quando um RTIQ inclui um critério físico-químico, isso **não é** prova da história sanitária do lote, ausência de enterotoxinas ou validação de letalidade. A matriz não transfere setpoints ou limites de aw de uma identidade para outra (MAPA, 2000/2020; USDA-FSIS, 2023, já auditado em 02E).

## 3. Anvisa — Anexo III da IN 211/2023, classificação e ressalvas

Foram reabertas no **texto oficial consolidado** as categorias 08.2.1.1 (*frescos*), 08.2.1.2 (*industrializados secos*), 08.2.1.3 (*cozidos*) e 08.2.2.1 (*salgados crus*). Nas duas categorias **08.2.1.2** e **08.2.2.1**, a tabela apresenta os aditivos **INS 249, 250, 251 e 252** sob função conservante, com condições, base de cálculo e observações sobre **residual combinado**. O art. 4º da IN 211 traz a regra geral de limites e suas exceções. A aparição em uma categoria **não aprova qualquer produto do catálogo**, nem supre o RTIQ, nem autoriza tratar um limite como dose a adicionar (Anvisa, 2023, Anexo III, linhas das categorias referidas).

**Decisão de modelagem:** existência de limite normativo em fonte oficial é registrada como fato jurídico, mas `validatedLegalDose=null`, `verifiedNitriteAddedToResidualConversion=null`. Não converter limite de concentração no alimento, residual combinado ou equivalente químico em proporção de sais comerciais.

## 4. Alterações de 2026 — correção de escopo

- **IN 432/2026:** o texto consolidado da IN 211 mostra inclusão de **transglutaminases como coadjuvantes** em classes de produtos industrializados frescos, secos e cozidos. Essa alteração **atinge categorias cárneas**, mas **não comprova modificação das regras de nitrito/nitrato** (Anvisa, 2026, seção de coadjuvantes 08.2.1.1–08.2.1.3).
- **IN 476/2026:** a consolidação mostra alteração na seção **08.0, carnes e produtos cárneos**, envolvendo coadjuvante em lavagem de carcaças e cortes de aves. **Corrige-se a impressão anterior da 02C.01** de que as categorias verificadas seriam não cárneas. Não se transfere essa alteração aos INS 249–252 (Anvisa, 2026, seção 08.0).
- **IN 466/2026:** sua existência constava da triagem anterior, mas **não foi isolado dispositivo que permita afirmar impacto ou ausência de impacto em carne/nitrito**. Continua pendente análise integral dos anexos e vigência aplicável.

**Atualização não auditada integralmente:** outras mudanças entre 2023 e 2026 podem alterar condições de uso; o texto consolidado deve ser reaberto antes de qualquer decisão operacional.

## 5. Fontes primárias e acesso

| Fonte oficial | Evidência inspecionada | Limitação explícita |
|---|---|---|
| [MAPA, IN 92/2020](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN922020RTCharqueCarneSalgadaMidoSalgado.pdf) | Arts. 2º, 4º, 14, 16 e 28; **PDF visualizado pp. 1, 3 e 4**, demais trechos por extração | Anexos/alterações futuras exigem revisão |
| [MAPA, IN 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf/@@download/file) | Anexos I, III, IV e V; **PDF visualizado pp. 1, 8 e 11**, trechos adicionais por texto | Outras variantes/alterações não integralmente reexaminadas |
| [Anvisa, IN 211/2023](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&numeroAto=00000211&orgao=DC%2FANVISA%2FMS&tipo=INM&valorAno=2023) | Arts. 1º-4º, Anexo III, subcategorias 08.2.1.2 e 08.2.2.1, seções de coadjuvantes alteradas 2026; **HTML oficial consolidado** | Ato dinâmico, sem certidão de vigência por produto |
| [MAPA, índice de legislação](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao) | Portarias 765/2023 e 1485/2025 e IN 30/2017 | Apenas ementas para esses atos |
| [IN 55/2003 — base estadual oficial](https://www.defesa.agricultura.sp.gov.br/legislacoes/instrucao-normativa-sda-55-de-07-07-2003%2C660.html) | Trecho indexado; página retornou **502** | Não alegar leitura integral |
| [Anvisa, RDC 778/2023](https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/aditivos-alimentares) | Portal oficial sobre aditivos, já indexado em 02E.07/02C.01 | Artigos específicos não reabertos integralmente |

## 6. Estado científico-legal e próximo passo

**Entrega 02C.02:** triagem dirigida concluída com **11 fontes, 9 achados de RTIQ, 4 classes de aditivos e 3 rastreamentos de alterações**. Nem a identidade nem a regulamentação asseguram ausência de botulismo, de toxina formada em fase anterior, nem estabilidade de prateleira. Não há dose, composição de sal comercial ou processo liberados: `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`, todos os resultados de operação desconhecidos `null`.

**Próxima pesquisa 12A.02C.03:** matriz de decisão por risco/matriz e modalidades C0–C4, dependente de evidência por variante; **12A.02D** posteriormente aprofundará fontes vegetais e cura indireta. Preservar 29 produtos históricos/13 candidatos, não alterar índices, catálogo, receitas, `src/*` ou `sw.js`.

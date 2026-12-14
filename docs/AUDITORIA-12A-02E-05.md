# AUDITORIA 12A.02E.05 — Tecnologia de barreiras

**Data:** 01/12/2026. **Base conciliada:** `15a66d897ea7038008aef62166b9804bfed107d2`. **Classificação:** triagem técnico-científica documental; **não** processo de fabricação, não APPCC validado, não estabilidade comprovada, não licença legal. Inventário: `data/research/conservation-hurdles-12a02e.json`.

## 1. Critério técnico
A tecnologia de barreiras combina fatores intrínsecos e extrínsecos que podem influenciar a homeostase de microrganismos, mas o efeito conjunto **não é dedutível por soma de barreiras** (Leistner, 2000, resumo indexado). Separar rigorosamente **inibição de crescimento**, **sobrevivência**, **prevenção de toxinogênese**, **letalidade efetiva**, **estabilização** e **recontaminação**. O USDA-FSIS (2023, p. impressa 10, tabela 1) diferencia combinações conforme grupo de produto e exige fundamentação equivalente ao processo efetivo; o material não constitui aprovação brasileira.

## 2. Proveniência e alcance real
| Fonte | Localizador efetivamente consultado | Acesso e ressalva |
|---|---|---|
| USDA-FSIS (2023), [guia de fermentados, salgados e secos](https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf) | Texto extraído pp. impressas 10/14 e referências p. 24; **páginas 14 e 24 visualizadas** | PDF oficial, amostragem seletiva; não leitura integral |
| FDA (2022), [Food Code](https://www.fda.gov/files/food/published/FDA-FoodCode2022-FullDocument-01182023_0.pdf) | Annex 3, seção 3-502.12, **p. impressa Annex 3-140 visualizada** | Modelo regulatório dos EUA, não requisito do Brasil |
| FAO, [preservação e processamento](https://www.fao.org/4/v8180t/v8180T11.htm) | Tabela de efeitos de desidratação, fermentação, cura/defumação e calor | HTML oficial, trecho pertinente lido; sem validação por matriz |
| FAO, [tecnologia cárnea](https://www.fao.org/4/t0279e/t0279e06.htm) | Trechos sobre secagem, crosta e higiene | Consulta parcial; não autoriza parâmetros |
| Leistner (2000), [artigo original](https://doi.org/10.1016/S0168-1605(00)00161-6) | Resumo PubMed PMID 10791741 / editora | **Somente resumo**, conceito, sem extração numérica |
| Revisão (2026), [fermentação](https://www.mdpi.com/2304-8158/15/17/3057) | Excertos indexados sobre culturas e múltiplas barreiras | Texto integral não confirmado; PMC bloqueou leitura automatizada |

## 3. Mecanismo × desfecho — erros de inferência proibidos
| Fator | Função possível | Inferência **não permitida** |
|---|---|---|
| aw reduzida e sal na fase aquosa | Restrição do crescimento microbiano dependente de matriz, distribuição e temperatura | Peso perdido ≠ aw; sal adicionado ≠ sal aquoso; inibição ≠ letalidade |
| pH e culturas de fermentação | Acidificação, competição, metabólitos antimicrobianos | pH final sozinho ≠ segurança de toda a trajetória |
| Temperatura/tempo/refrigeração | Controle cinético e, **se validado**, etapa térmica de letalidade | Termômetro pontual ≠ validação; refrigerar ≠ esterilizar |
| Nitrito/nitrato e cura | Inibição condicional da germinação/crescimento, incluindo botulismo conforme sistema | Esporos não são eliminados; cura vegetal não é automaticamente equivalente; não criar doses |
| Defumação | Efeito variável de fumaça, calor e superfície | Defumação a frio não é cocção nem prova de descontaminação |
| Embalagem a vácuo/oxigênio reduzido | Alteração atmosférica e redução de alguns deteriorantes aeróbios | **Pode favorecer cenário de C. botulinum** sem controles; validade não presumida (FDA, 2022, Annex 3-140) |
| Higiene e proteção pós-processo | Prevenção de introdução/recontaminação | Não substitui letalidade quando esta for necessária |

## 4. Estratificação de produto e perigo
O inventário contém **10 cenários** rastreáveis: suíno inteiro, suíno moído/fermentado, bovino inteiro, manta ovina, Pinnekjøtt exigindo preparo, aves com pele/gordura, embalagens com oxigênio reduzido, etapa potencial de enterotoxina, recontaminação pós-calor e tecnologias de cura. Cada cenário registra espécie, estrutura, condição de consumo, etapa, perigo, barreiras hipotéticas, **mecanismo** e **limite de extrapolação**. Não são receitas nem indicações de uso. A espécie e o corte precisam ser examinados individualmente; carne moída redistribui superfícies potencialmente contaminadas e não herda premissas de peças inteiras. Aves e ovinos não herdam difusão/letalidade de presuntos suínos (USDA-FSIS, 2023; FAO, material tecnológico).

**Cuidado especial:** *Staphylococcus aureus* e enterotoxina pré-formada exigem avaliação da trajetória anterior à barreira final (FDA, 2012, já documentado em 02E.03). O produto RTE demanda análise distinta do produto que exige dessalga/cocção, caso do Pinnekjøtt no inventário documental anterior. O caso de manta ovina permanece **alerta de perecibilidade**, sem conclusão de estabilidade ambiente.

## 5. Segurança, legislação e governança
O FDA (2022, Annex 3-140) adverte que embalagem com oxigênio reduzido requer controle de *C. botulinum* e *L. monocytogenes*; suas condições e limites estrangeiros **não foram importados** para campos de processo. O FSIS (2023) requer demonstração de suporte científico coerente com produto/processo. A FAO distingue calor e recontaminação pós-processamento. Não somar efeitos numéricos, inferir crescimento a partir de uma única medida final ou substituir retirada de nitrito por suposição de equivalência de NaCl (P34–P60).

Todos os campos `safetyValidation`, `legalApproval`, `operationalUse` são `false`; parâmetros críticos, dose e vida útil permanecem `null`. Ausência de instrumentos/ensaios necessários bloqueia a **alegação**, não impede o cadastro de observação. Sem alteração em `data/catalog/meats.js`, `src/*`, receitas, índices ou `sw.js`.

## 6. Gate e próximos trabalhos
**02E.05: triagem documental inicial concluída**, não processo validado. **Pendente:** dados experimentais específicos (perigos, curvas, combinações, geometrias, origem de matéria-prima), detalhamento de fontes primárias e exame normativo brasileiro. Passar para **12A.02E.06 — monitoramento pragmático**, depois **02E.07 — legislação**. As etapas 02E.01–04 permanecem seus artefatos originais, sem retrabalho.

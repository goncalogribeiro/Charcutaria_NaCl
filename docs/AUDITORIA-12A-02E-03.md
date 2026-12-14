# 12A.02E.03 — Matriz documental de perigos microbiológicos e barreiras

**Data:** 01/12/2026. **Base anterior:** `608940f629989f625da46dd16cdb71cfcf9ff299`. **Alcance:** identificação de perigos, mecanismos e etapas potencialmente relevantes; **não** análise HACCP validada ou liberação sanitária. Matriz estruturada em `data/research/conservation-hazards-12a02e.json`.

## Fontes reabertas e hierarquia
1. **USDA-FSIS (2023)**, *Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline* (FSIS-GD-2023-0002), tabelas 3–5 e pp. impressas 15, 19, 21. **Páginas 19 e 21 inspecionadas visualmente**, p. 15 consultada no texto extraído; não foram revistos integralmente os apêndices. [Documento oficial](https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf).
2. **FDA (2012)**, *Bad Bug Book*, capítulo *Staphylococcus aureus*, com página impressa 88 inspecionada visualmente e descrição de condições de crescimento no texto; enterotoxinas podem resistir a tratamento térmico que elimine células vegetativas. [PDF](https://www.fda.gov/media/83271/download).
3. **FDA (página oficial sobre listeriose)**: a espécie *Listeria monocytogenes* pode crescer sob refrigeração; exposição após processamento e contaminação cruzada são perigos distintos de letalidade. [FDA](https://www.fda.gov/food/foodborne-pathogens/listeria-listeriosis).
4. **CFIA (2023)**, controle de *Listeria* em alimentos RTE (escopo indexado; trechos não exaustivos). [Guia](https://inspection.canada.ca/en/making-trading-food/food-safety-industry/preventive-control-plans/listeria-monocytogenes).
5. **Artigo experimental (1988)**, efeito de aw no crescimento e enterotoxina D de *S. aureus*: apenas resumo indexado; não extrapolar números de inoculações e meios para charcutaria. [PubMed](https://pubmed.ncbi.nlm.nih.gov/3275292/).

## Perigos por mecanismo, não apenas pelo nome
| Perigo | Evento relevante | Falha de interpretação que o projeto deve impedir |
|---|---|---|
| *Clostridium botulinum* | Sobrevivência de esporos, germinação e produção de neurotoxina sob condições permissivas | **Ausência de multiplicação não significa eliminação de esporos**, nem aw final revela toxina formada anteriormente |
| *Staphylococcus aureus* | Crescimento durante manipulação/fermentação/secagem e formação de enterotoxina | **Matar células não assegura destruição de enterotoxina pré-formada** (FDA, 2012) |
| *Listeria monocytogenes* | Sobrevivência, crescimento durante refrigeração e recontaminação pós-processamento | **Refrigerar não esteriliza**, nem impedir crescimento comprova ausência |
| *Salmonella* spp. | Sobrevivência durante salmoura/secagem, letalidade insuficiente em RTE | **Secagem não é automaticamente tratamento letal validado** (FSIS, 2023, p. 21) |
| STEC, *E. coli* produtora de toxina Shiga | Sobrevivência e letalidade inadequada em preparações bovinas | Resultados de presunto suíno não validam carne bovina |
| *Clostridium perfringens* | Sobrevivência de esporos e multiplicação durante estabilização | Temperatura final não demonstra histórico de controle |
| *Trichinella* spp. | Persistência larval em carne suína de procedência pertinente | Salga e secagem genéricas não comprovam inativação parasitária |

## Separar quatro tipos de desfecho
1. **Crescimento/multiplicação**: uma barreira pode impedir aumento populacional, sem eliminar células ou esporos.
2. **Sobrevivência**: contaminação pode persistir na secagem mesmo sem crescimento; é diferente da letalidade comprovada.
3. **Produção de toxinas**: formação depende das condições e do histórico, e pode persistir quando condições finais mudam.
4. **Letalidade/inativação**: requer evidência apropriada por patógeno, matriz e processo, não apenas teor de sal ou redução de aw.

## Matriz de etapas e verificações
| Etapa | Perigos iniciais | Questões obrigatórias |
|---|---|---|
| Carne, condimentos e fornecedor | *Salmonella*, STEC, *Listeria*, *S. aureus*, esporos, parasitas | Proveniência, espécie e controles de recebimento |
| Corte, moagem, manipulação | Contaminação cruzada e *S. aureus* | Higiene, exposição temporal e temperatura |
| Salga/cura/equilíbrio | *C. botulinum*, *S. aureus*, patógenos vegetativos | Concentração real e difusão do sal, agentes de cura quando justificados, duração, temperatura |
| Fermentação | *S. aureus*, *Salmonella*, STEC, clostrídios | Acidificação demonstrada; sem tratar pH final como único controle |
| Secagem e maturação | Sobrevivência e produção de toxinas durante fases de aw alta | Aw e distribuição interna, tempo, UR, temperatura, letalidade adicional quando produto RTE |
| Tratamento térmico quando presente | Inativação de células e parasitas | Validação de tempo-temperatura e proteção frente a toxinas previamente formadas |
| Embalagem, fatiamento, armazenamento | *Listeria*, recontaminação, anaerobiose, clostrídios | Embalagem, riscos pós-processo, armazenamento e condições de consumo |

## Advertências e escopo
- O FSIS (2023, p. impressa 19) relata que a literatura disponível sobre **salga e secagem isoladas** não é suficiente, em geral, para comprovar determinados objetivos de redução de patógenos; p. 21 apresenta preocupação semelhante para produtos simplesmente secos. Os objetivos norte-americanos de redução logarítmica não foram convertidos em limites universais nem em autorização para processos brasileiros.
- Um produto com aw final baixa pode ter passado por etapa prolongada de crescimento ou toxinogênese; nenhum parâmetro final isolado é certificado sanitário.
- *C. botulinum* exige investigação específica de grupos proteolíticos e não proteolíticos, tipo de embalagem, temperatura, pH, sal e aw; dados de outro produto não bastam. **Não foram prescritos limiares numéricos nem dosagens de cura.**
- Processos RTE (*ready-to-eat*, prontos para consumo sem cocção) devem ser distinguidos de alimentos com etapa doméstica/industrial de cocção validada; a identidade *Pinnekjøtt* não pode ser tratada automaticamente como RTE.
- Fontes FDA/USDA/CFIA são úteis como ciência e análise comparativa, mas não substituem a legislação brasileira vigente e a validação específica.

## Status e próximo estudo
**02E.03:** concluída a **primeira triagem documental**, com sete perigos e sete etapas; a matriz não é HACCP aprovado. **Pendências:** aprofundar dados específicos de *C. botulinum*, revisão integral das seções aplicáveis do FSIS, harmonização com 29 produtos históricos/13 candidatos e normas brasileiras; avançar para **02E.04 (gradientes e cinética de secagem)** em investigação separada.

**Todos os estados de aprovação permanecem negativos:** `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`.

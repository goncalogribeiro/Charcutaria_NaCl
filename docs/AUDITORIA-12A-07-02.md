# AUDITORIA 12A.07.02 — Maturação por família e critérios de instrumentação

**Data:** 01/12/2026. **Baseline do PR #2:** `55ee5de4e4b1b40c49a740e758af4b4dca9412bd`. Estudo documental; **não estabelece receita, condição de maturação, limite sanitário, prazo ou liberação operacional**. Dados auditáveis: `data/research/maturation-family-gates-12a07.json`; complementa `maturation-drying-12a07.json`.

## 1. Retificação da Tabela 1: salames coloniais de Santa Catarina

**Degenhardt et al. (2021), *Foods* 10(8):1957**, [artigo primário](https://www.mdpi.com/2304-8158/10/8/1957), Tabela 1, amostras de 13 estabelecimentos SIE do Vale do Rio do Peixe. A etapa 12A.07.01 transcreveu somente 12 linhas. Foi recuperada diretamente na fonte a linha faltante:

| Amostra | Local | Dias declarados | pH | Umidade (%) | NaCl (%) | Sal na fase aquosa, WPS (%) | aw |
|---|---|---:|---:|---:|---:|---:|---:|
| L13 | Lacerdópolis | 7 | 5,40 | 39,06 | 4,41 | 10,10 | 0,920 |

O conjunto estruturado da 12A.07.01 passa a conter **13/13 linhas**. Não há transformação para série temporal: são amostras distintas, de fabricantes distintos, com formulações, tripas, condições locais e maturação heterogêneas. O artigo relata agente de cura com nitrito, logo nenhuma dessas observações valida processo exclusivamente NaCl. A não detecção pontual de determinados microrganismos não comprova letalidade de todo lote (Degenhardt et al., 2021).

## 2. Comparação por tecnologia, matriz e classe de consumo

| Família | Fonte direta e situação | Condições de evidência | Inferência proibida |
|---|---|---|---|
| **F01 Salgada/desidratada** | Sabadini et al. (2001): carne bovina salgada e desidratada | Segregar salga seca/úmida, geometria, amostragem e aw real | Perda de massa como aw automática |
| **F02 Músculo inteiro seco-curado** | *Reduction of sodium content in pork coppa* (2020), [SciELO](https://www.scielo.br/j/sa/a/cRt57fGXSFX74LyjFB4S7Rg/); estudo internacional de lombo com/sem crosta | Gradiente centro-superfície, retração, NaCl e fluxos de secagem | Crosta de superfície = interior seguro |
| **F03 Salame fermentado** | Degenhardt et al. (2021), culturas starter ([Ciência Animal Brasileira, 2019](https://www.scielo.br/j/cab/a/4dR3rZYwGTPzxT6H3BnHJGj/?lang=pt)) e dissertação UTFPR (2022) | pH ao longo da fermentação, aw, diâmetro, agentes de cura e ecologia bacteriana | Dias e perda de peso = pH e aw |
| **F04 Cozidos/refrigerados** | Orientações USDA-FSIS (2023), comparador metodológico | Validar separadamente letalidade, estabilização e resfriamento | Massa como prova de cozimento |
| **F05 Aves** | Revisão por perigos do processamento térmico e seco | Consumo cru ou requer cocção e temperatura interna são decisões específicas | Aparência seca = consumo seguro |
| **F06 Ovina/manta regional** | **Pedrosa et al. (2009)**, [Embrapa/Simpósio](https://ainfo.cnptia.embrapa.br/digital/bitstream/CPATSA-2010/42059/1/OPB2620.pdf) | **aw 0,974 ± 0,001; pH 6,58 ± 0,171** (3 restaurantes de Petrolina); os autores a classificaram como perecível | Salga/secagem = estabilidade ambiente |
| **F07 Defumados** | Degenhardt et al. (2021), relação com 12A.05 | Fumaça e perda hídrica não são letalidade; acompanhar HAPs e perigos se aplicável | Odor ou cor defumada = inocuidade |
| **F08 Frescos que exigem cocção** | FSIS (2023), somente enquadramento de riscos | Armazenamento, classificação e cocção própria | Produto cru com menor massa = maturado |

**Limiar de qualquer natureza:** não estabelecer para todos os produtos, inclusive valores de pH, NaCl, aw, umidade, RH, tempo ou temperatura. Estudos estrangeiros são úteis à identificação de mecanismos, mas não à transposição automática de norma/receita (USDA-FSIS, 2023; Sabadini et al., 2001; Degenhardt et al., 2021).

## 3. Estudos brasileiros adicionais e ressalvas

- **Pedrosa et al. (2009), manta ovina:** média de aw=0,974 ± 0,001 e pH=6,58 ± 0,171; origem em três restaurantes do Bodódromo, Petrolina, PE. O texto original conclui que a manta observada é perecível e que a conservação pelo frio deve integrar a preservação; três restaurantes não permitem generalização a toda manta ovina brasileira.
- **Copa suína (SciELO, 2020):** tratamentos de substituição parcial de NaCl por KCl/CaCl₂ demonstram que composição salina e retração se relacionam a aw e resistência à transferência de massa. A substituição iônica não constitui certificação de segurança nem autorização de formulação.
- **Salame com culturas starter (Ciência Animal Brasileira, 2019):** documenta evolução de pH, aw e umidade sob fermentação controlada. Não transferir a curva a fermentação espontânea ou formulações sem agentes de cura.
- **UTFPR (2022), salame italiano:** o resumo relata aproximadamente 38,66% de perda de massa e 35,02% de umidade final. **Estes números são observações de pesquisa, não metas de liberação**. Texto integral não conferido nesta rodada.
- **Lombo seco-curado com e sem crosta, referência internacional:** o estudo compara perfis de aw, conteúdo de água e textura e fundamenta a necessidade de olhar **periferia e núcleo** quando se suspeita de ressecamento superficial; não fornece regra geral de segurança.

## 4. Plano de instrumentação viável, sem laboratório fictício

| Camada | Registros | Estado que pode ser mostrado |
|---|---|---|
| **Acessível** | Massa, hora, temperatura e UR ambientais, geometria e observações visuais | Histórico e gráficos descritivos, sem inferir aw ou consumo seguro |
| **Condicional por perigo/processo** | aw medida, pH medido, NaCl/umidade analíticos, temperatura interna, microbiologia | Resultado acompanhado de método, localização da amostra, instrumento, data, limites e evidência |
| **Não permitido inferir** | aw do centro por perda de massa, WPS por dose original de sal, ausência de patógenos por aparência ou validade por uma única variável | Bloqueio explícito: **não verificado** |

A barreira de secagem deve considerar resistência interna à difusão, resistência superficial à evaporação, heterogeneidade do centro e sal, temperatura e UR, não apenas o gráfico de peso. **Endurecimento superficial (*case hardening*)** não implica distribuição interior homogênea (estudo de lombo; revisão FAO). Uma medição agregada de aw de um produto não garante que todos os pontos tenham igual aw se a amostragem não for representativa.

## 5. Gatilhos documentais e cronograma

O artefato registra **oito famílias de processo, nove grupos de instrumentos/medições, oito fontes e duas observações brasileiras quantitativas**, todos sujeitos a guardas negativos (`scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`). Nenhuma modificação em receitas, insumos aprovados, classificações de pronto para consumo ou `main`.

Próxima etapa **12A.07.03**: especificação de acompanhamento documental acessível — esquema dos eventos de pesagem e de ambiente, ausências explícitas de pH/aw, lógica de apresentação do histórico e testes que assegurem que nenhum campo de segurança seja calculado ou sugerido a partir de indicadores indiretos.

# AUDITORIA 12A.05.02C — Brasil: fontes científicas, Tabelas recuperadas e cautela de independência

**Corte:** 01/12/2026. **HEAD inicial:** `188ac77e177fe39b9897f4883afc9b45c45901ea`. Documento científico não operacional. Dados: `data/research/smoking-brazil-evidence-12a05.json`.

## 1. Adendo brasileiro incorporado

Foi feita busca ampliada por pesquisas brasileiras e fontes técnico-científicas, identificando **15 registros bibliográficos** de diferentes tipos (estudos primários, teses, trabalho de congresso, revisões e manual). O inventário **não é uma revisão sistemática exaustiva** de toda a pesquisa produzida no Brasil, nem pressupõe que todas as teses possuam amostras independentes. Os trabalhos do núcleo USP/ESALQ e da tese de Merlo e do núcleo USP/Silva estão agrupados por provável coorte/projeto para evitar falsa multiplicação amostral.

| Núcleo/obra | Objeto | Status |
|---|---|---|
| Merlo (USP, 2020) e grupo ESALQ | Bacon, HAP4 por espécie, fenóis, TBARS e estabilidade de oxidação | **Tese integral disponível no Projeto, Tabela 4 conferida visualmente** |
| Merlo et al. (ICOMST, 2018) | Bacon com acácia e fumaça líquida | Tabela 1 do trabalho original conferida |
| Merlo et al. (2020), Meat Science | Bacon, eucalipto/acácia; VOC e armazenamento | Resumo PubMed e tese cap. 3 |
| Saldaña e colaboradores (2018–2019) | Madeira brasileira, análise descritiva, Napping, aromas e consumidores | Pesquisa primária; experimentos relacionados, não novas amostras independentes presumidas |
| Silva (USP, 2023) e Silva et al. (2024) | HAP em carne/embutidos e 205 produtos de mercado | Texto USP e artigo integral HTML; possível sobreposição |
| Schwert et al. (2020) | Linguiça calabresa, fumaça líquida e BaP | Texto integral ainda não conferido |
| Mozaner et al. (2019), Sampaio et al. (2021), revisão de 2025 | Revisões de perigos, métodos e lacunas brasileiras | **Revisões, não ensaios adicionais** |
| Embrapa | Tecnologia de defumação e tratamento da fumaça | Manual técnico, não validação individual |

## 2. Tese brasileira com Tabela 4 efetivamente conferida

Fonte: Merlo (2020), *News insights for smoked bacon with different woods from chemical and sensory perspectives*, tese USP/ESALQ, **p. 37 no PDF fornecido pelo usuário, p. impressa 33, Tabela 4**. Conferência realizada no texto e na imagem da página do próprio documento.

| Amostra de bacon | BaA | BaP | Criseno | BbF | HAP4 publicado |
|---|---:|---:|---:|---:|---:|
| Acacia mearnsii | 0,10 | ND | ND | ND | **0,10** |
| Acacia mangium | 0,10 | ND | 0,10 | ND | **0,20** |
| Mimosa scabrella | 0,60 | ND | 0,50 | ND | **1,10** |
| Eucalyptus (sem resolução taxonômica pela tabela) | 0,17 ± 0,09 | ND | 0,10 | ND | **0,27** |
| Comercial | 0,10 | 0,10 | 1,17 ± 0,19 | 0,10 | **1,47** |

*Concentrações em µg/kg; valores não acompanhados de DP são os impressos na fonte com DP zero; ND = não detectado (preservado como nulo em JSON). HAP4 é o valor reportado pela autora, não substituição numérica de ND por zero.*

**Novos candidatos para estudos de madeira no projeto:** *Acacia mangium* (W23) e *Mimosa scabrella* (W24, bracatinga), que ampliam o levantamento inicial de 22 para **24 candidatos**. O tratamento comercial é controle de comparação, **não madeira identificada**. Os cinco valores não podem ser utilizados como limite de inocuidade, promessa de ausência de HAPs ou validação de método caseiro.

## 3. Congresso brasileiro, não misturar ensaios

Merlo et al. (ICOMST, 2018), artigo curto [PDF do congresso](https://digicomst.ie/wp-content/uploads/2020/05/2018_02_10-1.pdf), **Tabela 1**, reportaram HAP4 1,89 ± 0,12 µg/kg (*Acacia mearnsii*) e 1,63 ± 0,14 µg/kg (fumaça líquida), com controle inferior a 0,1 µg/kg; não são amostras automaticamente comparáveis aos 0,10 µg/kg da Tabela 4 da tese de 2020. Diferença metodológica de estudo/lote deve ser esclarecida antes de usar razões ou inferência causal.

## 4. Contexto de mercado brasileiro

Silva et al. (2024), [DOI 10.1186/s43014-024-00253-5](https://doi.org/10.1186/s43014-024-00253-5), reportaram **205 produtos brasileiros** em dez categorias, **3 amostras** com BaP e **18 amostras** com HAP4 acima dos critérios europeus usados como comparador pelos autores; HAP4 chegou a **48,98 µg/kg**. Estes valores não se tornam limites brasileiros; o estudo de mercado não fornece relação causal por espécie de madeira. O artigo e a tese USP de 2023 podem compartilhar amostras, portanto não somar n.

## 5. Retificação sobre material suplementar estrangeiro

Os arquivos do projeto intitulados `acs.jafc.0c04116.pdf`, `acs.jafc.0c04116-1.pdf`, `acs.jafc.0c04116-2.pdf`, `acs.jafc.0c04116-3.pdf` são cópias do **artigo principal de sete páginas** (Racovita et al., 2020), que **faz referência** às tabelas S1–S6. **Isso não equivale a localizar as seis tabelas suplementares de fato**. Os números previamente registrados como S1 na 12A.05.02A foram preservados para auditoria, porém marcados `quarantined_unconfirmed_against_supplied_original_supporting_information`, sem utilizá-los como resultado primário definitivamente conferido. A Tabela 4 **brasileira** da tese de Merlo, por outro lado, foi conferida e incluída com fonte, página e analitos.

## 6. Conclusão

A primeira rodada de incorporação científica brasileira está documentada, com **15 referências categorizadas**, cinco linhas experimentais de tese, três comparadores de congresso e revisão crítica de independência amostral. Segue a etapa **12A.05.02D** para busca complementar de artigos e suplementares, e a 12A.05.03 para auditoria jurídica brasileira. Nenhum parâmetro de defumação, espécie de lenha ou prazo foi liberado; `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`.

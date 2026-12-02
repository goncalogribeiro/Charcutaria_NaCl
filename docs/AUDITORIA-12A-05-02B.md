# AUDITORIA 12A.05.02B — Estudos de fumaça, atribuição bibliográfica e descritores

**Data de corte:** 01/12/2026. **Baseline GitHub:** `276d6d72e9f9a52fed93f937612edc17de07aefa`. **Natureza:** comparação científica documental; nenhum procedimento, madeira, tempo ou temperatura está aprovado. Dados rastreáveis: `data/research/smoking-studies-evidence-12a05.json`.

## 1. Retificação bibliográfica e controle de duplicidades

**Correção necessária no inventário 12A.05.01:** o trabalho sobre **madeiras e misturas de especiarias** identificado pelo PMID 23561196 foi publicado por **Hitzel et al. (2013)**, DOI [10.1016/j.foodchem.2013.02.011](https://doi.org/10.1016/j.foodchem.2013.02.011). Não deve ser atribuído a Pöhlmann et al. como primeiro autor. Já o artigo de **Pöhlmann et al. (2013)**, DOI [10.1016/j.foodcont.2012.09.030](https://doi.org/10.1016/j.foodcont.2012.09.030), é **sobre envoltórios e gordura** em salsichas Frankfurt, não o experimento das madeiras. O estudo **Hitzel et al. (2012)**, DOI [10.5539/jfr.v1n2p45](https://doi.org/10.5539/jfr.v1n2p45), trata defumação fria e parâmetros de geração. Os registros antigos permanecem como trilha, sem reatribuição retrospectiva de medidas indevida.

## 2. Comparação crítica por desenho de pesquisa

| Estudo | Matriz | Variáveis | Desfechos e escopo |
|---|---|---|---|
| Racovita et al. (2020) | Linguiça suína defumada diretamente | Madeira, duração, temperatura de câmara | BaP, BaA, criseno, BbF e HAP4; tabela S1 estruturada em 02A |
| Hitzel et al. (2013) | Frankfurt e minissalame | Carvalho, álamo, hickory, coníferas, amieiro, faia e misturas de especiarias | 15+1 HAP e cinco fenóis; 51 experimentos, resumo |
| Hitzel et al. (2012) | Minissalame defumado a frio | Umidade do combustível, fluxo e fumaça | HAP/fenóis; não valida letalidade fria |
| Pöhlmann et al. (2013) | Frankfurt | Envoltório e teor de gordura | BaP/fenóis variam com a superfície e matriz |
| Pöhlmann et al. (2012) | Frankfurt com fumaça incandescente | Umidade de cavacos, densidade de fumaça, ventilação | Efeitos de equipamento não são propriedades intrínsecas da madeira |
| Pöhlmann et al. (2013), métodos de geração | Frankfurt | Tecnologia de geração de fumaça | 15+1 HAP e cinco fenóis; 63 experimentos citados em resumo |
| Merlo et al. (2020) | Bacon brasileiro | *Eucalyptus citriodora* e *Acacia mearnsii* | Compostos voláteis, indicadores de oxidação e microbiologia observada; não HAP4 aprovado |

**Resultado quantitativo particular:** Hitzel et al. (2013) reportam que álamo e hickory apresentaram concentração de HAPs **35–55% menor que faia nas condições experimentais**, e não confirmaram agravamento generalizado para coníferas naquele arranjo. Isso não autoriza declarar pinus/abeto seguros, nem normalizar parâmetros entre trabalhos. Racovita et al. (2020) encontraram resultados diferentes entre tipos de madeira nas suas linguiças suínas, mas não há evidência suficiente de que a espécie isolada explique todas as divergências (Hitzel et al., 2013; Racovita et al., 2020).

## 3. Descritores em linguagem sensorial comum

Base: [Sensory Characteristics of Various Concentrations of Phenolic Compounds Potentially Associated with Smoked Aroma in Foods (2018)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6017423/) e [estrutura/limiares olfativos dos derivados do guaiacol (2017)](https://pubmed.ncbi.nlm.nih.gov/28490144/).

| Molécula | Descritores comuns **observados em literatura** | Advertência |
|---|---|---|
| Guaiacol | Defumado, fenólico, similar a presunto defumado em certos ensaios | Odorante isolado não determina aroma total |
| 4-metilguaiacol | Defumado, amadeirado, por vezes especiado | Concentração e mistura alteram percepção |
| Siringol | Defumado, amadeirado | Intensidade dependente da concentração |
| Eugenol | Cravo, especiado, notas defumadas conforme contexto | Cravo aromático não implica madeira de cravo ou adição de especiaria |
| trans-isoeugenol | Especiado, cravo e possíveis notas defumadas | Composição e concentração específica não quantificadas no projeto |

**Nota metodológica:** não há conversão direta de mg/kg de fenóis para pontuação sensorial ou intensidade do aroma de uma madeira. O perfil hedônico da carne é função de odorantes, matriz, concentração, limiares e interações (estudo sensorial, 2018). HAP4 é uma medida química de perigo, não de qualidade sensorial.

## 4. Cobertura dos 22 candidatos

Todos os 22 IDs do inventário 12A.05.01 estão cobertos por `woodEvidenceCoverage[]`, preservando os grupos *comparação de HAP*, *bacon brasileiro* e *triagem não demonstrada*. Evidência de um ensaio de HAP em linguiça não implica concentração conhecida para bacon, ave ou músculo inteiro. Nenhum candidato foi promovido e a cobertura de todos os nomes não foi confundida com a existência de evidência experimental para cada um.

## 5. Limitações e pendências documentais

**S2–S6 de Racovita (2020) não foram recuperadas/inspecionadas integralmente nesta rodada**, embora o artigo indexado indique sua existência. Não se criam novas médias, modelos de deposição ou tempos a partir de extrapolação. A página integral ACS e a publicação Elsevier estiveram bloqueadas para leitura direta nesta consulta; metadados e resumos PubMed e artigo HTML sensorial foram verificáveis. Logo, resultados dependentes de tabelas integrais permanecem classificados como não conferidos.

A etapa seguinte **12A.05.02C** deve prosseguir a busca das tabelas suplementares e inspeção do método, bem como completar a revisão causal por madeira, geração, carne e equipamento. A auditoria legal brasileira específica segue na **12A.05.03**. Todos os controles `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false` permanecem em vigor.

## Errata bibliográfica de DOI (01/12/2026)
Após conferir a página PubMed PMID 21764224, o DOI correto do estudo de Pöhlmann et al. (2012) sobre `glow smoke` é **10.1016/j.meatsci.2011.06.024** (não o identificador digitado no primeiro registro de 12A.05.02B). O DOI do estudo dos métodos de geração de fumaça, Pöhlmann et al. (2013), é **10.1016/j.foodcont.2013.05.005**, conforme a página da editora. Metadados corrigidos na mesma fonte estruturada.

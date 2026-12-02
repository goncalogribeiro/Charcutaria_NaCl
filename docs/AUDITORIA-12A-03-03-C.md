# AUDITORIA 12A.03.03-C — Métodos sensoriais brasileiros reabertos em fontes primárias

Data **02/12/2026** · baseline `946fdefd598b5a1651a6e875ee283eedb6f83ee6` · PR #2 Draft · CI inicial **#656 e #657 `success`**, incluindo static e browser.

## Reabertura de estudos
### Busatta et al. (2007), DOI 10.1590/S1517-83822007000400006
Texto integral SciELO: https://www.scielo.br/j/bjm/a/4ydfrHj4y5hZFrDQnFCHq8n/?format=html&lang=en .
Na seção *Sensory analysis*, 30 estudantes de pós-graduação fizeram avaliação global por **diferença em relação ao controle**, escala estruturada de 9 pontos: 1 extremamente pior, 5 igual, 9 extremamente melhor. ANOVA/Dunnett. Na Tabela 5, a menor concentração investigada de óleo essencial de orégano não diferiu significativamente do controle. A pesquisa da linguiça fresca com bactérias aeróbias/E. coli foi separada do ensaio sensorial e **não** constitui desafio contra *C. botulinum*, validação de cura seca ou autorização de óleo essencial de orégano para receitas.

### Kawski et al. (2017), DOI 10.1590/0103-8478cr20151510
Texto integral SciELO: https://www.scielo.br/j/cr/a/7VGfdcrw44mvr7DNYvXHRRQ/?lang=en .
Métodos: **quatro lotes por tratamento**; **30 provadores por lote** com preferência ordenada e comparação múltipla de cor/aparência, odor, sabor, textura e conjunto. Tempos de avaliação sensorial: 12, 18, 24 e 30 dias; comparação qui-quadrado para preferências por tempo. Aos 30 dias não foram observadas diferenças estatisticamente significativas em odor/sabor/conjunto dos atributos. **Nenhum dos tratamentos testa NaCl como único agente de cura:** controle usa sal de cura, extrato de alecrim usa sal de cura reduzido e alecrim+aipo utiliza ingredientes comerciais com nitrato/nitrito de origem vegetal. O estudo de preferência ordenada **não** mede ADQ e não valida inocuidade.

### Matos Junior et al. (2015), DOI 10.1590/1981-6723.5615
Texto integral SciELO: https://www.scielo.br/j/bjft/a/Yqn5HbrtK7zSVwFfQH85Vhw/?lang=pt .
**Sessenta avaliadores não treinados** em aceitação de sabor, textura, cor, aroma e global. Tratamentos: vitamina C livre, vitamina C encapsulada e controle. A avaliação de alho seco e cebola **não foi isolada experimentalmente**; os autores não obtiveram diferenças significativas em características sensoriais entre os tratamentos de vitamina C. Não extrapolar para compatibilidade de alho-cebola em charcutaria maturada.

## Critérios metodológicos
| Desfecho | Interpretação admissível | Inferência proibida |
|---|---|---|
| Diferença do controle, 9 pontos, graduandos | Semelhança/alteração em relação à referência | Hedônica absoluta de consumidores |
| Ordenação da preferência por 30 provadores | Preferência relativa entre formulações oferecidas | Intensidade aromática objetiva e segurança de cura |
| Aceitação por 60 não treinados | Aceitação contextual de salsicha de frango | Efeito causal isolado de alho ou cebola |

Base metodológica: **ISO 13299:2016**, perfil descritivo; **ISO 11136:2014**, teste hedônico; conferir escopo real do método antes de classificar. Não são normas brasileiras de cura.

## Balanço
**12 de 38** fichas têm separação de desfechos documentada; **26** continuam pendentes. Destas 12, três foram reabertas diretamente nesta rodada. Não alegar que as outras nove foram reabertas hoje: permanecem com os níveis de leitura previamente identificados.

**Gates:** `sourceSpecificSensoryReviewComplete=false` em todos os 38 registros, e comparações quantitativas, harmonizações, doses e segurança permanecem sem aprovação. Não foi alterada `main`, o catálogo operacional ou a classificação C0–C4.

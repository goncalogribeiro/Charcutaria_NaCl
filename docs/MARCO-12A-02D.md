# MARCO — 12A.02D: fontes vegetais e cura indireta

**Data:** 01/12/2026. **Predecessor:** 12A.02C.01–03 (primeira rodada documental). **Baseline inicial:** `64ba3c9cdbce207bb8284be4f71789da1f16900a`. A taxonomia original P34–P50 é preservada: **C0 indeterminado, C1 NaCl exclusivo, C2 cura convencional, C3 vegetal indireta, C4 outras barreiras**. A divergência anterior em 02C.03 foi corrigida.

## Critério de investigação
Pesquisar **todas as fontes candidatas relevantes antes de recomendar ou implantar qualquer uma**. Diferenciar espécie, variedade, órgão, genótipo, fertilização nitrogenada, luminosidade, estação, pós-colheita, secagem/concentração, pré-conversão microbiana e composição do lote. Cor, sabor e residual não bastam para provar controle de *C. botulinum*, de outros patógenos nem toxicologia. Não há equivalência automática de vegetal ao aditivo autorizado na legislação brasileira.

## Cronograma documental
| Etapa | Entrega | Estado |
|---|---|---|
| [12A.02D.01](AUDITORIA-12A-02D-01.md) | Triagem de 31 espécies/táxons, 7 variáveis e proveniência | Primeira rodada registrada |
| [12A.02D.02](AUDITORIA-12A-02D-02.md) | Estudos primários com dados analíticos de extratos, pós e carnes, mais regras de comparabilidade | Primeira rodada documentada; sem validação ou receita |
| [12A.02D.03](AUDITORIA-12A-02D-03.md) | Enquadramento brasileiro de extratos, minuta 2025, evidências microbiológicas e N-nitrosos | Primeira rodada documental concluída, sem autorização |
| 12A.06 | Processos tecnológicos por perigo, peça e finalidade de consumo | Posterior, sem formulação prévia |

**Regras negativas:** `safetyValidation=false`, `scienceValidated=false`, `legalApproval=false`, `operationalUse=false`; nenhuma dosagem, aw, pH, tempo, temperatura, concentração de nitrito ou prazo de validade foi criado. Não tocar receitas, catálogos, `src/*`, `sw.js`, `main` ou PR #2 (mantido Draft).


### Incremento 12A.02D.02 — evidência experimental e metrologia (01/12/2026)
Adicionados [AUDITORIA-12A-02D-02.md](AUDITORIA-12A-02D-02.md) e `data/research/vegetable-nitrate-evidence-12a02d.json` com 12 fontes e 7 contextos de estudo e 8 bloqueios de comparação indevida. Teores são atribuídos ao **extrato/pó experimental**, nunca ao tecido fresco ou à dose de carne. Separados dados sensoriais/oxidativos de comprovação antibotulínica; estudos incompletos marcados como acesso parcial. **Próximo 12A.02D.03**, legalidade e síntese de risco.


### Incremento 12A.02D.03 — risco microbiológico/toxicológico e enquadramento Anvisa (01/12/2026)
Criados [AUDITORIA-12A-02D-03.md](AUDITORIA-12A-02D-03.md) e `data/research/vegetable-curing-regulatory-risk-12a02d.json` com 14 fontes, 7 achados jurídicos, 7 perigos, 7 cenários e 8 verificações. A **minuta de guia Anvisa 2025 sobre extratos vegetais não foi promovida a norma vinculante**: fundamenta apenas perguntas de enquadramento por função e processamento; publicação final não comprovada. Pendente confirmação de autorização por ingrediente e RTIQ. **Primeira rodada de 12A.02D.01–03 concluída, sem liberação**; sequência dirigida a 12A.06.

# MARCO — 12A.07 Maturação, cinética de secagem e monitoramento

**Iniciado em:** 01/12/2026. **Baseline:** `07e57930d3c67f2cb8cb007736a8e522af665da6`. Branch `research/base-cientifica-v1.1`; PR #2 aberto como Draft. Respeita P33–P60, sem receitas, sem aprovações e sem alteração de catálogo operacional.

| Etapa | Escopo | Estado |
|---|---|---|
| [12A.07.01](AUDITORIA-12A-07-01.md) | Base de transferência de massa, NaCl, aw, RH, case hardening e indicadores mensuráveis; artigos Brasil/SC | **Primeira rodada documental registrada** |
| 12A.07.02 | Evidência por família de processo, auditoria de instrumentos, desigualdade núcleo/periferia e limitação dos modelos | Pendente |
| 12A.07.03 | Especificação de acompanhamento não operacional, registro de dados e critérios de não inferência | Pendente |
| 12A.03 | Harmonização carnes-especiarias | Posterior |
| 12A.04 | Formulações/receitas | Bloqueada até gates pertinentes |

Referências e dados: `data/research/maturation-drying-12a07.json`. Nenhuma métrica operacional de aw, sal na fase aquosa ou estabilidade derivada de massa. A matriz `gates[]` não é regra automatizada de aprovação do produto. Estudo brasileiro de SC com 13 locais, 12 registros textuais transcritos sem criar o 13º; reconstruir na 12A.07.02 somente após inspeção da fonte. Preservar resultados como **corte transversal**, não curvas.

### 12A.07.02 — Comparação por famílias e retificação do estudo catarinense (01/12/2026)
Registrada [AUDITORIA-12A-07-02.md](AUDITORIA-12A-07-02.md), dados em `data/research/maturation-family-gates-12a07.json`: oito famílias F01–F08, nove classes de medição, oito referências, e a **Tabela 1 de Degenhardt et al. (2021) completa (13/13)** pela adição de L13 na 12A.07.01. Manta ovina de Pedrosa et al. (2009), pesquisa brasileira, demonstra aw alta em amostras e necessidade de frio. Não são metas de processo nem prova de estabilidade. Próxima **12A.07.03**: especificação de monitoramento sem inferência de segurança.

### 12A.07.03 — Modelo documental de registro (01/12/2026)
Registrados [AUDITORIA-12A-07-03.md](AUDITORIA-12A-07-03.md) e `data/research/maturation-monitoring-spec-12a07.json` com entidades lote, evento e medição, regras de qualificação de dados ausentes, seis estados descritivos e dez campos computados proibidos. Não existem interface de monitoramento, algoritmo de secagem, limiares universais ou liberação de produto. Primeira versão de **especificação** concluída; eventual 12A.07.04 depende de revisão técnica e preservação dos gates. A pesquisa de 12A.03 poderá continuar apenas documentalmente.

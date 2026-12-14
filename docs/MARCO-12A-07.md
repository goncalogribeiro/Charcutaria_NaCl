# MARCO — 12A.07 Maturação, cinética de secagem e monitoramento

**Iniciado em:** 01/12/2026. **Baseline:** `07e57930d3c67f2cb8cb007736a8e522af665da6`. Branch `research/base-cientifica-v1.1`; PR #2 aberto como Draft. Respeita P33–P60, sem receitas, sem aprovações e sem alteração de catálogo operacional.

| Etapa | Escopo | Estado |
|---|---|---|
| [12A.07.01](AUDITORIA-12A-07-01.md) | Base de transferência de massa, NaCl, aw, RH, case hardening e indicadores mensuráveis; artigos Brasil/SC | **Primeira rodada documental registrada** |
| 12A.07.02 | Evidência por família de processo, auditoria de instrumentos, desigualdade núcleo/periferia e limitação dos modelos | Rodada documental registrada |
| 12A.07.03 | Especificação de acompanhamento não operacional, registro de dados e critérios de não inferência | Rodada documental registrada |
| 12A.07.04–08 | Protótipo isolado e auditorias | CI aprovada; não operacional |
| 12A.03 | Harmonização carnes-especiarias | Próxima frente documental |
| 12A.04 | Formulações/receitas | Bloqueada até gates pertinentes |

Referências e dados: `data/research/maturation-drying-12a07.json`. Nenhuma métrica operacional de aw, sal na fase aquosa ou estabilidade derivada de massa. A matriz `gates[]` não é regra automatizada de aprovação do produto. Estudo brasileiro de SC com 13 locais: 13/13 registros após retificação na 12A.07.02. Preservar resultados como **corte transversal**, não curvas.

### 12A.07.02 — Comparação por famílias e retificação do estudo catarinense (01/12/2026)
Registrada [AUDITORIA-12A-07-02.md](AUDITORIA-12A-07-02.md), dados em `data/research/maturation-family-gates-12a07.json`: oito famílias F01–F08, nove classes de medição, oito referências, e a **Tabela 1 de Degenhardt et al. (2021) completa (13/13)** pela adição de L13 na 12A.07.01. Manta ovina de Pedrosa et al. (2009), pesquisa brasileira, demonstra aw alta em amostras e necessidade de frio. Não são metas de processo nem prova de estabilidade. Próxima **12A.07.03**: especificação de monitoramento sem inferência de segurança.

### 12A.07.03 — Modelo documental de registro (01/12/2026)
Registrados [AUDITORIA-12A-07-03.md](AUDITORIA-12A-07-03.md) e `data/research/maturation-monitoring-spec-12a07.json` com entidades lote, evento e medição, regras de qualificação de dados ausentes, seis estados descritivos e dez campos computados proibidos. Não existem interface de monitoramento, algoritmo de secagem, limiares universais ou liberação de produto. Primeira versão de **especificação** concluída; eventual 12A.07.04 depende de revisão técnica e preservação dos gates. A pesquisa de 12A.03 poderá continuar apenas documentalmente.

### 12A.07.04 — Protótipo demonstrativo isolado (01/12/2026)
[Auditoria técnica](AUDITORIA-12A-07-04.md) e [protótipo HTML](../prototypes/maturation-12a07.html): recurso **não integrado** à aplicação principal, sem armazenamento de dados e sem aprovação sanitária, destinado à visualização descritiva de pesagens hipotéticas. Novo módulo `src/maturation-prototype-12a07.js`, testes `tests/check-maturation-prototype.cjs` e contrato `data/research/maturation-prototype-12a07.json`. Próximo gate **12A.07.05**: revisar semântica, acessibilidade, comportamento de campos ausentes e ausência de inferência antes de pensar em integração. Branch `main` e PR Draft preservados.

### 12A.07.05 — Auditoria de rastreabilidade e acessibilidade (01/12/2026)
Registrada [AUDITORIA-12A-07-05.md](AUDITORIA-12A-07-05.md) e `data/research/maturation-prototype-audit-12a07.json`: seis problemas de rastreabilidade, ordenação temporal, valores inválidos, qualificadores analíticos, rótulos e avisos corrigidos **somente no protótipo isolado**. Ampliados testes unitários e negativos. Não houve integração, persistência, implantação de funcionalidade no `index.html`, nem autorização de uso em alimentos. Revisão por leitor de tela real e por identificação de peça permanece pendente.

### 12A.07.06 — Rastreabilidade por peça (01/12/2026)
Após aprovação dos workflows #590 e #591 da correção do pH, foi identificado risco de combinação indevida de pesagens de peças diferentes do mesmo lote. A [AUDITORIA-12A-07-06.md](AUDITORIA-12A-07-06.md) documenta a exigência de `pieceId`, dados rastreáveis de massa inicial e coerência temporal, com testes negativos. O protótipo permanece isolado, sem armazenamento, sem integração em `index.html`, sem parâmetros de maturação aprovados e sem classificação de inocuidade.

### 12A.07.07 — Reconciliação de duplicidades temporais (01/12/2026)
Aprovados #592/#593. Registrada [AUDITORIA-12A-07-07.md](AUDITORIA-12A-07-07.md), com rejeição de pesagens duplicadas no mesmo instante absoluto (mesmo que horários estejam em fusos distintos) e rejeição de dados que contradizem a massa inicial; testes de regressão em `tests/check-maturation-prototype.cjs`. Protótipo isolado, sem persistência, integração ou aprovação de segurança alimentar.

### 12A.07.08 — Calendário real e posição de amostragem (01/12/2026)
Os workflows #594/#595 passaram. [AUDITORIA-12A-07-08.md](AUDITORIA-12A-07-08.md): corrigida a aceitação de datas calendáricas impossíveis e restringidos dados de aw, pH, umidade, NaCl, WPS e temperatura central sem posição de amostra. Mantidas rejeição de duplicidade de pesagem, identidade por peça e ausência de inferência sanitária. Protótipo permanece isolado.

## Transição 12A.07 → 12A.03
CI #596/#597 aprovada no HEAD técnico 329e78869fd45f5ae17297c9b1dd878b36ea10e2. Protótipo congelado como demonstrativo não operacional, com limitações preservadas. Ver [novo marco de transição](MARCO-TRANSICAO-12A-07-12A-03-2026-12-01.md).

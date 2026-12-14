# MARCO — 12A.06: processos tecnológicos e tecnologia de barreiras

**Abertura:** 01/12/2026. **Precedentes:** 12A.02E.01–07, 12A.02C.01–03 e 12A.02D.01–03 (primeiras rodadas documentais). **Baseline:** `9c5f3e0b57711c7a7bd36713c3c4c712fa970a41`. Preserva P33 e P34–P60, SSOT, 29 produtos legados e 13 candidatos.

## Escopo
Estruturar processos de charcutaria **antes de formulações**, por espécie, geometria, método, identidade legal, perigos, finalidade de consumo, parâmetros observáveis e evidência necessária. Não editar receitas, dosagens, limites, tabelas de produto ou código operacional. Método multibarreiras, sem confundir letalidade, estabilização de resfriamento e estabilidade de armazenamento.

## Sequência
| Etapa | Entrega | Estado |
|---|---|---|
| [12A.06.01](AUDITORIA-12A-06-01.md) | 16 operações, 8 famílias, 10 gates por perigo e etapa | Primeira rodada documental concluída |
| [12A.06.02](AUDITORIA-12A-06-02.md) | Comparabilidade de oito módulos, nove instrumentos e oito bloqueios de inferência | Primeira rodada documental concluída, sem liberação |
| [12A.06.03](AUDITORIA-12A-06-03.md) | Vínculo documental de 29 históricos e 13 candidatos a F01–F08 e oito prioridades bloqueantes | Primeira rodada documental concluída, sem liberação |
| 12A.05 | Madeiras, fumaça, HAPs e processos de defumação | Posterior, sem receitas |
| 12A.07 | Maturação, transferência de massa e gradientes | Posterior, sem modelos automáticos de segurança |

**Regras negativas:** `safetyValidation=false`, `scienceValidated=false`, `legalApproval=false`, `operationalUse=false`; campos quantitativos por validar `null`. Toda norma estrangeira é referência científica, não norma brasileira. PR #2 permanece draft e main não é afetada.


### Incremento 12A.06.02 — método e monitoramento proporcional (01/12/2026)
Adicionados [AUDITORIA-12A-06-02.md](AUDITORIA-12A-06-02.md) e `data/research/meat-process-technology-12a06.json`: 9 fontes, 8 módulos, 9 instrumentos e 8 bloqueios. Diferencia medidas de rotina de validação sanitária, sal de formulação versus sal na fase aquosa, cinética de secagem e letalidade versus estabilização; sem receita ou parâmetros. Próximo gate: **12A.06.03**, rastreabilidade por variante.


### Incremento 12A.06.03 — rastreabilidade do catálogo (01/12/2026)
Criados [AUDITORIA-12A-06-03.md](AUDITORIA-12A-06-03.md) e `data/research/meat-process-traceability-12a06.json`. Reconciliação por leitura do catálogo real: 29 produtos com IDs originais, 13 candidatos não selecionados indexados sem criar produto, 16 matérias-primas, quatro grupos, oito famílias e oito prioridades. Associações são **hipóteses documentais**, não confirmação tecnológica nem liberação de RTE/NaCl/qualquer dose. A primeira rodada 12A.06.01–03 encerra-se documentalmente, abrindo **12A.05.01 — madeiras, fumaça e perigos**.

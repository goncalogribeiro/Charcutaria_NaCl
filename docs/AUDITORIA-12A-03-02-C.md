# AUDITORIA 12A.03.02-C — Cobertura dos 37 condimentos e fontes brasileiras de matriz direta

Baseline `97e01770e85a4bc714be78487e991e0a08b802a0`. Pesquisa documental, não indicação de uso.

## Resultado estrutural

Foram cruzadas as 37 entradas `spice` da SSOT `data/catalog/ingredients.js`, os registros existentes de fitoquímica e **14** fontes brasileiras de triagem. O arquivo `data/research/spice-coverage-matrix-12a03.json` contém 37 registros, cada qual com nome, táxon, parte, forma, IDs de fontes, estado de cobertura e *gates* negativos. Todos os ingredientes foram enumerados antes de definir combinações.

| Estado de evidência disponível no cruzamento | Entradas |
|---|---:|
| `gap_not_yet_verified` | 13 |
| `experimental_related_matrix_not_transferable` | 12 |
| `contextual_screening_only` | 1 |
| `chemical_characterization_only` | 11 |

A categoria `experimental_related_matrix_not_transferable` indica apenas que uma fonte experimental estudou aquele ingrediente nomeado, em matriz e/ou forma não equiparável à especiaria cadastrada. **Não há associação sensorial específica aprovada e não há demonstração de sinergia.** A ausência de fontes no cruzamento é `gap_not_yet_verified`, **não prova de inexistência de literatura**.

## Duas leituras integrais brasileiras

1. **Marangoni e Moura (2011), DOI 10.1590/S0101-20612011000100016** — salame italiano, *Coriandrum sativum* (óleo essencial); painel treinado com 12 participantes e ADQ, 12 descritores, análises ANOVA/Tukey/PCA. **Conflito interno de tratamento:** resumo reporta óleo de coentro como T3, enquanto metodologia (seção 2.1) define T2 como coentro e T3 como BHT; resultados (3.3) retomam T2 como coentro. Até esclarecimento editorial, **identificador T2/T3 e dados numéricos desses tratamentos estão em quarentena**. Não interpretar óleo essencial como fruto de coentro ou equivalência de processo. https://new.scielo.br/j/cta/a/WPSRcxFCsKrWwKFP4hGdjVn/?ilang=pt_BR&lang=en
2. **Busatta et al. (2007), DOI 10.1590/S1517-83822007000400006** — linguiça fresca com óleo essencial de *Origanum vulgare*. Avaliação sensorial de diferença do controle, efeito dependente da concentração; o ensaio microbiológico inclui *E. coli* em contexto específico e **não avalia *C. botulinum***. Não aprovar doses, segurança de salames, atividade de água ou processo de secagem por essa fonte. https://new.scielo.br/j/bjm/a/4ydfrHj4y5hZFrDQnFCHq8n/?ilang=pt_BR&lang=en

## Pendências e sequência

A cobertura das **37 entradas** é **estrutural**, não bibliográfica exaustiva. Ainda se requerem fontes brasileiras adicionais por matriz, revisão integral de estudos já selecionados, revisão da taxonomia e da apresentação em cada fonte, escopo internacional complementar, ensaios de intensidade/compatibilidade diretamente atribuíveis e resolução explícita de conflitos. A auditoria não gera receitas nem recomendações; permanecem `scienceValidated`, `safetyValidation`, `legalApproval`, `operationalUse` em `false`; classes C0–C4 e protótipo 12A.07 isolados.

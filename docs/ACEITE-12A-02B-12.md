# Aceite funcional restrito 12A.02B.12 — módulo de carnes

**Data:** 01/12/2026. **Baseline testado:** `19f856dee5bb7aa735b7660444bf8f7f78ff94f2`. Workflows **514** e **515**: ambos `success`; em cada execução, verificações estáticas aprovadas e **37/37 testes de navegador** aprovados (logs Actions). Branch `research/base-cientifica-v1.1`; PR #2 draft e `main` preservada.

## Decisão
**APROVADO COM RESSALVAS PARA FINALIDADE ESTRITAMENTE FUNCIONAL/CADASTRAL**. Integridade de dados, seleção legada, identidade documental, rastreabilidade e testes confirmados. **NÃO APROVADO** para segurança sanitária, fabricação, vida útil, aplicação de sais de cura, validade legal de variantes, divulgação de receitas ou promoção automática de novos candidatos.

## Matriz de verificação
| Critério | Evidência testada | Decisão |
|---|---|---|
| Cadastro histórico: quatro grupos, 16 matérias-primas, 29 produtos | `data/catalog/meats.js`; `tests/check-static.cjs` | Conforme |
| Projeção exata das associações históricas | `actualR` versus `legacyR` verificados por igualdade estrutural | Conforme |
| IDs e paridade dos inventários | `meat-product-identity-12b.json`, `meat-field-selection-12b.json` e fonte cadastral única | Conforme |
| Notas documentais visíveis, corte alterado e modo livre | `src/app.js`, `tests/browser.spec.cjs` e logs de Playwright | Conforme nos limites testados |
| Treze candidatos permanecem em pesquisa | 13 candidatos não promovidos à seleção legada, 4 dossiês prioritários + 9 complementares | Conforme |
| Restrições sanitárias e legais | flags `safetyValidation=false`, `legalApproval=false`, `operationalUse=false` nos registros relevantes | Conforme |
| CI de referência | workflows 514 e 515: static success e browser 37/37 | Conforme |
| Controle de publicação | PR #2 draft, `main` inalterada | Conforme |

## Ressalvas não sanadas pelo aceite funcional
- A cobertura documental de 13/13 candidatos não demonstra validação de 13 processos. Fontes regulatórias, científicas, comerciais e históricas possuem alcances distintos.
- Os 29 produtos históricos continuam com graus desiguais de revisão (`reviewStatus`), inclusive notas parciais e fontes apenas relacionadas.
- Os nomes de cortes e grupos comerciais não comprovam identidade zoológica e anatômica de lotes reais; a correspondência nominal não garante equivalência internacional.
- As receitas e técnicas legadas **não** foram validadas. A seleção na interface não é recomendação de processo, especialmente para produtos com risco de botulismo e outras toxinfecções.
- A nova política P34–P50 admite agentes de cura somente após justificativa técnica e legal por variante. `ingredientCompatibility` é nota documental histórica, não classificação de segurança.
- P51–P60 impedem derivar atividade de água, vida útil, segurança microbiológica ou estabilidade ambiente de massa perdida, aparência, concentração nominal de sal ou médias de estudos.
- Pedrosa et al. (2009) relataram perecibilidade de amostras de manta ovina estudadas; não generalizar estabilidade a todo produto salgado.
- Normas MAPA/Anvisa, limites, especificações e alegações sanitárias exigem consulta vigente por produto, categoria e jurisdição.

## Encerramento e transição
**12A.02B.12:** encerramento funcional com ressalvas; nenhuma fórmula, candidato, dose ou liberação operacional foi promovida.
**12A.02E:** abertura de pesquisa documental dos fundamentos de conservação, atividade de água, transferência de massa e tecnologia de barreiras, conforme [MARCO-12A-02E.md](MARCO-12A-02E.md).

Referências internas: [Marco 12A.02B](MARCO-12A-02B.md), [Auditoria 11-E](AUDITORIA-12A-02B-11-E.md), [Cronograma aprovado e P51–P60](MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md).

**Estado:** software inalterado, cache R53 preservado, sem merge e sem publicação.

# AUDITORIA 12A.07.06 — Vínculo individual da peça e pesagens rastreáveis

**Data:** 01/12/2026. **Baseline:** `e7de91cc1e8e0dc9bbf4dae7cf5ef7dd7b2da479`. **CI anterior #590 e #591:** sucesso. **Escopo:** protótipo isolado e testes; nenhuma integração no aplicativo principal, nenhuma aprovação sanitária.

## Problema corrigido
A versão 12A.07.05 identificava o lote, mas a função `buildReport` não exigia identidade individual da **peça** que forneceu massa inicial e pesagens subsequentes. Assim, duas peças distintas de um mesmo lote poderiam compor artificialmente um percentual de perda, embora o teste gravimétrico estivesse matematicamente correto. Esse erro de linhagem dos dados é relevante em lotes heterogêneos: **perda gravimétrica de uma peça não é perda do lote**. O indicador é meramente descritivo e não informa aw nem inocuidade (Degenhardt et al., 2021; Sabadini et al., 2001).

## Guardas novos

| Critério | Exigência | Comportamento em falha |
|---|---|---|
| Peça | Identificador alfanumérico individual `pieceId` se houver massa inicial | Rejeitar cálculo |
| Massa inicial | Data com fuso, instrumento e método registrados | Rejeitar cálculo |
| Massa corrente | `pieceId` idêntico ao da peça inicial | Rejeitar amostra cruzada |
| Cronologia | Pesagem atual não pode preceder massa inicial nem início declarado do lote | Rejeitar evento contraditório |
| Output | Relatório mostra identificador da peça, sem campos de liberação | Permanecer **não verificado** |

As credenciais instrumentais e datas são declaradas pelo usuário da demonstração. **Não há autenticação, auditoria metrológica, calibração verificada, detecção de substituição de amostra ou ligação com sensores**. A exclusão de valores inválidos não constitui laudo sanitário. A rotina aceita apenas dados fornecidos na própria sessão, sem armazenamento nem interface de produção.

## Integração contínua
A suíte `tests/check-maturation-prototype.cjs` foi ampliada com regressões de identidade cruzada, ausência de instrumento e data inicial e contradições de cronologia. `tests/check-static.cjs` verifica campos presentes, ausência de armazenamento e preservação de gates negativos. Manter PR #2 Draft; não alterar `main` nem publicar como monitoramento operacional.

## Conclusão
Avanço documental de rastreabilidade **por peça**, não de segurança alimentícia. Próxima avaliação deve verificar também correspondência de horário, valores iguais na mesma data e credenciais/posição de amostragem antes de eventual integração. Nenhuma regra de uso de nitrito, maturação ou tempo de secagem é autorizada por essa correção.

# AUDITORIA 12A.07.05 — Revisão crítica e fortalecimento do protótipo isolado

**Data:** 01/12/2026. **Base:** `9303fa6d66d469daf7f5cf73e048fc3a895b2ccf`. Testes anteriores #586/#587: sucesso em navegador e estáticos. **Escopo:** `prototypes/maturation-12a07.html`, `src/maturation-prototype-12a07.js`, testes unitários e guardas. Sem integração com `index.html`, persistência `src/db.js` ou `sw.js`. Não operacional.

## 1. Defeitos reais identificados no código anterior

| ID | Falha | Impacto | Correção implementada |
|---|---|---|---|
| A01 | Uma pesagem tinha `recordSource` mas não exigia `measuredAt`, `instrumentId`, `unit` ou método | Peso podia aparecer como verificado sem rastreabilidade | Exigir instrumento, método, unidade, hora ISO com fuso e proveniência; verificar parâmetros por unidade |
| A02 | O cálculo de perda considerava **último elemento do array**, independentemente da data | Resultado de massa podia refletir medição antiga | Classificação por data e uso da **mais recente**, rejeitando pesagem anterior ao início declarado |
| A03 | `initialMassG` inválida era silenciosamente convertida para `null` | Erro de entrada podia se apresentar como ausência legítima | Rejeitar massa inicial inválida; massa ausente explicitamente `null` |
| A04 | `validateRow` aceitava casos de ausência sem distinção explícita `ND`, `<LOQ` e `not_measured` | Qualificadores analíticos podiam ser confundidos com números ou dados válidos | Exigir `detectionQualifier` e rejeitar `not_measured` como medição: representar ausência como lacuna |
| A05 | Campo de balança ausente e hora ausente na interface, que transmitia dado como medido | Falta de proveniência e de temporalidade | Campos com rótulos associados `for/id`, data/hora e instrumento exigidos quando ocorre pesagem |
| A06 | Indicação de `role=alert` em aviso estático | Potencial interrupção desnecessária em tecnologia assistiva | Usar `role=note`, estado dinâmico em `role=status`, foco visível e layout adaptável |

## 2. Requisitos preservados

O resultado é **apenas um indicador descritivo** de perda gravimétrica quando duas massas positivas e coerentes foram registradas para o mesmo identificador. Sem metadados de hora, unidade e instrumento de pesagem não se cria leitura. Ganho de massa não é mostrado como perda negativa nem recebe classificação sanitária. O relato de massa zero, valor infinito, negativo ou não numérico não produz resultado.

Nenhuma medição ou lacuna é preenchida artificialmente. O protótipo não mede aw, pH, temperatura central, WPS, concentração de patógenos ou HAP; quando ausentes, permanece `não verificado`. **Não inferir** previsões, desfecho de cura, estabilidade e segurança a partir de percentuais de massa (Leistner, 2000; Degenhardt et al., 2021; Patarata et al., 2022).

## 3. Testes adicionados

O teste `tests/check-maturation-prototype.cjs` cobre 29 grupos de cenários: valor inicial inválido, leitura sem hora, sem instrumento, sem unidade, leitura anterior à data do lote, ordem invertida no array, massa maior que inicial, `NaN`, `Infinity`, parâmetro mal qualificado, aw fora da faixa, proveniência `inferred`, campos de segurança ausentes e regra de nenhuma liberação. O novo contrato `data/research/maturation-prototype-audit-12a07.json` documenta seis achados corrigidos e controles remanescentes.

A suíte estática verifica a não integração com o aplicativo principal, ausência de localStorage/IndexedDB no protótipo e manutenção de booleans de segurança falsos. Eventuais valores reais informados na página são **efêmeros** e não se tornam produção, laudo ou dossiê sanitário.

## 4. Limitações mantidas

- **Não existe validação de acessibilidade por leitores de tela reais**; foram aplicados elementos semânticos, rótulos e foco CSS, sujeitos a teste assistivo futuro.
- **Não existe teste de campo com instrumentos**. A identidade textual de balança e data é declaratória, não garante calibração.
- A função não recebe identificador individual de peça, nem vincula massa inicial a pesagem instrumental independente; por isso o protótipo permanece isolado e sem uso operacional.
- Uma análise laboratorial pode ser registrada no modelo de dados completo da 12A.07.03; no protótipo, é propositalmente limitada e não existe interface de entrada laboratorial.

## Conclusão

A 12A.07.05 corrige defeitos de rastreabilidade, ordenação cronológica, verificação de entrada e semântica da interface, sem alterar a aplicação principal. **O protótipo permanece não operacional**, e seu próximo gate exigirá prova real de acessibilidade e especificação de vínculo por peça antes de qualquer eventual integração.

### Retificação da CI #588
O fixture de pH utilizava incorretamente a unidade `%`. O validador rejeitou corretamente a leitura. Corrigida a unidade para `adimensional` no gerador de fixtures, com regressões para pH em `%` e fora da faixa. Nenhuma regra de validação foi relaxada.

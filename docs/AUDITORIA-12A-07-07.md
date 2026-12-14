# AUDITORIA 12A.07.07 — Duplicidade de pesagens e coerência temporal

**Data do marco:** 01/12/2026. **Baseline:** `0568d1c954674c52dfff9f90b8105902154561c7`. Os workflows **#592 e #593** relativos à 12A.07.06 terminaram com sucesso, nos jobs estático e navegador. A presente subetapa trata de **integridade de dados do protótipo isolado**; não autoriza uso em alimentos.

## Problema identificado

Na 12A.07.06, as pesagens eram ordenadas por `Date.parse(measuredAt)`, mas duas medidas com o **mesmo instante absoluto**, inclusive escritas em fusos diferentes, continuavam admitidas. A seleção do último valor dependia então da posição original dos registros. Valores distintos de massa para uma mesma peça e instante configuram contradição documental; valores idênticos ainda representam duplicidade de eventos que não deveria ser absorvida sem reconciliação.

## Correções aplicadas

| Regra | Comportamento |
|---|---|
| R01 | Converter timestamp ISO com fuso para instante absoluto por `Date.parse` antes de comparar |
| R02 | Rejeitar duas leituras gravimétricas no mesmo instante para a mesma peça, mesmo se valores iguais |
| R03 | Rejeitar leitura coincidente com o instante da massa inicial se trouxer massa diferente da inicial |
| R04 | Aceitar uma única leitura coincidente com a massa inicial **somente se** sua massa for idêntica |
| R05 | Manter ordenação cronológica e vínculo `pieceId`; nenhuma fusão entre lotes ou peças |
| R06 | Preservar saídas documentais: nenhuma predição de `aw`, pH, letalidade, validade ou segurança alimentar |

A detecção de duplicidade ocorre **antes** de selecionar a última leitura. Testes negativos verificam equivalência de horários com representações `2026-12-01T10:00:00-03:00` e `2026-12-01T13:00:00Z`, bem como contradição com a massa inicial.

## Limitações

A identificação da balança continua autodeclarada; não há verificação de calibração, tolerância metrológica, identificação física antifraude da peça, persistência, sincronização com sensores ou revisão por leitores de tela reais. Em vez de inventar uma regra de agregação ou arredondar horários, o protótipo falha de modo seguro e exige reconciliação documental fora do sistema.

**Não há qualquer ligação direta** entre esse controle de qualidade dos registros e critérios sanitários de conservação. A evolução de massa não substitui análises de `aw`, composição salina, `pH`, perigos microbiológicos, critérios legais ou validação de processo (Sabadini et al., 2001; Degenhardt et al., 2021; Patarata et al., 2022).

## Conclusão

A 12A.07.07 elimina a escolha arbitrária entre pesagens simultâneas e mantém o protótipo apenas como demonstração descritiva. Branch `main` preservada; PR #2 Draft e nenhuma formulação operacional aprovada.

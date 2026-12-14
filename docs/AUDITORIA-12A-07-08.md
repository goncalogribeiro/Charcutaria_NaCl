# AUDITORIA 12A.07.08 — Datas impossíveis e qualificação espacial da amostra

**Data:** 01/12/2026. **Baseline:** `5af8b8f5a801cd89827819e353271d0d5d2b44fe`. **CI antecedente:** workflows #594 e #595 concluídos com sucesso. Protótipo documental independente, sem integração com a aplicação principal.

## Achados técnicos

1. A função anterior de validação de datas verificava apenas uma expressão regular de forma e o retorno de `Date.parse`. O parser pode normalizar calendários inválidos, inclusive datas inexistentes, e dar ao registro uma falsa precisão.
2. Uma medição de atividade de água, pH ou composição analítica sem posição de amostragem conhecida podia ser considerada suficiente para remover um aviso de barreira não medida, embora a localização seja necessária para interpretar possíveis gradientes núcleo/superfície.

## Alterações

| Controle | Implementação | Limitação |
|---|---|---|
| Calendário | Dias efetivos por mês, ano bissexto, horas 00–23, minutos/segundos 00–59 e restrição de fuso até 14:00 | Não autentica relógio do instrumento |
| Momento absoluto | Preservar ISO 8601 com fuso e `Date.parse` somente após validade civil | Não certifica cadeia de custódia |
| Amostra analítica | Rejeitar `samplingPosition=unknown` ou `not_applicable` para aw, pH, umidade, NaCl, WPS e temperatura interna | Identidade e posição continuam declaradas |
| aw | Não permitir `samplingPosition=ambient` como aw da matriz | UR da câmara não equivale a aw de produto |
| Regressão | Verificação de fevereiro impossível, ano bissexto, hora 25, fuso +15, ausência de posição e amostra central válida | Não valida nenhum alimento |

## Governança científica

A exigência de posição de amostragem não transforma medições isoladas em critérios de liberação. Gradientes de conteúdo de água e de sal podem diferenciar superfície e núcleo, e a cinética gravimétrica não permite prever automaticamente aw, pH ou segurança microbiológica (Sabadini et al., 2001; Degenhardt et al., 2021; Patarata et al., 2022). O relatório continua indicando **uso operacional bloqueado**. Nenhum parâmetro universal ou prescrição de maturação foi adicionado.

## Conclusão

Corrigidas duas classes de risco de qualidade de dados (datas inválidas e ausência de localização da amostra) com testes negativos. Persistem as pendências de calibração, rastreio físico da peça e acessibilidade assistiva real. O PR permanece Draft e a `main` não foi modificada.

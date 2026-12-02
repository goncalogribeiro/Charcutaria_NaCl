# AUDITORIA 12A.07.04 — Protótipo isolado de acompanhamento descritivo

**Data:** 01/12/2026. **Base:** `4fd44d9f24f3f9ea079b06a09548db4268be5779`. **Estado:** protótipo autônomo, demonstrativo e **não operacional**. Não integra o configurador nem a biblioteca de lotes em produção. Não modifica `index.html`, `src/app.js`, `src/db.js`, `src/navigation.js` ou o cache PWA `sw.js`.

## Entregas

- `src/maturation-prototype-12a07.js`: módulo JavaScript isolado, sem rede, persistência, serviço de backend, leitura de receitas, acesso a sensores ou integração automática de dados. Expõe função descritiva `percentLoss(m0,mt)` apenas para duas massas medidas, positivas e coerentes; ganho de massa não é apresentado como perda.
- `prototypes/maturation-12a07.html`: página demonstrativa local independente, com campos de exemplo e relatório textual. **Não grava dados** nem classifica produtos como prontos. Sem processamento de aw ou pH.
- `tests/check-maturation-prototype.cjs`: testes unitários de cálculos, valores inválidos, medidas sem metadados, estados explícitos e proibição de campos com aparência de aprovação.
- `data/research/maturation-prototype-12a07.json`: contrato estático de escopo e limites de aplicação; complementa `maturation-monitoring-spec-12a07.json`.

## Integridade científica e técnica

A principal distinção continua entre indicador **gravimétrico** e barreiras **físico-químicas**. A massa perdida não define atividade de água, pH ou sal na fase aquosa; um valor de aw medido não comprova por si só inocuidade (Leistner, 2000; Degenhardt et al., 2021; Patarata et al., 2022). Assim, se aw, pH, temperatura do núcleo e composição salina não forem medidos, a página os apresenta como **não verificados**, em vez de gerar estimativas.

Para avaliação de segurança, devem ser analisados riscos microbiológicos e químicos, matriz, tipo de consumo, método, geometria, cadeia de frio, critérios legais e validação específica. A documentação de estudo não estabelece nenhum limite universal de perda de massa, tempo, temperatura, RH, aw, pH, dose de cura ou vida útil.

## Critérios de aceite desta subetapa

1. O arquivo HTML funciona de forma **isolada** e não contém linguagem de liberação de produto.
2. As entradas são verificadas; valores ausentes, negativos ou não numéricos não criam métricas aparentes.
3. A saída nunca contém `safeToEat`, `validatedShelfLife`, `predictedAw` ou outra autorização computada.
4. A CI realiza testes unitários explícitos sem desabilitar os testes históricos.
5. O PR permanece **Draft**, sem merge nem publicação da página demonstrativa no caminho principal do aplicativo.

**Próximo gate:** revisão de semântica e de acesso do protótipo antes de qualquer integração com registros reais. 12A.03 poderá seguir apenas como pesquisa documental não prescritiva.

## Conclusão

O protótipo oferece uma demonstração limitada de cálculo gravimétrico e lacunas de medição, preservando a **não equivalência entre perda de massa, aw e segurança de alimentos**. Sua existência não implica autorização para utilização em processo de produção.

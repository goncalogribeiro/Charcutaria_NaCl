# AUDITORIA 12A.07.03 — Especificação documental de acompanhamento da maturação

**Data do marco:** 01/12/2026. **Base:** `2f3aaa6628b7535a483fb492c4b49ed3d4d6dfdb`. **Situação:** contrato de dados e critérios negativos de segurança, sem implantação na interface e sem liberação de produtos. A especificação estruturada está em `data/research/maturation-monitoring-spec-12a07.json`.

## 1. Propósito

Permitir, futuramente, acompanhar **lotes e peças** de charcutaria por pesagens, condições ambientais, instrumentos e observações documentadas. A primeira exigência é preservar a separação de **massa/perda de massa**, **umidade da matriz**, **UR do ar**, **atividade de água (aw)**, **pH** e **sal na fase aquosa (WPS)**. A especificação respeita P51–P60 e as oito famílias F01–F08, sem prescrever tempo, temperatura, RH, perda percentual, formulação ou validade.

**Não confundir:** uma ferramenta que registra evolução de massa não é um sistema de validação de segurança alimentar (Leistner, 2000; Degenhardt et al., 2021; Patarata et al., 2022). O monitoramento é informativo e não substitui ensaios por matriz, perigo, método e estabelecimento.

## 2. Entidades documentais

| Entidade | Campos principais | Restrição |
|---|---|---|
| **Lote** | `batchId`, `productFamilyId`, estratégia C0–C4, início com fuso, massa inicial e destinação declarada | Campos `recipeApproved`, `safetyValidation`, `legalApproval`, `operationalUse` fixados em `false` na fase documental |
| **Evento** | `eventId`, `batchId`, classe, hora, evidência e origem do registro | Nunca interpretar evento de finalização como liberação sanitária |
| **Medição** | parâmetro, valor, unidade, método, instrumento, posição, temperatura de medição e qualificador analítico | **ND, <LOQ e não medido** são estados diferentes; nenhum campo ausente deve ser preenchido por cálculo não validado |

A especificação prevê eventos de massa, ambiente, geometria, observação, medições, resultados de amostras e bloqueio documental (`hold`). O modelo continua deliberadamente **não operacional**: não são criadas telas, regras de recomendação de tempo ou algoritmos de previsão.

## 3. Cálculos descritivos permitidos

Apenas sob verificações de consistência (mesmo lote/peça, valores positivos, unidade compatível, massa de origem medida) admitir:

```text
perda_massa_% = 100 × (massa_inicial_g − massa_atual_g) / massa_inicial_g
```

O resultado é uma **variação gravimétrica**, não aw, umidade, pH, remoção de patógeno, limite de maturação ou indicação de consumo. Para WPS, só usar teor analítico de água e NaCl medidos no mesmo referencial de massa. Não converter a quantidade de sal adicionada na formulação em **sal da fase aquosa** (Sabadini et al., 2001; Degenhardt et al., 2021).

## 4. Estados explícitos de ausência

| Dado não disponível | Registro correto | Inferência expressamente vedada |
|---|---|---|
| aw | “aw: não medida — avaliação desta barreira pendente” | aw calculada da perda de massa ou UR |
| pH | “pH: não medido — avaliação da acidificação pendente” | pH presumido por tempo de fermentação |
| Temperatura do núcleo | “não medida — letalidade térmica não verificada” | Temperatura central igual à da câmara |
| Sal na fase aquosa | “não medido — teor analítico pendente” | WPS obtido da massa de sal adicionada |
| Análises microbiológicas | “validação microbiológica ausente” | Segurança deduzida de odor, aparência ou aw isolada |

A ausência de um valor é **incerteza**, e não evidência de cumprimento. A pesquisa de salames catarinenses é transversal: não admite criar curvas de maturação entre estabelecimentos (Degenhardt et al., 2021).

## 5. Regras de não inferência — contrato de segurança

Não produzir, nem mesmo como campo calculado no estado documental: `predictedAw`, `predictedPh`, `validatedShelfLife`, `safeToEat`, `automatedDryingCompletion`, `microbiologicalSafety`, `legalCompliance`, `botulismControl` e `validatedLethality`. Nenhum valor de maturação recebe status de conformidade.

O JSON define `autoRelease=false`, `allowBatchStatusReady=false`, `canInferSafetyFromMassLoss=false`, `canInferSafetyFromAwAlone=false`, `canPredictExpiry=false`. Também preserva campos de aprovação em `false` e limites operacionais em `null`. A implementação futura deverá validar dados de entrada e separar visualmente **observações**, **barreiras não medidas** e **validação sanitária externa** (marco P51–P60).

## 6. Próximo gate

A **12A.07.03 conclui a especificação de monitoramento**, não a funcionalidade. Uma possível etapa 12A.07.04 pode estudar um protótipo **somente descritivo**, após revisão técnica independente, sem consumir registros reais ou emitir comandos de processo. A sequência 12A.03 de harmonização carnes-especiarias não está autorizada como formulação operacional. Continuam pendentes a investigação de tabelas suplementares autênticas em 12A.05.02 e a validação específica por perigo/matriz.

## Conclusão

Há agora modelo rastreável de dados mínimos de lote/evento/medição e **guardas automáticas estáticas**, sem alterar aplicação, sem liberação de receita nem segurança presumida.

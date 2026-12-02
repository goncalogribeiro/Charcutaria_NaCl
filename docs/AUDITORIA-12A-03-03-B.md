# AUDITORIA 12A.03.03-B — Separação de desfechos sensoriais por fonte

Data: 02/12/2026 · base `6dae1f88155e60004954761d78a10e7bf8bfc858` · PR #2 Draft, sem merge.

## CI de entrada
Runs #652 e #653: `success` (static e browser).

## Fundamentação
- **ISO 13299:2016**: metodologia de perfil sensorial descritivo, não recomendação de preferência do consumidor. https://www.iso.org/standard/58042.html
- **ISO 11136:2014**: testes hedônicos em consumidores em área controlada, não mensuração objetiva de intensidade. https://www.iso.org/standard/50125.html
- **ISO 8586:2023**: seleção e treinamento de julgadores, sem converter por si só painel técnico em consumidores representativos. https://www.iso.org/standard/76667.html

## Nove registros com divisão explícita dos desfechos
| Fonte | Método disponível no registro e desfecho | Restrição indispensável |
|---|---|---|
| Freschi et al. (2023), salame | 10 provadores treinados, descrição; 78 consumidores, hedônica | São **dois protocolos** e endpoints diferentes; nitrito adicionado |
| Rodríguez-González et al. (2025), chouriço galego | 15 julgadores treinados, intensidade e qualidade de oito atributos | Não equivale a aceitação populacional; não há fatorial completo |
| Marangoni e Moura (2011), salame | ADQ com 12 julgadores treinados | T2=coentro no método, erro no resumo; artigo de TBARS complementar não é replicação |
| Rodrigues et al. (2011), caldo de frango | Dez julgadores treinados em escala hedônica | Apesar da escala, não há amostra representativa de consumidores; Ocimum selloi ≠ Pimpinella anisum |
| Bonacina (2020), consumidores | CATA (*check-all-that-apply*) | Caracterização não é, por si só, aceitação hedônica |
| Estudo brasileiro Capsicum baccatum (2022) | Escala hedônica, 51 consumidores não treinados | Amostra localizada; não equivale a pimenta-calabresa em flocos |
| Corantes naturais (2021), Brasil | Escala hedônica, 80 consumidores | Fator corante/processamento ≠ efeito isolado de pimenta-branca |
| Marangoni e Moura (2011), acompanhante | Oxidação/peróxidos/TBARS com menção sensorial limitada | Mesmos tratamentos não criam uma replicação independente |
| Frangopoulos (2022), emulsão de feno-grego | Textura/cor/físico-química | Ausência de aceitação hedônica reportada |

A classificação usa as **informações dos registros já reunidos**, com o status de leitura integral mantido: não implica releitura de todas as publicações originais nesta rodada. Textos integrais verificados anteriormente são distinguidos de metadados/resumos. Os demais **29 registros** continuam exigindo revisão específica de escala, painel, unidade experimental, controles, tratamento e estatística.

## Controle de contagem
Fontes bibliográficas totais: **38**, com **9** perfis de desfechos documentados e **29** pendentes. Estes valores não são números de experimentos independentes, nem classificações científicas aprovadas. Qualquer resultado instrumentado de aw/pH/TBARS, antagonismo bacteriano in vitro ou perfil de compostos voláteis deve permanecer na categoria tecnológica/analítica sem pontuar harmonização.

## Gates de não extrapolação
Todos `usableForCrossStudyQuantitativeScoring`, `hasVerifiedComparableDescriptor`, `sourceSpecificSensoryReviewComplete` e `promotedToHarmonyPairing` permanecem `false`; `scienceValidated`, `safetyValidation`, `legalApproval` e `operationalUse` idem. Fórmulas experimentais do artigo não constituem doses de aplicação. A categoria de cura C0–C4 e controle de `Clostridium botulinum` permanecem em análise independente.

## Continuação
Aplicar o mesmo protocolo às outras 29 fontes com leitura direta de método/tabelas quando disponíveis, incluindo estudos brasileiros com escala hedônica de consumidores e ensaios de produtos cárneos; depois auditar compatibilidade taxonômica/forma/matriz. Não gerar ranking geral, sinergia ou receitas.

# 12A.02E — Abertura da pesquisa sobre conservação e tecnologia de barreiras

**Data:** 01/12/2026. **Predecessor:** [Aceite funcional restrito 12A.02B.12](ACEITE-12A-02B-12.md). A etapa é documental, sem receita ou liberação sanitária.

## Objetivo
Construir matrizes de evidências para atividade de água (aw), teor de umidade, umidade relativa (UR), perda de massa, concentração de sal na fase aquosa, temperatura, tempo, pH, transporte de massa e tratamentos de conservação por tipo de produto e finalidade de consumo.

## Programa de pesquisa
| Subetapa | Questão científica e evidência exigida | Gate documental |
|---|---|---|
| 02E.01 — Terminologia/metrologia | Definições distintas de aw, teor de umidade, UR, sal na fase aquosa e perda de massa, métodos, unidades e temperatura | Sem confundir grandezas |
| 02E.02 — Solutos e matriz | Interações de NaCl, outros solutos, composição, temperatura e pH com aw e crescimento microbiano | Relações condicionais, nunca substituição direta por massa perdida |
| 02E.03 — Perigos microbiológicos | Microrganismos relevantes por matriz e processo: Clostridium botulinum, Listeria monocytogenes, Salmonella, Staphylococcus aureus e outros | Matriz perigo × etapa × barreira × evidência |
| 02E.04 — Cinética de secagem | Gradientes internos, geometria, UR, temperatura, ventilação, transferência de massa e endurecimento superficial | Distinguir superfície de interior da peça |
| 02E.05 — Tecnologia de barreiras | Análise conjunta de sal, pH, aw, temperatura, tratamento térmico, culturas e agentes de cura | Não retirar barreira sem substituição comprovada por variante |
| 02E.06 — Monitoramento pragmático | Balança, termohigrômetro, tempo, dimensões, termômetro de sonda; necessidade condicional de pH/aw/laboratório | Instrumento adequado à alegação; não simular análise ausente |
| 02E.07 — Normas aplicáveis | MAPA, Anvisa e versões específicas por produto, aditivos e requisitos de inspeção | Fonte legal versionada e jurisdição explícita |

## Regras técnicas não negociáveis
- aw é propriedade termodinâmica adimensional; umidade do alimento é massa/percentual de água; UR caracteriza o ar; perda de massa não equivale a teor de água remanescente.
- O cálculo `perdaMassaPct = 100 * (massaInicial - massaAtual)/massaInicial` descreve rendimento físico quando as medidas são válidas; não gera `ready`, `safe`, `shelfStable`, `shelfLifeDays` ou `awEstimated`.
- Atividade de água isolada não comprova ausência de patógenos, toxinas pré-formadas, letalidade ou segurança ao longo de toda a produção.
- Distinguir produtos prontos para consumo de produtos que requerem dessalga e cocção (ex.: Pinnekjøtt).
- A Manta ovina de Petrolina é caso documental de alerta de perecibilidade (Pedrosa et al., 2009): não presumir estabilidade ambiente só por salga e secagem.
- A ausência de um aparelho de aw não impede o registro de produção, mas impede conclusões que dependam da medida; análises específicas entram somente quando indispensáveis à validação.
- Diferenciar resultados descritivos, relações experimentais, processo validado e informação desconhecida (null). Segurança, legislação e operacionalidade continuam com flags negativas até liberação específica.

## Tipos de evidência
| Nível | Utilização inicial |
|---|---|
| `documentary_identity` | Consulta, rastreabilidade e escopo da fonte |
| `measured_observation` | Registro de medição efetivamente realizada, com método e incerteza |
| `experimental_relation` | Relação dependente de matriz, condições e estudo identificado |
| `validated_process` | Exige avaliação independente de segurança e legalidade por processo |
| `unknown` | Informação não verificada, registrar null e não liberar |

## Fontes-semente, não validadas para parâmetros
- Leistner, L. (2000). *Basic aspects of food preservation by hurdle technology*, International Journal of Food Microbiology 55:181–186, https://doi.org/10.1016/S0168-1605(00)00161-6.
- Barbosa-Cánovas et al. (eds., 2007). *Water Activity in Foods: Fundamentals and Applications*. Wiley-Blackwell.
- Toldrá (ed., 2010). *Handbook of Meat Processing*. Wiley-Blackwell.
- FDA (2012). *Bad Bug Book*, 2ª edição: conferir microrganismo, espécie, temperatura e condições antes de citar valores.
- [Auditoria de candidatos cárneos](AUDITORIA-12A-02B-11-E.md), incluindo Pedrosa e colaboradores e suas limitações.

## Próximas entregas
1. Fontes completas e definições de aw, umidade, UR, sal na fase aquosa e métodos de medição.
2. Matriz perigo × barreira × produto × etapa × evidência, com lacunas explicitadas.
3. Plano de monitoramento metrológico prático separado da validação sanitária.
4. Vinculação a C0–C4 sem mudança de fórmula ou dose.

**Status:** investigação aberta, sem protocolo ou fórmula aprovada; não há aprovação sanitária nem alterações do software operacional.


### Incremento 12A.02E.01 — metrologia e terminologia (01/12/2026)
Criada matriz rastreável **[AUDITORIA-12A-02E-01.md](AUDITORIA-12A-02E-01.md)** e inventário estruturado **`data/research/conservation-metrology-12a02e.json`** com nove grandezas, fontes (FDA, USDA, FAO, Manitoba e resumo público ISO 18787:2017), técnicas de medição, não equivalências, limites e lacunas. **O texto integral ISO e guia FSIS não foram presumidos lidos.** Nenhuma receita ou limite microbiológico foi incorporado. Gate documental 02E.01 inicial concluído; 02E.02–02E.07 pendentes.


### Incremento 12A.02E.02 — interações solutos/matriz (01/12/2026)
Criados **[AUDITORIA-12A-02E-02.md](AUDITORIA-12A-02E-02.md)** e **`data/research/conservation-solutes-12a02e.json`**, com sete relações explicitamente limitadas por fonte, nove incertezas/variáveis de amostragem e sete fontes rastreáveis. Base: FAO, Manitoba Agriculture e resumo de Betiol et al. (2020, UNESP), além de resumos indexados sobre isotermas de NaCl/KCl. **Não foram derivadas aw, doses ou critérios de segurança de massa perdida ou de teor nominal de sal.** A etapa 02E.03 passa a ser a próxima investigação; 02E.02 permanece aberta para dados quantitativos e integrais.


### Incremento 12A.02E.03 — perigos microbiológicos e barreiras (01/12/2026)
Criados **[AUDITORIA-12A-02E-03.md](AUDITORIA-12A-02E-03.md)** e **`data/research/conservation-hazards-12a02e.json`**, com sete grupos de perigos, sete etapas de processo e distinções entre sobrevivência, crescimento, toxinogênese e letalidade. Fonte principal: **USDA-FSIS 2023** (pp. impressas 15, 19 e 21; páginas 19 e 21 inspecionadas visualmente); FDA 2012 (*Bad Bug Book*, *S. aureus*) e FDA Listeria. A pesquisa não valida HACCP, dose, vida útil ou critério brasileiro. A próxima investigação é **12A.02E.04**, gradientes de água/cinética de secagem; manter 02E.03 aberto para detalhamento microbiológico e normativo.


### Incremento 12A.02E.04 — cinética de secagem e gradientes internos (01/12/2026)
Adicionados [AUDITORIA-12A-02E-04.md](AUDITORIA-12A-02E-04.md) e `data/research/conservation-drying-12a02e.json`. Foram discriminadas oito relações envolvendo gradientes centro-superfície, crosta por secagem rápida, geometria, resistência externa, encolhimento, parâmetros ambientais, hipóteses de Fick e não equivalência entre espécies. FAO consultada diretamente; estudos experimentais de bovinos/suínos/caprinos em resumos indexados com limites documentados. **Sem coeficientes de difusão ou limiares de segurança transferidos.** Próxima subetapa 12A.02E.05 (barreiras); leitura integral e adaptação quantitativa de 02E.04 permanecem pendentes.


### Incremento 12A.02E.05 — tecnologia de barreiras (01/12/2026)
Criados [AUDITORIA-12A-02E-05.md](AUDITORIA-12A-02E-05.md) e `data/research/conservation-hurdles-12a02e.json`: 6 fontes com níveis de acesso declarados, 12 barreiras mecanísticas e 10 cenários por matriz/perigo/etapa/finalidade de consumo. Distingue inibição, sobrevivência, toxinogênese, letalidade e recontaminação; FDA Food Code e USDA-FSIS consultados com inspeção visual de páginas selecionadas. **Nenhuma formulação, dosagem, limite, vida útil ou aprovação.** Próxima investigação: **02E.06** monitoramento pragmático, seguida de **02E.07** normas brasileiras.


### Incremento 12A.02E.06 — instrumentação pragmática (01/12/2026)
Criados [AUDITORIA-12A-02E-06.md](AUDITORIA-12A-02E-06.md) e `data/research/conservation-instrumentation-12a02e.json` com 9 instrumentos/métodos, 6 regras documentais para bloquear inferências indevidas e 6 fontes (FAO, FDA, escopo público ISO e 9 CFR como analogia). Distingue acompanhamento acessível e exames condicionais necessários às alegações. **Não simula aw, pH, letalidade nem aprova lote.** Próxima etapa: **02E.07 — legislação brasileira aplicável por produto**.


### Incremento 12A.02E.07 — triagem normativa brasileira (01/12/2026)
Criados [AUDITORIA-12A-02E-07.md](AUDITORIA-12A-02E-07.md) e `data/research/conservation-brazilian-regulation-12a02e.json`: 12 registros oficiais, 7 gates legais e 5 famílias de produtos, com grau real de acesso, vigência pendente por dispositivo, proposta ≠ norma, e sem presumir obrigação universal de nitrito/nitrato. **Nenhum produto/receita considerado legalmente aprovado**. **Primeira rodada documental do eixo 12A.02E.01–07 concluída, com pendências dirigidas; próximo eixo 12A.02C (sais de cura).**

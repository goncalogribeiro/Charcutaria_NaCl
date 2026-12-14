# AUDITORIA 12A.02D.02 — Estudos primários e comparabilidade de nitrato/nitrito vegetal

**Data de corte:** 01/12/2026. **Baseline GitHub:** `31fb6410ce457885b8d242fbc255894ba423c481`. **Natureza:** revisão experimental dirigida de literatura, sem reprodução dos ensaios, ensaio laboratorial do projeto ou recomendação de preparo. Banco estruturado: `data/research/vegetable-nitrate-evidence-12a02d.json`.

## 1. Objetivo e arquitetura da evidência
Separar rigorosamente nitrato de tecido vegetal, nitrito em extrato fermentado/pré-convertido e nitrito residual em carne. Cada número deve trazer **matriz, espécie química, unidade e método**; dados de fornecedores não equivalem automaticamente a medição no lote. Estudos de cor, aceitação sensorial, TBARS e DPPH **não comprovam segurança microbiológica, muito menos bloqueio de toxina botulínica** (revisões técnicas 2021/2025; estudos de 2018–2026). A amostra experimental não é uma formulação brasileira autorizada.

## 2. Sete contextos experimentais

| Referência e material | Matriz e medição efetiva | Força da inferência e lacuna |
|---|---|---|
| [Estudo com quatro extratos, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6043443/) — espinafre, alface, aipo, beterraba | Extratos **fermentados e concentrados** com nitrito medido; pH, cor em linguiça suína crua e cozida | Demonstra variabilidade **entre extratos produzidos segundo o estudo**, não composição da hortaliça fresca, atividade bactericida ou indicação de dosagem |
| [Pós comerciais, 2025](https://www.mdpi.com/1420-3049/30/4/835) — aipo e acelga | Confronto de equivalente NaNO₂ declarado e medido por HPLC; voláteis GC-MS/MS | Demonstra necessidade de especificação e controle analítico; não é amostragem de plantas no Brasil |
| [Frankfurter, 2025](https://onlinelibrary.wiley.com/doi/abs/10.1002/fsn3.70148) — aipo e acelga, produção convencional/orgânica | Sensorial/voláteis e comparação de fontes de cura | Similaridade sensorial ≠ eficácia de conservação |
| [Peru tipo deli, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12163148/) — aipo e acelga | Resumo indexado de qualidade/sensorial; texto integral bloqueado | Não declarar resultados microbiológicos ou método detalhado |
| [Linguiça bovina, 2026](https://pubmed.ncbi.nlm.nih.gov/42729720/) — rabanete e beterraba fermentados | Nitrito residual e indicadores oxidativos durante armazenamento refrigerado | Perfil químico não comprova vida útil segura nem ausência de toxina |
| [Suínos cozidos, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7492172/) — pó vegetal | Físico-química em matriz cozida | Métodos e condições detalhados não foram reabertos; sem extrapolar |
| [Bactérias redutoras, 2021](https://www.mdpi.com/2673-8007/1/1/2) | Conversão de nitrato a nitrito em ensaio experimental | Transformação no sistema avaliado não demonstra conversão igual em carne ou controle de patógeno |

## 3. Observações quantitativas **documentadas**, sem interpretação operacional

**Estudo de 2018**: os extratos fermentados/pré-convertidos apresentaram **nitrito**, declarado pelos autores em ppm, nas seguintes matrizes de extrato: espinafre **5.012,18**, alface **2.200,93**, beterraba **729,28** e aipo **201,35**. Esses são resultados **dos extratos de um ensaio específico**, não o teor dos vegetais frescos nem referência para adicioná-los à carne. O estudo trata de respostas físico-químicas e cromáticas da linguiça; não fornece demonstração de bloqueio de neurotoxina botulínica (estudo experimental, 2018, seção Materials and Methods).

**Estudo de 2025 sobre pós comerciais de aipo e acelga:** o **equivalente de nitrito de sódio (NaNO₂)** informado em certificados de análise variou entre **20.250 e 24.750 mg/kg de pó**; a análise instrumental por HPLC reportou **17.262–22.487 mg/kg** na mesma base de equivalente químico. Essas amplitudes não são transformadas em percentuais de recuperação ou desvios pareados sem mapear cada lote amostral. Não equivalem diretamente a massa do íon NO₂⁻ sem conversão estequiométrica, tampouco a residual na carne (estudo de 2025, seção 2.1).

**Aviso metrológico:** ppm e mg/kg correspondem numericamente em razão de massas, mas não sob diferentes matrizes ou espécies químicas. **Não calcular formulações** a partir de nenhum resultado. A diferença entre dados publicados e material vegetal cultivado localmente deve permanecer explícita.

## 4. Oito regras obrigatórias de comparabilidade

| Dimensão | Falácia bloqueada | Evidência necessária |
|---|---|---|
| Analito | NO₃⁻ ≠ NO₂⁻ ≠ equivalente NaNO₂ | Método, fórmula e base estequiométrica |
| Umidade/matriz | Hortaliça fresca ≠ pó ≠ extrato ≠ carne final | Denominador analítico e teor de água |
| Agronomia | Espécie ≠ cultivar ou lote | Fertilização, luminosidade, safra, parte vegetal |
| Conversão | Nitrato inicial ≠ nitrito produzido | Etapas, cultura, recuperação, tempo |
| Espécie cárnea | Linguiça cozida ≠ presunto seco ≠ ave inteira | Geometria, história térmica e consumo |
| Segurança | Cor, DPPH, TBARS ≠ controle de toxina | Estudos de perigo, fase e produto |
| Qualidade de método | COA ≠ HPLC independente | LOQ, recuperação, calibração, incerteza |
| Legislação | Referência dos EUA ≠ norma brasileira | RTIQ, Anvisa, função e versão |

Estudos recentes de composição alimentar reforçam heterogeneidade sazonal, geográfica e de processamento; trata-se de evidência de **variabilidade**, não catálogo quantitativo de doses (estudo de banco alimentar, 2025). Uma revisão nacional publicada em 2024 registrou lacuna legal sobre concentrados vegetais usados especificamente para fornecer nitrato como agente de cura; essa afirmação **não substitui a auditoria dos atos de 2026** (revisão brasileira, 2024). A etapa **12A.02D.03** verificará o quadro atual por fontes oficiais.

## 5. Hierarquia de confiabilidade e acesso
- **Íntegra HTML reaberta:** estudo 2018 (com métodos e resultados), análise de pós 2025, revisão brasileira 2024.
- **Texto parcialmente reaberto:** frankfurter 2025; estudo in vitro 2021, revisão 2021 e atualização de base 2025.
- **Apenas resumos e excertos:** peru deli 2025 (reCAPTCHA), linguiça bovina 2026 (reCAPTCHA no PMC, resumo PubMed acessível) e suíno cozido 2020; revisão de 2026 com erro 403. Não alegar leitura integral desses textos.

## 6. Gate de pesquisa e continuidade
Registrados **12 documentos**, **7 contextos experimentais**, **8 regras de comparabilidade**; os outros táxons do inventário de 31 continuam rastreados sem valor fabricado. Todos os campos de dose, efeito de conservação, vida útil e aprovação permanecem `null`, e os quatro estados de segurança/conformidade permanecem `false`.

**12A.02D.02 documentada, com evidências restritas à matriz estudada.** Próximo gate: **12A.02D.03 — síntese microbiológica, toxicológica e jurídica brasileira de cura indireta**, antes de avançar para processos 12A.06. Nenhum extrato é permitido para uso por simples citação de experimento.

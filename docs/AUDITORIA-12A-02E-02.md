# Auditoria 12A.02E.02 — água, NaCl, solutos e matriz cárnea

**Data:** 01/12/2026. **Escopo:** relações físico-químicas documentadas; **não** método operacional de cura. Os registros estruturados constam de `data/research/conservation-solutes-12a02e.json`.

## Síntese científica
- **Manitoba Agriculture (s.d.) e FAO:** teor total de água e atividade de água são métricas distintas. A adição de solutos e a secagem podem reduzir aw, mas não se pode inferi-la da massa perdida ou do sal aplicado. Fontes: https://www.gov.mb.ca/agriculture/food-safety/education-resources/water-content-water-activity.html e https://www.fao.org/4/x6932e/X6932E05.htm.
- **Betiol et al. (2020), LWT, DOI 10.1016/j.lwt.2020.109112:** resumo institucional da UNESP de estudo experimental em **sete marcas de presunto seco**, com isotermas de sorção determinadas a **7, 17 e 27 °C**. Observou-se influência da composição/NaCl: **a uma aw definida, mais NaCl associou-se a maior umidade de equilíbrio** nas temperaturas avaliadas. Esse resultado é compatível com a não equivalência entre umidade e aw. Fonte: https://repositorio.unesp.br/entities/publication/fadaa6a5-ae5c-43be-b526-4d09f4355875. **Limitação:** consultado resumo institucional, não tabelas e curvas integrais.
- **Comaposada e colaboradores (2000; 2007):** os resumos indexados registram efeitos de NaCl, temperatura e substituição parcial por KCl nas isotermas de carne suína/presunto. Fonte: https://pubmed.ncbi.nlm.nih.gov/22061285/ e https://pubmed.ncbi.nlm.nih.gov/22061953/. **Limitação:** artigos integrais não conferidos; sem generalizar o efeito da substituição para segurança microbiológica.
- **FAO, Manual on simple methods of meat preservation:** secagem lenta pode manter a peça durante longo período em aw elevada; presuntos crus e embutidos secos exigem atuação combinada das barreiras pertinentes. **Aw final não representa automaticamente toda a trajetória de risco.** Fonte: https://www.fao.org/4/x6932e/X6932E05.htm.
- **USDA-FSIS (2023):** guia de produtos fermentados, curados e secos pronto-para-consumo identificado por busca; a relevância de múltiplas barreiras consta de trechos indexados. **O PDF completo não foi inspecionado nesta rodada**; nenhum valor regulatório foi transportado. Fonte: https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf.

## Matriz de não equivalências
| Grandezas ou hipóteses | Decisão de projeto |
|---|---|
| NaCl acrescentado e NaCl efetivamente incorporado | Diferentes: considerar difusão, exsudação, remoção de sal superficial e tempo |
| Sal total do produto e sal na fase aquosa | Diferentes: concentração da fase aquosa requer água e sal efetivos em base analítica compatível |
| Teor de umidade e aw | Diferentes: a isoterma de sorção depende da matriz, composição e temperatura |
| Perda percentual de massa e aw final | Diferentes: não calcular aw a partir da massa perdida sem modelo validado para aquela variante; mesmo modelo experimental não substitui ensaio necessário |
| UR do secador e aw interna da peça | Diferentes: relação somente sob equilíbrio e mesmas condições térmicas |
| aw final e segurança ao longo do processo | Diferentes: histórico de temperatura, tempo, pH, agentes de cura, contaminação, toxinas e tratamento posterior precisam ser avaliados |
| Semelhança de isotermas após substituir NaCl por KCl e equivalência sanitária | **Não equivalente**: evidência físico-química não demonstra o mesmo comportamento frente aos patógenos |

## Implicações por matriz do projeto
| Matriz | Questão em aberto |
|---|---|
| Presuntos suínos inteiros | Difusão até o núcleo, distribuição de NaCl, espessura, temperatura e curvas de sorção próprias |
| Cortes bovinos secos | Influência da espessura, eventual defumação e necessidade de validação de letalidade |
| Manta ovina | Perecibilidade documentada em amostras brasileiras; não extrapolar estabilidade de um presunto suíno para manta regional |
| Pinnekjøtt | Separar sal e secagem de dessalga e cocção exigidas no consumo tradicional |
| Magret de pato seco | Distinguir pele e gordura, gradientes e processo documentado; não extrapolar curvas de presunto suíno |

## O que a etapa ainda NÃO demonstra
Não estabelece dose de NaCl, taxa de substituição por KCl, temperatura de câmara, prazo de maturação, pH/aw de liberação, shelf-life ou ausência de *Clostridium botulinum* e outros patógenos. **Não converte presuntos certificados europeus em processos legalmente aplicáveis ao Brasil**. O programa preserva `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`.

## Aceite e próximo gate
**12A.02E.02:** síntese documental de relações físico-químicas e dados de escopo **concluída em primeira rodada**; validação quantitativa, fontes integrais e generalização permanecem **pendentes**. Próxima subetapa **12A.02E.03**: matriz específica de perigos microbiológicos × etapas × barreiras × evidências, com distinção entre crescimento, sobrevivência, formação de toxina e inativação.

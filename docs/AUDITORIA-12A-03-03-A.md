# AUDITORIA 12A.03.03-A — Estrutura de avaliação de evidências sensoriais

Data 02/12/2026 · baseline `763a7c5f6269b0bee575de805fee620bb42cdfad` · PR #2 Draft · **apenas versão metodológica, sem conclusão da 12A.03.02**.

## Verificação da CI
Workflows #650 e #651 concluídos com `success` (static e browser) no commit `763a7c5f6269b0bee575de805fee620bb42cdfad`.

## Escopo atual
O repositório possui **23 registros brasileiros, 15 internacionais** e **37 condimentos**; são **38 artigos/registros bibliográficos**, não 38 experimentos independentes ou produtos seguros. A matriz vinculou 33 nomes a pelo menos um estudo contextual, e quatro permanecem ambíguos (Piper preta/branca, macis, páprica não especificada, pimenta não especificada). Esse número é contagem de vínculos, não escore.

## Matriz epistemológica de desfechos
| Classe | Variável verificável | Inferência bloqueada |
|---|---|---|
| Perfil descritivo | Qualidade/intensidade de atributos relatados por avaliadores treinados, método e replicação | Aceitação/popularidade de consumidores |
| Aceitação hedônica | Grau de gostar/preferência com grupo-alvo, recrutamento, aleatorização e escala | Intensidade objetiva do atributo e segurança |
| Tecnologia | Cor, oxidação TBARS, peróxidos, aw, pH, voláteis, atividade enzimática | Prazer sensorial, sinergia, vida útil segura |
| Efeito antimicrobiano in vitro | Desfechos em meio/laboratório, concentração na matriz de teste | Proteção da carne comercial contra botulismo |
| Interação sensorial | Termo de interação estimável em desenho controlado da matriz | Afirmação de sinergia quando tratamento é mistura não fatorial |

A ISO 13299:2016 aborda metodologia de perfil sensorial descritivo e a ISO 11136:2014 trata testes hedônicos com consumidores. Nenhuma dessas normas é liberação automática de insumos de cura. A revisão sobre painéis treinados destaca a necessidade de distinguir métodos, treinamento e atributos (ISO, 2016; ISO, 2014; revisão PMID 34085719).

Fontes: https://www.iso.org/standard/58042.html ; https://www.iso.org/standard/50125.html ; https://pubmed.ncbi.nlm.nih.gov/34085719/

## Triagem calculada para todos os estudos
O novo arquivo `data/research/harmonization-evidence-rubric-12a03.json` registra **38 fichas**, com classe de evidência registrada, método/painel declarado, estado da leitura integral e vínculos de ingredientes. A contagem por classe (inferida do campo já registrado, sem reinterpretação da fonte) é:

- `sensory_comparison_requires_method_specific_review`: **25**
- `matrix_process_context_not_spice_causality`: **9**
- `laboratory_antimicrobial_not_meat_or_sensory`: **1**
- `chemistry_or_technology_not_direct_sensory`: **3**

**Todos os registros permanecem `usableForCrossStudyQuantitativeScoring=false`**, `sourceSpecificSensoryReviewComplete=false` e `promotedToHarmonyPairing=false`. A classificação por palavras-chave do painel **é preliminar**; método e desfecho não podem ser inferidos com certeza de uma string curta. Estudo com painel treinado e aceitabilidade exige separar os testes efetivamente aplicados, e textos de resumo não permitem inspecionar todas as tabelas.

## Critério para avaliação futura
Cada afirmação deverá carregar `sourceId`, taxon, parte, forma, matriz, corte/produto, processamento, endpoint, painel, delineamento, réplicas independentes, incerteza, contrastes identificáveis e condições de cura separadas. A comparação entre estudos será **qualitativa e explícita**, sem escores, até cobertura verificável e revisão de conflitos. Evidência química, in vitro ou sanitária não deve receber peso hedônico.

## Pendências e não promoções
As quatro categorias genéricas não recebem evidência direta; macis/arilo não é noz-moscada/amêndoa. As combinações de ingredientes do chouriço galego não são fatorial completo; diferenças de pH com alho não demonstram sinergia. A classe C0–C4 e as avaliações de aw/pH/curing permanecem separadas, sem liberação de receitas, doses, limites universais de segurança ou produtos.

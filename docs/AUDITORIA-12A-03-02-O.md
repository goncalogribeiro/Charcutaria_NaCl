# AUDITORIA 12A.03.02-O — Quatro entradas sem correspondência direta e regras taxonômicas

Data: 02/12/2026 · baseline `5bb232408baa24fc15ce9f5290b40a28c8a399a4` · PR #2 Draft, `main` preservada.

## CI de entrada
Workflows **#648 e #649 concluíram success**, com jobs static e browser aprovados no HEAD de entrada.

## Quatro entradas não são quatro espécies sem literatura
| Entrada do catálogo | Natureza do problema | Relações que NÃO autorizam transferência |
|---|---|---|
| **Pimenta-do-reino preta ou branca** | Alternativa entre duas formas de `Piper nigrum`; faltam especificação de processamento, apresentação e seleção efetiva | Artigos de pimenta preta ou branca individualmente são candidatos, não evidência automaticamente válida da entrada alternativa |
| **Macis** | Arilo de `Myristica fragrans` separado da amêndoa/noz-moscada | Estudo de óleo essencial de noz-moscada não equivale à evidência de macis em carne |
| **Páprica não especificada** | `Capsicum spp.` sem cultivar, grau de pungência ou processo informado | Páprica doce, picante e defumada não são intercambiáveis; estudo galego com base constante não estima efeito isolado da páprica doce |
| **Pimenta não especificada** | Taxon e parte ausentes; nome polissêmico | `Piper nigrum` e `Capsicum spp.` não podem ser agrupados para extrapolar dose, intensidade ou resposta hedônica |

### Fontes normativas e bibliográficas para nomenclatura
- **FDA, Compliance Policy Guide 525.750**, *Spices – Definitions*: diferença de pimenta-preta, pimenta-branca, páprica e suas apresentações. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions
- **Codex Alimentarius CXS 326-2017**, especificação de pimentas preta/branca/verde (`Piper nigrum`). https://www.fao.org/fao-who-codexalimentarius/sh-proxy/es/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXS%2B326-2017%252FCXS_326e.pdf
- *Nutmeg and mace: The sweet and savoury spices* (2024), revisão sobre as duas partes de `Myristica fragrans`. https://www.sciencedirect.com/science/article/pii/S1878450X24000696
- Estudo de macis em azeite (2024) https://pmc.ncbi.nlm.nih.gov/articles/PMC11313693/ — **matriz óleo vegetal, não carne**.
- Revisão de pimentas, DOI `10.3390/molecules30091891`, sobre diversidade taxonômica do termo pepper. https://www.mdpi.com/1420-3049/30/9/1891

As normas de identidade da FDA/Codex descrevem produtos e **não** são legislação brasileira de rotulagem ou aprovação de fabricação. A revisão da diversidade do gênero e das formas não é estudo comparativo de harmonização em carne.

## Implementação
O arquivo `data/research/spice-generic-form-resolution-12a03.json` mapeia fonte-candidata, identidade, parte e impedimentos. O `spice-literature-crosswalk-12a03.json` contém pointers `relatedCandidateSourceIds` para estas quatro entradas, separados dos `internationalRelated` **diretos** para manter as contagens auditáveis. Nenhuma transferência é aceita sem identidade/forma/matriz/outcome.

**Contagens permanecem:** 37 entradas, 33 com algum vínculo direto na triagem e 4 sem vínculo direto. Isso não equivale a literatura inexistente. Associações científicas/receitas aprovadas = 0.

## Diretriz para 12A.03.03
Separar níveis `taxon/parte/forma/matriz/processo/desfecho`; fixar `unknown` para amostras sem insumo identificado; adotar ficha condicional de referência para preto/branco e para subclasses de páprica, mas **sem inferir aprovação** de qualquer entrada genérica. Manter os 37 itens no catálogo legado sem alterações de defaults, e continuar pesquisa brasileira e de fontes primárias com texto integral para a harmonização sensorial.

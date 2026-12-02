# AUDITORIA — 12A.03.01 Inventário e reconciliação de carnes e especiarias
Data: 01/12/2026 (BRT). Branch: `research/base-cientifica-v1.1`. Baseline reconciliado: `b59b9f8ee9b0941a105ddfdac14bb396089be860`. PR #2 Draft, sem merge.

## Escopo e método
Inventário **documental de cobertura**, não revisão sistemática exaustiva e não validação de receita. Foram inspecionados integralmente `data/catalog/meats.js`, `data/catalog/ingredients.js`, `src/catalog.js`, `data/references/audit.json`, `data/references/taxonomy.json` e `data/references/phytochemistry.json`. A reconciliação registra os nomes e IDs *exatamente* como estão na SSOT; associações legadas não são promovidas. Sem alteração de aplicação, cache, protótipo, sal, receitas, main ou PR.

## Cobertura estrutural apurada
| Eixo | Contagem | Qualificação |
|---|---:|---|
| Grupos comerciais | 4 | suína, bovina, ovina e aves; grupo não determina espécie |
| Materiais cárneos cadastrados | 16 | nomenclatura comercial ≠ anatomia confirmada |
| Produtos históricos | 29 | 10 suínos, 9 bovinos, 5 ovinos, 5 aves |
| Candidatos adicionais | 13 | isolados, não promovidos |
| Materiais adicionais candidatos | 2 | isolados |
| Ingredientes cadastrados | 43 | 37 categoria `spice`, 6 `complementary` |
| Nomes distintos de ingredientes referidos nos produtos | 15 | 0 nomes órfãos; presença no produto é legado, não harmonização comprovada |
| Taxonomia | 43 registros | identidade de lote não estabelecida |
| Auditoria de referências | 13 fontes, 92 claims | claims heterogêneos; não são 92 testes sensoriais |
| Fitoquímica | 18 fontes, 58 registros e 16 descritores | óleo essencial/VOC não equivale a dose, paladar ou efeito na carne |

Os nomes referidos pelos 29 produtos são: Pimenta-do-reino, Alho seco, Açúcar mascavo, Zimbro, Louro, Noz-moscada, Alecrim, Erva-doce, Alho fresco, Páprica doce, Coentro, Mostarda, Feno-grego, Tomilho e Sálvia. **Não restringir a pesquisa a esses 15**: estudar os 37 condimentos e os seis ingredientes complementares conforme relevância e matriz, antes de implementar novas associações.

## Conflitos e qualificadores a preservar
1. `Pimpinella anisum L.` (anis) ≠ `Foeniculum vulgare Mill.` (erva-doce/funcho). Compartilhar anetol não equivale a mesma espécie, perfil ou desempenho.
2. `Piper nigrum` agrupa pimenta-preta/branca, mas processamento distinto impede equivalência automática. "Pimenta não especificada" fica indeterminada.
3. `Myristica fragrans`: macis e noz-moscada são partes distintas. `Capsicum spp.`: pápricas doce/defumada, pimenta-calabresa e denominações genéricas não são intercambiáveis.
4. `Sinapis / Brassica` em mostarda exige espécie e apresentação; coentro exige fruto versus folha; zimbro exige gálbulo e identidade real; `Cinnamomum spp.` e `Origanum spp.` exigem resolução quando a fonte requer espécie.
5. `legacyDefaultGPerKg` é valor de software, **não** dose recomendada. Misturas, produtos e processos legados não constituem evidência de sinergia.
6. Descritores como "resinoso", "cítrico", "herbal", "anisado" são apenas tradução de fontes *quando rastreados*. Presença de VOC, % de área em cromatograma e óleo essencial não representam intensidade percebida nem segurança microbiológica.

## Triagem inicial de literatura brasileira (a aprofundar em 12A.03.02)
- **Rocco, S. C. (1996)**. *Embutidos, frios e defumados*, Embrapa, 94 p. Fonte brasileira contextual de condimentos e processos; é manual, não demonstra sinergia nem segurança das associações legadas. https://www.infoteca.cnptia.embrapa.br/infoteca/handle/doc/114148 ; capítulos/trechos específicos de especiarias ainda requerem extração dirigida.
- **Características físico-químicas e sensoriais de embutido fresco de aves de descarte preparado com diferentes antioxidantes naturais (2012)**. Ensaio brasileiro na FCAV/Unesp, Jaboticabal: comparação entre controle, alecrim, cravo e orégano, em quatro tempos de armazenamento refrigerado; resumo relata aceitação sensorial favorável ao orégano. **Matriz: embutido fresco de aves de descarte; não são automaticamente o frango defumado, peru ou jerky do catálogo.** Identificar autoria, formulação, teste e tabelas no texto integral antes de transcrever resultados quantitativos. https://www.scielo.br/j/rbspa/a/tMYz7k7YKD4zTFSYCnSnt4G/abstract/?ilang=pt_BR&lang=pt
- **Desenvolvimento de embutido fermentado por Lactobacillus probióticos: características de qualidade (2008)**. Pesquisa brasileira sensorial em embutido fermentado, pertinente como controle de *confundimento de processo* (acidificação e cultura) e **não** comprovação de especiarias. https://www.scielo.br/j/cta/a/T4BVRQrJxHR4wr3hNVQFgKM/?format=html&ilang=pt_BR

Estas três fontes são uma **triagem inicial verificável**, não pesquisa brasileira concluída nem busca exaustiva. A etapa 12A.03.02 deverá cobrir SciELO, BDTD, Embrapa, Epagri, universidades, periódicos e literatura internacional, com critérios, data de busca, matriz, parte/forma, métodos sensoriais, denominadores e localizadores.

## Critérios de elegibilidade da futura matriz
Associar somente `productId`, `ingredientName`, `form`, `process`, `sourceId`, `locator`, `sensoryMethod`, `descriptor`, `limitations` e classe de evidência explicitamente demonstrados. Distinguir `traditional_documented`, `chemical_characterization`, `sensory_test`, `interaction_experiment` e `hypothesis`; ausência é `null`, nunca zero. Sem dose operacional, rank de compatibilidade, classificação de sinergia, associação promovida ou presunção de segurança.

## Restrições e continuação
P33–P60, classes C0–C4 e preferência condicional pelo NaCl preservadas. `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`. Protótipo de maturação 12A.07 segue isolado, não operacional. Segurança alimentar e legalidade exigem estudo próprio por variante/processo e não podem ser deduzidas de harmonização.

**Status:** primeira rodada documental de 12A.03.01 concluída para contagens e crosswalk de nomes. A pesquisa ampla e a revisão integral das matrizes sensoriais permanecem na 12A.03.02; não há aceite para 12A.04.

# AUDITORIA — 12A.03.02 Primeira triagem da literatura científica brasileira
Data: 01/12/2026. Repositório: goncalogribeiro/Charcutaria_NaCl; branch research/base-cientifica-v1.1; PR #2 Draft. Baseline: `edcfa9dc0001951ce10c9f03fd79a43e906dcb1d`.

## Natureza da entrega
Busca **exploratória inicial**, não revisão sistemática concluída. Foram triados registros SciELO, repositório Unesp e Embrapa com termos relacionados a condimentos, aves, linguiças e atributos sensoriais. Não há protocolo PRISMA, cobertura integral dos 37 condimentos, acesso confirmado a todos os PDFs do projeto ou busca internacional concluída. Arquivo estruturado: `data/research/harmonization-sources-12a03.json`. A consulta de páginas e resumos foi diferenciada de leitura de texto integral; *null* representa dado não conferido.

## Estudos brasileiros localizados e aplicação permitida
| Fonte (autor, ano) | Matriz/ensaio | Resultado restrito ao estudo | Limitação crítica |
|---|---|---|---|
| Rodrigues, Carvalho e Wiest (2011), DOI 10.1590/S1516-05722011000300014 | Caldo com frango cozido, condimentos isolados; 10 avaliadores | Destaque hedônico de tomilho, alho nirá, alho-poró e pimenta dedo-de-moça | Não é charcutaria; `Ocimum selloi` nomeado "anis verde" não é `Pimpinella anisum`; ensaio antibacteriano pontual não comprova conservação |
| Borba et al. (2012), *Rev. Bras. Saúde Prod. Anim.* 13(2), 360–370 | Embutido fresco de 45 aves de descarte, controle/alecrim/cravo/orégano, 0–9 d a 4°C | Resumo indica orégano bem aceito e cravo com menores notas | Não extrapolar a peru, frango defumado ou jerky; confirmar dose, teste e dados no PDF |
| Amaral et al. (2025), DOI 10.1590/1809-6891v26e-80480P | Linguiças frescas, extrato de alecrim e aditivos tecnológicos, escala hedônica | Sem diferença significativa na aceitação geral; tratamento com lactato diferiu em sabor | Extrato ≠ erva íntegra; micro-organismos experimentais não foram inibidos significativamente |
| Bonacina, Silva e Mitterer-Daltoé (2020), DOI 10.1590/0103-8478cr20200143 | Salame tipo italiano versus linguiça colonial; CATA | Heterogeneidade sensorial e discriminação de produtos | Não compara especiarias isoladas, nem valida formulação |
| Pesquisa acadêmica brasileira (2024), registro Embrapa Alice 1160799 | Linguiça com óleos essenciais de cravo/gengibre | Resumo reporta ausência de diferença em aroma e aceitação global | Autoria a verificar; óleo ≠ especiaria; estudo de perigo específico não autoriza alegação de inocuidade |
| Preparações condimentares (2015), SciELO RBPM | Misturas com orégano, alho, cebola, coentro ou alecrim | Contexto de aceitação de misturas culinárias | Não isola efeitos individuais nem carne |
| Embutido fermentado caprino (2002), Embrapa/PAB, DOI 10.1590/S1678-3921.pab2002.v37.6451 | Teores de gordura e aceitação sensorial | Evidência contextual da influência da matriz | Não estuda especiarias e não integra catálogo atual |

## Correções interpretativas e prioridades
- **Taxonomia:** Rodrigues et al. (2011) utilizaram o nome popular "anis verde" para *Ocimum selloi*. Não relacionar os resultados ao anis *Pimpinella anisum* ou à erva-doce *Foeniculum vulgare*.
- **Sensório ≠ sanitário:** significância estatística de resultados em ensaios antibacterianos de caldo, óleos essenciais ou linguiça não constitui validação de processo cárneo, de cura ou de prevenção de botulismo.
- **Tradução sensorial:** os estudos acima sustentam aceitação hedônica em matrizes declaradas, mas não geram ainda notas olfativas universais nem ranking de harmonização entre carnes e especiarias.
- **Delineamento:** comparar testes de condimento isolado, misturas, diferentes extratos, culturas fermentativas e produtos industrializados somente após controlar diferenças de forma, processo e matriz.

## Próxima rodada e gate
Triar todas as 37 entradas da categoria `spice` do catálogo, inclusive as não mencionadas em receitas legadas, e as seis entradas complementares quando relevantes. Cobrir suínos, bovinos, ovinos e aves, fontes brasileiras e internacionais, preferindo trabalhos com teste sensorial direto e método reproduzível. Verificar metadados dos textos integrais e PDFs no projeto, preencher localizadores, amostragem, desenhos, forma, denominador, perfil de painel, limites e espécies. Um estudo publicado no Brasil só conta como evidência brasileira se a pesquisa foi realizada no Brasil.

**Gates:** `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`. Nenhuma associação promovida, dose recomendada, equivalência antimicrobiana, liberação ou alteração operacional. Preservadas P33–P60, C0–C4, preferência condicional pelo NaCl e o protótipo 12A.07 isolado.

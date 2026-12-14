# AUDITORIA 12A.03.02-M — Triagem dirigida das lacunas remanescentes

Data 02/12/2026 · baseline `f43d38887f794c2ea83ac4e3365e6a2c0efb668a` · PR #2 Draft, branch pesquisa.

## CI de entrada
Workflows **#638 e #639** encerrados em `success`, com verificação estática e navegador aprovados.

## Evidência brasileira direta da origem, sem matriz de carne
**Silveira et al. (2012), DOI 10.1590/S0103-84782012000700026**, pesquisa no Sul do Brasil, ensaio `in vitro` com óleos essenciais de plantas incluindo **louro (`Laurus nobilis`)** e **folhas de canela (`Cinnamomum zeylanicum`)**. A pesquisa documenta atividade bacteriana nas condições laboratoriais, mas não avalia sabor em produtos cárneos e tampouco demonstra proteção contra `Clostridium botulinum`, estabilidade de linguiças ou equivalência com folha de louro e canela-casca. https://www.scielo.br/j/cr/a/ks5SHYyX3LzXJFnmRLsqHHk/?lang=en

## Estudos internacionais primários e limitações
| Referência | Matriz, condimento e método | Decisão |
|---|---|---|
| *Incorporating bay leaf extract... Turkish sucuk* (2024), DOI 10.1002/fsn3.3929 | Sucuk bovino fermentado com **extrato** de folha de louro; texto PMC integral | Diferenças de aceitação limitadas à matriz/extração; não inferir inocuidade nem equivalência à folha culinária |
| Huynh, Krickmeier e Schnaeckel (2020), DOI 10.1002/jsfa.10316 | Linguiça suína **cozida** com combinações de mostarda-preta, cominho, cebola etc.; resumo PubMed | Não permite inferir contribuição individual/sinergia e não transferir quantidades para cura seca |
| *Effect of nutmeg ... cooked sausage* (2015) | Óleo essencial de noz-moscada em linguiça **cozida refrigerada**; resumo editorial | Não equivale a noz-moscada em pó, metadados incompletos e texto integral pendente |

Fontes:
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11016401/
- https://pubmed.ncbi.nlm.nih.gov/32031675/
- https://www.sciencedirect.com/science/article/pii/S0956713515000870

## Rastreabilidade de todas as 37 entradas
Cruzamento atualizado sem alterar `spice-coverage-matrix-12a03.json`, cujo `coverageState` se restringe a evidência brasileira pelo nome e fitoquímica, **não** é sinônimo da disponibilidade global de literatura.

| Indicador | Resultado |
|---|---:|
| Condimentos no catálogo | 37 |
| Com algum vínculo bibliográfico | 30 |
| Sem vínculo bibliográfico no banco | 7 |
| Vínculos brasileiros por nome | 17 |
| Vínculos internacionais por nome | 18 |
| Estudos documentais Brasil / internacional | 23 / 12 |
| Harmonização, dosagem ou segurança aprovadas | 0 |

Entradas ainda sem qualquer vínculo na base: **Pimenta-do-reino preta ou branca, Anis, Alcaravia, Macis, Estragão, Páprica não especificada, Pimenta não especificada**. A falta de vínculo não comprova ausência de trabalhos publicados, sobretudo para entradas com **nome genérico**, em que o nome botânico/formulação deve ser especificado antes de qualquer correspondência.

## Controle crítico
No estudo brasileiro de 2012, o óleo de **folha de canela** não pode ser confundido com **casca de canela** de uso culinário. Atividade microbiana in vitro não equivale a dose tecnológica e nenhum estudo desta rodada autoriza receita segura, atividade de água inferida, eliminação de sal de cura ou liberação de produto. Evidência de painel hedônico em linguiça cozida não se transporta a salame suíno maturado. A próxima pesquisa priorizará a fonte brasileira de louro/linguiça toscana e condimentos sem correspondência direta, com revisão de texto integral quando disponível.

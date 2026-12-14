# AUDITORIA — 12A.03.02 — Segunda rodada documental brasileira
Data: 01/12/2026. Baseline da rodada: `ba405dd65dea7a2de2e0547ffe74514da687cd12`.

## Escopo
Ampliação da triagem anterior com cinco estudos brasileiros relativos a carnes bovinas, ovinas, frango e mortadela. O conjunto estruturado de `data/research/harmonization-sources-12a03.json` contém **12 registros de triagem**, dos quais cinco são novos. Todos os grupos comerciais (suína, bovina, ovina e aves) possuem ao menos uma referência *contextual*. **Isso não implica cobertura de todas as 37 especiarias nem de todos os produtos ou processos.** Pesquisa internacional permanece pendente.

## Novas fontes e interpretação
| Autor (ano) | Matriz | Evidência sensorial | Limite de extrapolação |
|---|---|---|---|
| Ponsano et al. (2020, autoria integral pendente) | Hambúrguer bovino | Melhor aceitação/intenção de compra no tratamento com gengibre, segundo resumo do artigo | Produto fresco, não bresaola/charque/biltong |
| Carvalho et al. (2013) | Bovino e frango marinados | Avaliação de marinadas com especiarias e substituição parcial NaCl/KCl | Tratamento em conjunto; não efeito isolado ou validação de cura |
| Carraro et al. (2012) | Mortadela | Misturas de coentro, cebola, pimenta-branca, cardamomo e pimenta-da-jamaica atenuaram rejeição sensorial associada ao KCl | Mistura e substituição de sal são fatores concomitantes; **não** sinergia provada |
| François et al. (2009) | Embutido fermentado suíno/ovino | Inclusão de 15% de ovino melhorou cor, sabor e textura contra controle suíno naquele estudo | Estudou matriz cárnea, não condimentos; fermentação confunde odor |
| Pelegrini et al. (2008) | Salame ovino/suíno | Aceitação sensorial sob delineamento de raças e alimentação | Não isola especiarias nem valida uma receita genérica |

## Fontes diretas
- Ponsano et al. (2020): https://www.scielo.br/j/cta/a/CKDhhg4pzKTt5hxv8qjYpCB/?lang=en
- Carvalho et al. (2013): https://www.scielo.br/j/cta/a/xrmb46N8nYqnQMZt9qC83Lw/?lang=en
- Carraro et al. (2012): https://www.scielo.br/j/cta/a/rYdY8bSDNM5qYBwX4xW8ypP/?lang=en
- François et al. (2009): https://www.scielo.br/j/cr/a/SVpSMpy5h9DHZtsWRtCd4Pr/?lang=pt
- Pelegrini et al. (2008): https://www.scielo.br/j/cta/a/c5wRjW8fbQhCWWwGX75cgNf/?lang=pt

## Nota metodológica
A documentação registra atribuição, ano, URL, matriz, condições observáveis e limitações. DOI ausente e autoria incompleta permanecem `null` ou expressamente pendentes, nunca inferidos. Dados numéricos de receitas e doses permanecem **não operacionais**. A associação entre ingredientes e produto ainda é `promotedAssociations=[]`; o fato de uma mistura reduzir rejeição sensorial não demonstra interação sinérgica estatística.

As fontes relatam resultados experimentais específicos, não critérios de segurança aplicáveis a outras formulações. Preservados P33–P60, C0–C4, NaCl condicionado, protótipo 12A.07 isolado e proibição de alteração da `main`.

## Pendências
Busca internacional por matriz × condimento × apresentação × processo, conferência integral dos PDFs disponíveis no projeto, 37/37 entradas de `spice` com estados de cobertura explícitos, revisão de DOI/autoria em fontes abertas, triagem de ensaios fatoriais genuínos e auditoria de duplicações. A etapa 12A.03.03 permanece sem associação promovida.

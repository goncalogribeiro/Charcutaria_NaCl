# Auditoria 12A.03.02-E — estudos por forma e processo, sem equivalência automática

Baseline `46ec050b5be8fd79954fcbc726e22be184e69207` · branch `research/base-cientifica-v1.1` · PR #2 Draft. Pesquisa documental apenas.

## CI de entrada
Os workflows **#610 e #611** do HEAD anterior foram concluídos com `success` nos jobs estáticos e de navegador.

## Fontes brasileiras investigadas
| Fonte | Ensaio e forma exata | Conclusão admissível | Restrição |
|---|---|---|---|
| *Effect of the fruit aqueous extract of balloon pepper...* (2022), SciELO *Food Science and Technology* | Extrato aquoso de **Capsicum baccatum var. pendulum** em linguiças suínas frescais/defumadas, 51 avaliadores em escala hedônica | A formulação F2 obteve resultados altos em vários atributos; diferenças de sabor não foram significativas | Extrato **não é** pimenta-calabresa seca em flocos; sal de cura presente; nenhum processo ou dose aprovado |
| *Clean label fresh sausage: characteristics throughout its shelf life* (2024), DOI 10.1590/1678-992X-2023-0251 | Extrato fermentado de **aipo com nitrito**, mais extrato de alecrim/curry, em linguiça suína | Matriz brasileira útil para distinguir fontes vegetais de cura e efeito sensorial de sistemas com múltiplos aditivos | Aipo fermentado **não é** semente de aipo; `clean label` não implica ausência de nitrito nem NaCl exclusivo |
| *Natural colorants improved... linguiça with reduced nitrite* (2021), SciELO *Scientia Agricola* | Linguiça suína congelada com alho e pimenta-branca fixos; tratamentos variam corantes e nitrito; 80 consumidores | Registra confundimento: condimentos constantes não podem explicar diferenças entre tratamentos | Não é ensaio de alho ou pimenta-branca, nem comprovação de segurança sem nitrito |

Fontes diretas:
- https://www.scielo.br/j/cta/a/kJ9Wq4LVWHx4ZwTkBtYWdyJ/?lang=en
- https://www.scielo.br/j/sa/a/gm6dBnyxnTdYJHYRNxbTnfq/?lang=en
- https://www.scielo.br/j/sa/a/GQHMBGtsr3Xvm3tBVdTS53q/?lang=en

## Literatura internacional — primeira seleção dirigida
- *Sensory evaluation of dry-fermented sausage containing ground deodorized yellow mustard* (2013), https://pubmed.ncbi.nlm.nih.gov/24025044/ — semente moída e **desodorizada**, não semente intacta de mostarda. Autoria, DOI e país pendentes.
- *Incorporation of Trigonella foenum-graecum seed powder in meat emulsion systems with olive oil* (2022), https://pmc.ncbi.nlm.nih.gov/articles/PMC9046502/ — pó de feno-grego em emulsão, não basturma; variável física/textural, não harmonização demonstrada.
- *Type of paprika as a critical quality factor in Iberian chorizo sausage manufacture* (2019), DOI 10.1080/19476337.2019.1668861 — indexação relata diferenças entre tipos de páprica; **texto integral bloqueado nesta rodada**. País, cultivar e forma comercial exata pendentes.
- *Citrus Peel Extract Powders as Reducing Agents for Naturally Cured Pork Sausages* (2025), https://pmc.ncbi.nlm.nih.gov/articles/PMC12027098/ — pó extrativo cítrico em sistema com fonte vegetal pré-convertida de nitrito; não casca culinária, não NaCl exclusivo.

## Resultado de rastreabilidade
O catálogo mantém **37/37 entradas**; a triagem brasileira soma **20 registros** e a internacional **6**, mas nenhum dos **8 cruzamentos relacionados por espécie/forma/processo** foi convertido em associação sensorial validada. A ausência de correspondência direta por **nome exato** é preservada; identificações genéricas de `Capsicum spp.`, `Sinapis/Brassica` e `Citrus spp.` continuam abertas. A conclusão de artigo acerca de antioxidantes ou qualidade microbiológica não constitui autorização de conservação, *aw*, validade ou controle de *Clostridium botulinum*.

## Pendências
Conferir autoria e DOI onde `null`, preferir textos integrais e tabelas para cada ensaio, catalogar artigos conforme origem **real da pesquisa**, não país do periódico; buscar trabalhos brasileiros e internacionais ainda não cobertos, em especial páprica doce/defumada, mostardas por espécie, alho fresco/seco e feno-grego. Permanece `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false` e `operationalUse=false`, sem receita, dose, pareamento promovido ou alteração de `main`.

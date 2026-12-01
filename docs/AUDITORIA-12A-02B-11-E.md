# 12A.02B.11-E — Auditoria de abrangência dos quatro grupos (incremento preliminar)
Data: 2026-12-01. Branch: `research/base-cientifica-v1.1`. Baseline antes deste incremento: `a382fefa27312afe988735d4147260f6707b2b40`.

## Premissas
- Levantamento de **candidatos documentais**, não expansão de receitas, aprovação legal ou validação de segurança.
- 29 produtos históricos e 16 matérias-primas seguem selecionáveis conforme a projeção legada, sem nova dosagem e sem automatizar candidatos.
- Comparar identidade anatômica, espécie, processo, região protegida, agentes de cura e limitações antes de qualquer promoção.
- Sem inferir estabilidade, letalidade, ausência de nitritos/nitratos ou prazos seguros a partir de dados do produto acabado.

## Rastreamento dos quatro grupos
| Grupo | Lacuna identificada | Fonte primária/comercial e escopo | Resultado |
|---|---|---|---|
| Suínos | Jamón Serrano ETG ainda não relacionado como candidato | Ministério de Agricultura de Espanha, ETG Jamón Serrano, seção «Método de elaboración»: especificação descreve sais nitrificantes durante a salga. https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/etg/jamonserrano | Candidato documental, variante não compatível com NaCl como único agente de cura conforme fonte; sem universalização para todo presunto |
| Bovinos | Bündnerfleisch IGP não relacionado como candidato | BLW Suíça, especificação GGA revisada em 2017, PDF pp. 1–2 arts. 1, 3, 7–8: traseiro bovino e mistura de salga/agentes de cura; composição exata não inferida. https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf | Candidato documental; ver retificação do art. 8 abaixo: sal apenas é PERMITIDO condicionalmente, sem presunção de segurança; não traduzir cortes automaticamente |
| Ovinos | Pinnekjøtt, Kaddid/Gueddid ovino, Skerpikjøt, Ræstkjøt, Pastırma ovina e Sucuk ovino já registrados em quarentena no lote anterior; Manta ovina salgada preexistente | Teixeira et al. (2020), Foods 9:960, pp. 2–4 §2.1–2.2, PDF fornecido `foods-09-00960.pdf`. https://doi.org/10.3390/foods9070960 | **Não duplicar** registros. Alguns produtos podem conter agentes de cura adicionais; outras variantes não têm método NaCl específico conferido |
| Aves | Magret de canard séché é **produto processado**, diferente da definição europeia de matéria-prima magret | Le Gaulois, ficha de produto «Magret de Canard Séché»: formulação comercial declara nitrito de sódio e eritorbato de sódio. https://www.legaulois.fr/produits/magret-de-canard-seche | Candidato documental, variante comercial fora do escopo NaCl exclusivo; não alterar `aves-magret-de-pato` automaticamente |

## Critérios remanescentes de aceite
1. Investigar candidatos relevantes **em todos os quatro grupos** antes da expansão selecionável, incluindo duplicidades e nomes protegidos.
2. Quantificar cobertura de fontes por candidato, distinguindo fonte normativa, científica, comercial e mero resumo.
3. Conferir riscos e aditivos sem extrapolar entre espécies, cortes ou processos; registrar ausência de fonte explicitamente.
4. Reconciliar inventários, testes estáticos/browser e registrar aceite funcional explícito com ressalvas antes de harmonizações.

Status: **levantamento preliminar em andamento**, sem aceite funcional nem formulação aprovada.

## Incremento 2 — reconciliação de fontes e alternativas (2026-12-01)

### Retificação crítica da especificação suíça (BLW, 2017)
A leitura **integral da página 2** da especificação de **Bündnerfleisch GGA/IGP**, art. 8, corrigiu uma interpretação incompleta do primeiro incremento. O método usual faz referência a `Salz-Pökelstoff-Mischung`, **MAS** o artigo autoriza explicitamente usar *somente sal e especiarias* (`bloss Salz und Gewürze`), **desde que sejam garantidas a segurança do produto e as características químicas e organolépticas exigidas**. Logo, não é correto classificar a identidade inteira como incompatível com NaCl. Trata-se de compatibilidade de ingredientes **condicionada**, sem protocolo de segurança validado pelo projeto. Fonte oficial, inspeção visual PDF p. 2: https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf

### Retificação de escopo da formulação francesa de Magret séché
A declaração comercial da **Le Gaulois** contém nitrito de sódio e eritorbato, portanto **aquela variante** não cumpre NaCl exclusivo. Mas o *Cahier des charges Label Rouge LA 19/02* (2019), **PM38, PDF p.18**, inclui **sal e sal nitritado na lista de ingredientes permitidos**, sem demonstrar que o nitrito seja universalmente obrigatório. Assim, a identidade do produto não deve ser classificada incompatível apenas com base em uma marca. A especificação documenta também PM41, que é atributo de produto acabado, **não critério suficiente para validação sanitária**. Fonte oficial: https://info.agriculture.gouv.fr/gedei/site/bo-agri/document_administratif-24a8ca6e-d62c-42a2-aa0b-0fea5c51ffc2/telechargement

### Novos candidatos para completar os quatro grupos
| Grupo | Candidato | Fonte e escopo recuperado | Resultado de triagem |
|---|---|---|---|
| Suínos | Istarski pršut/Istrski pršut DOP | Registro definitivo **Regulamento UE 2015/1840**, art. 1; documento único de 2015 em texto indexado: pernil salgado com sal marinho/especiarias, seco sem defumação. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015R1840 | Ingredientes descritos compatíveis em tese; identidade DOP não comprova segurança, formulação ou permissão de uso da denominação no Brasil |
| Suínos | Drniški pršut IGP | Documento único publicado como **pedido**, OJ C 241/2015: pernil suíno salgado com sal marinho, prensado, defumado a frio e seco. https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2015_241_R_0005 | Identidade distinta por defumação; confirmação da versão atual e da íntegra da especificação pendente |
| Aves | Presunto histórico de peito de ganso | Ana Gómez-Bravo (2014), Universidade de Washington, *Converso Cookbook*: tradição culinária de peito de ganso/pato curado com sal. https://jewishstudies.washington.edu/converso-cookbook/jewish-ham-cured-duck-goose/ | Evidência cultural de identidade, não experimento ou estudo microbiológico; sem receita selecionável |

**Cobertura parcial nesta etapa:** catálogo legado 29; candidatos documentais 13, distribuídos em 3 suínos, 1 bovino, 7 ovinos e 2 aves. Todos os candidatos agora têm groupId verificado pelo teste estático. O inventário de candidatos de campo permanece espelhado integralmente no SSOT. A auditoria de exaustividade ainda está **aberta**.

**Regra de decisão adicional:** só usar `ingredient_basis_compatible_not_safety` quando o texto primário da *variante identificada* sustentar os ingredientes; não confundir compatibilidade condicional com certificação ou liberação do processo; nunca converter limites descritivos de produtos acabados em orientação sem validação.


## Novo critério de inclusão aprovado em 01/12/2026
A presença de nitrito ou nitrato na variante histórica deixa de ser **motivo suficiente para excluir a identidade de um produto**. Rótulos como “incompatível com NaCl exclusivo” permanecem **apenas descrições daquela formulação**, não veto ao cadastro ou ao estudo de alternativas. O conjunto atual de 13 candidatos é de pesquisa, **não é ranking de popularidade**; avaliações quantitativas precisam de fontes e indicadores de consumo. Nova matriz, premissas P34–P50, classes C0–C4 e gates em **[MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md)**. Nenhum dos 13 foi selecionado operacionalmente; preservar rastros de casos com nitrito/nitrato e variações NaCl, inclusive Bündnerfleisch e Magret séché.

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
| Bovinos | Bündnerfleisch IGP não relacionado como candidato | BLW Suíça, especificação GGA revisada em 2017, PDF pp. 1–2 arts. 1, 3, 7–8: traseiro bovino e mistura de salga/agentes de cura; composição exata não inferida. https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf | Candidato documental; IGP geográfica; não presumir NaCl exclusivo nem traduzir cortes suíços automaticamente |
| Ovinos | Pinnekjøtt, Kaddid/Gueddid ovino, Skerpikjøt, Ræstkjøt, Pastırma ovina e Sucuk ovino já registrados em quarentena no lote anterior; Manta ovina salgada preexistente | Teixeira et al. (2020), Foods 9:960, pp. 2–4 §2.1–2.2, PDF fornecido `foods-09-00960.pdf`. https://doi.org/10.3390/foods9070960 | **Não duplicar** registros. Alguns produtos podem conter agentes de cura adicionais; outras variantes não têm método NaCl específico conferido |
| Aves | Magret de canard séché é **produto processado**, diferente da definição europeia de matéria-prima magret | Le Gaulois, ficha de produto «Magret de Canard Séché»: formulação comercial declara nitrito de sódio e eritorbato de sódio. https://www.legaulois.fr/produits/magret-de-canard-seche | Candidato documental, variante comercial fora do escopo NaCl exclusivo; não alterar `aves-magret-de-pato` automaticamente |

## Critérios remanescentes de aceite
1. Investigar candidatos relevantes **em todos os quatro grupos** antes da expansão selecionável, incluindo duplicidades e nomes protegidos.
2. Quantificar cobertura de fontes por candidato, distinguindo fonte normativa, científica, comercial e mero resumo.
3. Conferir riscos e aditivos sem extrapolar entre espécies, cortes ou processos; registrar ausência de fonte explicitamente.
4. Reconciliar inventários, testes estáticos/browser e registrar aceite funcional explícito com ressalvas antes de harmonizações.

Status: **levantamento preliminar em andamento**, sem aceite funcional nem formulação aprovada.

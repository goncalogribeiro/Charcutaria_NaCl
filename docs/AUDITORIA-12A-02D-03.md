# AUDITORIA 12A.02D.03 — Cura indireta vegetal: síntese sanitária, toxicológica e regulatória brasileira

**Data de corte:** 01/12/2026. **Baseline:** `1d725a14b5ab6c34b7a2c41980b9031184efaa7c`. **Escopo:** interpretação jurídico-científica preliminar, vinculada às evidências 12A.02D.01–02 e 12A.02C.01–03; não constitui consultoria regulatória final, aprovação, processo validado nem licença de fabricação. Dados estruturados: `data/research/vegetable-curing-regulatory-risk-12a02d.json`.

## 1. Evidência normativa nova: minuta Anvisa de 2025
A Anvisa publicou em 26/11/2025 convite a diálogo de 09/12/2025 para a **proposta** de `Guia sobre enquadramento e regularização de extratos e concentrados vegetais usados em alimentos` ([comunicado oficial](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/participe-do-dialogo-setorial-virtual-sobre-o-guia-de-enquadramento-e-regularizacao-de-extratos-e-concentrados-vegetais); [minuta PDF](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/participe-do-dialogo-setorial-virtual-sobre-o-guia-de-enquadramento-e-regularizacao-de-extratos-e-concentrados-vegetais/guiaconcentradosvegetaispreliminar.pdf)). O documento traz **Guia XX/2025, placeholders e declaração de caráter recomendatório, não vinculante**, sem criar obrigações. **Não se encontrou publicação final específica nesta rodada**: logo, seu texto deve ser tratado apenas como interpretação proposta e não como autorização legal. O PDF foi consultado por texto extraído; inspeção visual por ferramenta de screenshot indisponível e explicitamente não alegada.

A proposta diferencia três enquadramentos possíveis: ingrediente convencional, **novo ingrediente com função tecnológica** e aditivo. As variáveis incluem finalidade, fermentação, seletividade da extração, concentração, cepas, composição, histórico de consumo e categoria. Explicita que aipo ou beterraba **fermentados para selecionar/concentrar nitrito** precisam ser caracterizados pela substância efetiva e fonte; exemplo orientativo de denominação menciona nitrito de fermentado de aipo, mas não é autorização (Anvisa, 2025, minuta, seções 4.1–4.3, 5–6, anexo).

**Consequência:** dizer que “qualquer planta pode ser empregada como tempero” não autoriza usar deliberadamente seu extrato concentrado como conservante. Igualmente, **não é cientificamente ou juridicamente defensável afirmar proibição absoluta de toda cura vegetal** sem análise da preparação, finalidade e atos vigentes. A situação correta no banco é **`productSpecificVegetalAuthorizationVerified=false`** e `approvedVegetalIngredient=null`.

## 2. Normas brasileiras obrigatórias, sem confundir guia e ato vinculante
| Fonte | Efeito tecnicamente demonstrado | Limitação |
|---|---|---|
| [Portal oficial Anvisa — Aditivos](https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/aditivos-alimentares) | Aditivo alimentar depende de autorização positiva na categoria, função e condições; RDC 778/2023 e IN 211/2023 | Nitrito INS 249/250 autorizado em alguma categoria **não autoriza por analogia extrato complexo** |
| [RDC 778/2023](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&numeroAto=00000778&orgao=RDC%2FDC%2FANVISA%2FMS&tipo=RDC&valorAno=2023) e [IN 211/2023](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&numeroAto=00000211&orgao=DC%2FANVISA%2FMS&tipo=INM&valorAno=2023) | Regras de categoria, funções, especificações e condições de uso | Texto consolidado/alterações ainda necessitam cruzamento com identidade do produto |
| [Regularização de ingredientes](https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/regularizacao-de-materias-primas-ingredientes-e-embalagens) e RDC 839/2023 citada na minuta | Ingredientes novos por processo/composição/finalidade podem exigir avaliação prévia | Não deduzir registro/isenção sem classificar preparação concreta |
| [IN MAPA 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf/@@download/file) | Copa e salame requerem agentes de cura na identidade examinada; Parma tem opcionalidade | Vegetal não é substituto legal comprovado de agente obrigatório |
| [IN MAPA 92/2020](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN922020RTCharqueCarneSalgadaMidoSalgado.pdf) | Carne salgada curada dessecada exige agentes de cura; charque não lista como obrigatório | Não confundir denominações |
| [Minuta Anvisa 2025](https://www.gov.br/anvisa/pt-br/assuntos/noticias-anvisa/2025/participe-do-dialogo-setorial-virtual-sobre-o-guia-de-enquadramento-e-regularizacao-de-extratos-e-concentrados-vegetais/guiaconcentradosvegetaispreliminar.pdf) | Apresenta **racional orientativo proposto** | **Não vinculante, incompleta e não publicada como guia final comprovado** |

A possível **dispensa de registro da categoria aditivo**, referida na orientação da Anvisa, não dispensa autorização normativa de uso nem segurança do produto fabricado. O enquadramento do ingrediente e a regularidade do produto cárneo final são verificações independentes (Anvisa, 2023–2026; MAPA, 2000; 2020).

## 3. Sete riscos separados em vez de substituição acrítica
| Domínio | Perigo | Prova que falta para produto concreto |
|---|---|---|
| Microbiológico | Esporos, crescimento e toxina de *C. botulinum* | Barreiras durante todo processo e armazenamento, não só aw final |
| Microbiológico | Enterotoxina de *Staphylococcus aureus* | Histórico de crescimento/toxinogênese antes de secagem/acidificação |
| Microbiológico | *Salmonella*, STEC e *Listeria* | Letalidade específica, controle de matéria-prima e recontaminação |
| Químico | N-nitrosaminas e outros compostos N-nitrosos | Exposição por matriz, temperatura, aminas, nitrito e condições |
| Químico | Variabilidade e contaminantes de extrato | Teor/pureza efetivos, espécie, etapa de concentração e lote |
| Regulatório | Não conformidade de função, INS ou RTIQ | Produto e extrato identificados, ato de autorização e dispositivo |
| Epidemiológico | Uso indevido de classificação IARC | Distinguir perigo, exposição e atribuição a agente isolado |

A EFSA (2017) discute nitrito, nitrosação e incerteza sobre nitrosaminas; a IARC (2010) classifica a **ingestão de nitrato/nitrito sob condições de nitrosação endógena** no Grupo 2A, enquanto a IARC/OMS classifica **consumo de carne processada** no Grupo 1. Não são classificações intercambiáveis nem provas de que uma cura vegetal previna câncer (EFSA, 2017; IARC, 2010; OMS/IARC, comunicado consultado em 2026).

**Síntese do trade-off:** uma redução nominal de nitrito proveniente de sal convencional, sem medir nitrito efetivo e sem demonstrar controle microbiológico, pode substituir um risco conhecido por outro menos caracterizado. A química de NO₂⁻ independe da origem, mas o extrato tem matriz, impurezas, variabilidade e conversão próprias (Ferysiuk & Wójciak, 2021).

## 4. Sete cenários de classificação preliminar
| Cenário | Interpretação documental, não autorização |
|---|---|
| Aipo fresco como condimento aromático | Potencial ingrediente convencional, conforme finalidade, preparo e RTIQ |
| Aipo pré-convertido/fermentado para gerar nitrito | Possível aditivo ou novo ingrediente tecnológico; **autorização específica não demonstrada** |
| Beterraba culinária para cor/sabor | Potencial convencional/novo conforme processamento e histórico |
| Beterraba fermentada deliberadamente para conservar | Função tecnológica; exige classificação e exame de composição/lei |
| Salame ou copa com vegetal no lugar de agente obrigatório | **Equivalência legal não demonstrada**, sem substituição |
| Presunto cru/Parma com extrato vegetal | Opcionalidade de nitrito no RTIQ não dispensa verificação legal e sanitária do extrato |
| Cura vegetal com outras barreiras C4 | Hipótese C3+C4 que exige ensaio específico e evidência de interação |

A matriz contém oito gates: função, processo, identidade vegetal, lista positiva, RTIQ, microbiologia, química/exposição e rotulagem/regularização; **tudo permanece condicional**.

## 5. Status de validação e próximos processos
A primeira rodada 12A.02D.01–03 está documentada: triagem ampla de 31 táxons, comparação experimental por matriz e exame jurídico-sanitário. **Permanecem pendentes** leitura integral de alterações da IN 211, eventual publicação final do guia, análise de autorização do ingrediente concreto, estudo antibotulínico para matriz e exposição a N-nitrosos. A revisão não criou dosagens nem sugeriu preparo de carne.

**Estados:** `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`. Todos os campos de ingrediente autorizado, dose, residual, eficácia botulínica, N-nitrosos e validade continuam `null`.

**Próxima frente 12A.06:** estudar processos tecnológicos por espécie, geometria, nível de manipulação, finalidade de consumo e barreiras, somente como fluxos documentais e questões bloqueantes, antes de formulação. Não alterar catálogo, receitas, código operacional ou publicação.

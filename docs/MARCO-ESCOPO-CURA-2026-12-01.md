# MARCO — Revisão de escopo: cura tecnicamente justificada (P34–P50)

**Decisão do projeto:** 01/12/2026. **Base remota reconciliada:** `104f1550308211a2a808e30826a50d9568f8c277` na `research/base-cientifica-v1.1`. **PR:** #2, rascunho, não mesclado.  
**Nome público de trabalho:** **Charcutaria Científica**. O repositório permanece `goncalogribeiro/Charcutaria_NaCl` para preservar links, IDs, histórico e integração. Nenhuma alteração de nome remoto é autorizada nesta etapa.

## Objetivo aprovado
Desenvolver uma base técnico-científica aplicada à charcutaria que **priorize NaCl exclusivo quando houver evidência suficiente de segurança e conformidade**, e **admita nitritos, nitratos e sais de cura convencionais ou estratégias alternativas quando técnica e legalmente justificáveis**. A finalidade é reduzir riscos microbiológicos, químicos e toxicológicos e preservar qualidade e identidade sensorial. **Não é uma promessa de reduzir câncer nem de obter igual segurança sem agentes de cura.**

### Regra de precedência
Este aditivo **substitui somente a proibição geral de adição intencional de nitrito/nitrato** que constava dos documentos de concepção. O princípio histórico NaCl exclusivo é preservado como **preferência de investigação**, não obrigação tecnológica. Não reinterpretar retroativamente formulações, doses e contratos de dados existentes. Preservar integralmente todas as demais premissas e restrições: P33, rastreabilidade, SSOT, quarentenas, dados ausentes, legislação e segurança transversais, mínima complexidade operacional, ausência de promoção automática e integridade dos testes.

## Premissas P34–P50
| ID | Premissa normativa para a pesquisa |
|---|---|
| P34 | Nitrito/nitrato presente na formulação histórica **não exclui a identidade cárnea** da base documental; seleção de identidade ≠ aprovação de processo. |
| P35 | Expandir candidatos com matriz multicritério **ilustrativa**, a ser calibrada com dados observáveis: popularidade/consumo 25%, representação regional/cultural 20%, qualidade de fontes 20%, diversidade anatômica/tecnológica 15%, disponibilidade da matéria-prima no Brasil 10%, relevância de pesquisa 10%. Usar `null` quando faltarem dados; não converter nota arbitrária em estatística. Evitar redundância de regiões e nomes. |
| P36 | Separar por variante: identidade, ingredientes, método, legislação, evidência de segurança e estado operacional; indicação de classe não confere autorização. |
| P37 | Vegetais usados **intencionalmente** para fornecer nitrato/nitrito correspondem a **cura indireta**, não a um processo sem agentes de cura. |
| P38 | Origem natural não implica segurança toxicológica superior; o íon nitrito não muda de identidade química por sua origem. |
| P39 | Não converter teores médios de nitrato vegetal em dose operacional, liberação de lote ou equivalência antimicrobiana sem dados e validação. |
| P40 | Precedência absoluta da segurança alimentar e conformidade frente a popularidade, tradicionalidade, marketing, redução de aditivos e conveniência. |
| P41 | Auditar abrangentemente as fontes vegetais candidatas **antes de promover** ingredientes ou dosagens, evitando retrabalho isolado. |
| P42 | NaCl exclusivo é **preferência condicionada**, e somente estratégia operacional elegível com validação adequada e conformidade. |
| P43 | Admitir agentes de cura convencionais quando a literatura, identidade de produto e requisitos legais do cenário o sustentarem; não impor nem dispensar aditivo universalmente. |
| P44 | Redução ou retirada de nitrito/nitrato não pode eliminar barreiras validadas sem substituição comprovada para aquele processo. |
| P45 | Quantidades, limites e base de cálculo dependem de função tecnológica, categoria, norma vigente, **adicionado versus residual**, método e composição; nenhum limite genérico é receita. |
| P46 | Identificar composição declarada e concentração do produto comercial de sal de cura; nomes “nº 1/nº 2” não estabelecem composição universal. |
| P47 | Registrar estratégias e variantes independentes, com citações, escopo, risco, método e status; não sobrescrever evidência original. |
| P48 | Proibida conversão automática de receita validada com agente de cura para NaCl exclusivo, vegetal ou outra tecnologia. |
| P49 | Ausência de detecção, relato de surto ou informação não é demonstração de segurança; dados não obtidos permanecem desconhecidos. |
| P50 | Avaliar conjuntamente risco microbiológico, N-nitrosos/nitrosação, processamento e exposição; evitar substituição de um risco por outro. |

## Taxonomia de estratégias (não é atestado de segurança)
| Classe | Significado | Estado de liberação inicial |
|---|---|---|
| C0 | Evidência insuficiente / estratégia indeterminada | Pesquisa, não operacional |
| C1 | NaCl exclusivo como agente de cura intencional | Somente se processo específico validado e legalmente admissível |
| C2 | Cura convencional com nitrito/nitrato definidos | Somente se processo específico validado e legalmente admissível |
| C3 | Cura indireta via fonte vegetal de nitrato/nitrito | Exige prova específica, mesma cautela toxicológica e legal |
| C4 | Outras barreiras validadas, isoladas ou combinadas | Exige conjunto de barreiras e processo documentados |

Classes não são mutuamente excludentes por nome de produto; uma variante/processo pode ser classificado com múltiplas barreiras. Até avaliação técnica **nenhum dos 29 produtos históricos ou 13 candidatos recebe classe segura**. Não associar `undetermined` de ingrediente à afirmação de segurança.

## Matriz de decisão e riscos
- **Identidade:** espécie/grupo comercial, corte, denominação geográfica protegida, mercado/país, apresentação, método histórico, fontes.
- **Popularidade:** só pontuar consumo/produção/importância comercial com indicador, período, universo, fonte e escala; se insuficiente, `null` ou apreciação qualitativa explicitamente rotulada.
- **Estratégia:** NaCl, nitrito, nitrato, sal de cura comercial e fonte vegetal indireta; registrar quando o estudo não declara composição, não assumir ausência.
- **Validade científica:** observar espécie, corte, massa, agentes de cura, temperatura, tempo, umidade, embalagem, matriz, microrganismos, desfechos e método; não extrapolar entre produtos.
- **Segurança:** botulismo/`Clostridium botulinum` e outros patógenos, barreiras e evidência de validação, possibilidade de compostos N-nitrosos, exposições e destino do produto; **não construir receitas novas com dados parciais**.
- **Legalidade:** requisitos MAPA e Anvisa em normas atualizadas para categoria, jurisdição, produção e comercialização. **Autorização de uso não equivale a obrigatoriedade**; classificação química e origem vegetal não dispensam análise normativa.
- **Controle:** campos `safetyValidation=false`, `legalApproval=false` e `operationalUse=false` mantidos onde existentes. Sem promoção por simples rótulo C1–C4.

## Fontes legais para revisão dirigida (não consolidação integral de vigência)
- Anvisa, **RDC 778/2023** e **IN 211/2023**, texto e anexos; verificar versões atualizadas por categoria e bases de limites: https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/alimentos/aditivos-alimentares
- Mudanças posteriores identificadas na IN 211, incluindo **IN 432/2026, IN 466/2026 e IN 476/2026**; exame dirigido dos anexos e validade por produto **pendente**, sem inserir limite numérico neste marco.
- IARC: classificação de carne processada e de nitrato/nitrito ingeridos em condições favoráveis à nitrosação endógena exige **distinção entre exposições e agentes**, não rótulo genérico “nitrito sempre cancerígeno”.
- Legislação brasileira de RTIQ/denominação e inspeção de origem animal, incluindo exigências próprias de cada identidade, **a conferir**.

## Cronograma e gates
| Ordem | Etapa | Entrega | Critério de passagem |
|---|---|---|---|
| 1 | **12A.02B.11-E** (em andamento) | Seleção representativa por país/região, categoria, popularidade demonstrada, diversidade e fonte; candidatos redundantes em arquivo | Matriz rastreável nos quatro grupos; 29 legados e 13 candidatos preservados; não confundir seleção com tecnologia |
| 2 | **12A.02B.12** | Aceite funcional do módulo de carnes | SSOT, limites visíveis, todos os registros/ID e testes estáticos/browser aprovados, ressalvas documentadas |
| 3 | **12A.02C** | Auditoria de sal de cura, química, riscos e regulamentação | Dossiê versionado por produto/categoria, matriz de evidências C0–C4, sem dosagem presumida |
| 4 | **12A.02D** | Fontes vegetais de nitrato/nitrito e cura indireta | Revisão ampla de espécies, partes, variação agrícola, conversão, compostos N-nitrosos, segurança e método |
| 5 | **12A.03** | Harmonização de carnes e especiarias | Depois de aceite funcional do módulo de carnes **e** de definição documental dos mecanismos relevantes |
| 6 | **12A.04** | Formulações por variante/estratégia | Exigir evidência e conformidade específicas antes de qualquer instrução operacional |
| 7 | **12A.05** | Madeiras de defumação | Diferenciar química, aplicação e perigos |
| 8 | **12A.06** | Processos tecnológicos | Análise de barreiras e de perigos para cada produto |
| 9 | **12A.07** | Maturação | Parâmetros de processos validados e lacunas |
| 10 | **12A.08** | Integração e validação final | Testes, rastreabilidade, auditoria das decisões e aceites documentados |

Numeração 12A.02C/02D e subsequentes é o **plano prospectivo aprovado**, preservando a numeração histórica nos documentos existentes. Gates de aceitação funcional e segurança são distintos; **nenhuma mudança de política torna o catálogo atual sanitariamente validado**.

## Execução autorizada e restrições preservadas
- Consultar primeiro GitHub (P33); em falha, tentar reconexão e conciliar HEAD/PR/CI; commits atômicos com `expected_sha`, sem `force`.
- Esta transição é **somente documentação/governança**; não modificar automaticamente `data/catalog/meats.js`, doses, receitas, `src/*`, testes, UI ou `sw.js`. Cache R53 preservado.
- Não realizar merge, publicação, alteração de `main` ou renomeação remota sem autorização expressa.
- Próxima ação técnica: aplicar matriz aos 13 candidatos e classificar fontes e redundâncias, registrando dados faltantes sem estimar popularidade.

## Registro de aprovação e incerteza
Mudança de escopo aprovada pelo usuário em 01/12/2026; revisão da terminologia **Charcutaria Científica** igualmente aprovada na sequência. Este marco não determina doses, regulamentação detalhada por produto, eficácia ou segurança; esses são temas explicitamente pendentes.


## Aditivo aprovado em 01/12/2026 — cronograma orientado à ciência da conservação
**A tabela histórica do cronograma acima foi substituída apenas quanto à ordem de execução**, não quanto aos identificadores nem à preservação dos registros. Nova sequência oficial e premissas **P51–P60** em **[MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md](MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md)**. Ordem: aceite funcional de carnes → fundamentos transversais 12A.02E → sais de cura 12A.02C → vegetais 12A.02D → processos 12A.06 → defumação 12A.05 → maturação 12A.07 → harmonização 12A.03 → formulação 12A.04 → integração 12A.08. **Formulações são posteriores ao estudo de barreiras e processos**. Nenhuma medição inexistente ou inferência por perda de massa pode liberar produto.

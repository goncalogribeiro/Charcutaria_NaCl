# AUDITORIA 12A.03.02-J — Leitura integral do estudo de chouriço galego fornecido pelo usuário

Data: 02/12/2026 · Baseline: `43c45e2259565e4d23dd60a1edaeb1eb57ff6c12` · PR #2 Draft · fonte primária: **PDF do usuário**, 11 páginas, SHA-256 `2224415ade28ff6dd2bf224b5ec624f29ef37d20a9fe17b066cdde0bd2133b75`.

## 1. CI anterior
Runs **#630 e #631** encerrados com **success**, ambos (static/browser) no HEAD anterior.

## 2. Identidade e desenho experimental (Rodríguez-González et al., 2025)
**Título:** *Spices affect the biochemical events taking place during the manufacture of Galician chorizo sausage*, `LWT 216, 117322`, DOI `10.1016/j.lwt.2025.117322`, Espanha (Universidade de Vigo e Centro Tecnológico de la Carne de Galicia). Recebido em 25/09/2024, aceito em 02/01/2025, publicado online em 08/01/2025.

O experimento avalia cinco lotes A–E, **três repetições reais por lote**, com amostragens em 0, 2, 5, 9, 14, 21 e 30 dias, além de 15 julgadores treinados que avaliaram oito atributos sensoriais no dia 30 em escala 0–9. A matriz é **suína**. O estudo empregou pHmetro, medidor de atividade de água, cor CIELAB, peróxidos, TBA, nitrogênio e cromatografia de aminoácidos/ácidos graxos livres.

| Lote | Especiarias e condimentos além da base de páprica doce | Interpretação experimental |
|---|---|---|
| A | Nenhum | Referência |
| B | Páprica picante em pó | Efeito da páprica picante sobre a base |
| C | Alho **fresco picado** | Efeito da adição de alho fresco sobre a base |
| D | Orégano **desidratado** | Efeito do orégano sobre a base |
| E | Páprica picante + alho fresco + orégano | Combinação de três, **não um fatorial completo** |

**Identidade e apresentação:** o artigo descreve páprica de `Capsicum annuum` e alho `Allium sativum`; orégano fornecido como `Origanum vulgare`, desidratado. A pimenta-calabresa em flocos do catálogo não pode ser equiparada à páprica picante em pó. A definição botânica geral de páprica dos autores não substitui identificação do cultivar comercial.

### 3. Resultados retirados do texto (não doses recomendadas)

| Lote | pH 21 dias | pH 30 dias | Ácidos graxos livres, mg/100 g de gordura, dia 30 |
|---|---:|---:|---:|
| A | 5,84 | 5,96 | 1410,92 |
| B | 5,73 | 5,95 | 1324,36 |
| C | 5,55 | 5,86 | 1534,36 |
| D | 5,64 | 5,93 | 1418,82 |
| E | 5,38 | 5,76 | 1827,70 |

- **Acidificação:** tratamentos C/E (com alho) tiveram pH final inferior a A/B/D (`P<0,05`). No dia 21, diferenças já eram detectadas. O pH caiu no período inicial e elevou-se parcialmente nos últimos dias.
- **Proteólise/lipólise:** alho associado ao aumento de aminoácidos livres e ácidos graxos livres. Amostras B e E apresentaram, respectivamente, 1020,83 e 1495,72 mg de aminoácidos livres/100 g de sólidos totais no dia 30; **esses não são valores de todos os grupos**.
- **Sensoriais:** C/E receberam pontuações maiores de sabor/aroma, coesão e dureza pelos 15 provadores. **Painel treinado não representa aceitação ampla do consumidor.**
- **Atividade de água:** medição direta e Fig. 1 do artigo mostram redução durante maturação; não atribuir valor numérico preciso sem tabela primária de todos os tratamentos.
- **Oxidação lipídica:** peróxidos/TBA aumentaram durante maturação, mas **não houve diferença estatisticamente significativa entre lotes ao fim (`P>0,05`)**, ou seja, os condimentos adicionais não demonstraram proteção antioxidante mensurável nas quantidades e condições experimentais.

## 4. Hipóteses e condições de não transferência
Os autores sugerem estímulo da microbiota fermentativa pelo alho, mas **não realizaram estudo microbiológico para verificar esse mecanismo**. A interação da ANOVA entre **tempo e tratamento** não prova *sinergia* entre especiarias. Para isso, faltam combinações fatoriais que permitam estimar interação `alho×orégano×páprica picante`.

A formulação do artigo informa sal comum, não estabelece, por isso, eficácia de NaCl isolado como barreira. **Não foram validados botulismo, patógenos relevantes, limites de segurança de aw/pH ou vida útil para o projeto**. Concentrações, temperaturas e umidades da experiência estão armazenadas somente como descrição histórica da pesquisa, bloqueadas para qualquer uso em receita.

## 5. Fontes e localização
Documento `1-s2.0-S0023643825000064-main.pdf` entregue pelo usuário: p.1 título/abstract; p.2 Tabela 1 e preparação; p.3 métodos sensoriais e ANOVA; p.4 Figura 1/aw e pH; p.6-7 proteólise/lipólise; p.8 Figura 6; p.9 conclusões. DOI https://doi.org/10.1016/j.lwt.2025.117322.

O arquivo `data/research/galician-chorizo-primary-extraction-12a03.json` documenta todos os valores, fonte SHA-256, páginas e gates negativos. Preservar arquivo original do usuário na gestão documental; o próprio PDF **não foi incluído em binário neste commit**.

## 6. Situação e próxima prioridade
Etapa **12A.03.02** permanece em pesquisa. O estudo galego agora possui texto integral; bibliografia de mostarda desodorizada e outras lacunas permanecem. Nenhum score de harmonização, dosagem, classificação de alimento seguro ou integração operacional foi aprovado. Priorizar estudos diretos brasileiros por matriz e forma, depois metodologia de 12A.03.03.

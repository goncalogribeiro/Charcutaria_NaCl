# AUDITORIA 12A.03.02-G — Normalização bibliográfica verificável

**Data de referência:** 01/12/2026 (Brasil) · **Base:** `5e146b0238950c664944b92fc24219ee2bbdbc2b` · **Branch:** `research/base-cientifica-v1.1` · PR #2 Draft.

## 1. Estado inicial da CI
Os workflows **#620 e #621** do commit `5e146b0238950c664944b92fc24219ee2bbdbc2b` finalizaram **success** com testes estáticos e de navegador aprovados. A regressão de asserções fixas em #612–#619 foi encerrada na versão anterior, sem afetar `main`.

## 2. Revisão de metadados diretamente verificáveis
| Fonte | DOI confirmado | País da realização | Evidência e restrição |
|---|---|---|---|
| *Sensory Evaluation of Dry-fermented Sausage Containing Ground Deodorized Yellow Mustard* (2013) | **10.1111/1750-3841.12252** | indeterminado | Metadados editoriais e resumo PubMed; não afirmar leitura integral, país ou identidade de cultivar |
| Kim et al. (2016), *Beneficial Effects of Traditional Seasonings on Quality Characteristics of Fermented Sausages* | **10.5713/ajas.15.0738** | Coreia do Sul | Texto completo PMC e metadados PubMed; estudos com temperos individuais em embutido fermentado, não equivalência com pimenta-calabresa |
| *Citrus Peel Extract Powders as Reducing Agents for Naturally Cured Pork Sausages* (2025) | **10.3390/foods14081397** | Coreia do Sul | Artigo integral e afiliação coreana; pó de extrato de casca + **repolho chinês pré-convertido fornecedor de nitrito**; não é NaCl exclusivo |
| Pereira et al. (2019), *Type of paprika as a critical quality factor in Iberian chorizo sausage manufacture* | **10.1080/19476337.2019.1668861** | Espanha | Autoria/afiliação conferidas em registros editoriais e manuscrito institucional da Universidade de Extremadura; secagem defumada, em estufa e ao sol; não equivaler pápricas comerciais diferentes |
| Freschi et al. (2023), *Sensory Profile and Consumer Liking of Sustainable Salamis...* | **10.3390/foods12051089** | Itália | Autoria completa em texto integral; 10 produtos, temperos e carnes variáveis. O estudo adicionou nitrito de sódio nos lotes; preferência de erva-doce+pimenta não comprova sinergia nem conservação só com NaCl |

## 3. Fontes primárias e localizadores
- https://pubmed.ncbi.nlm.nih.gov/24025044/ — entrada bibliográfica e resumo do artigo de mostarda; texto integral não verificado.
- https://pubmed.ncbi.nlm.nih.gov/26954136/ — DOI Kim et al. (2016); texto integral: https://pmc.ncbi.nlm.nih.gov/articles/PMC4932572/
- https://pmc.ncbi.nlm.nih.gov/articles/PMC12027098/ — cítricos: formulação e fonte vegetal de nitrito, afiliações.
- https://dehesa.unex.es/bitstreams/63ff2ef9-6d09-4252-bc70-be74b765e60c/download — manuscrito institucional de páprica; conferir páginas de materiais e resultados antes de qualquer extração numérica.
- https://www.mdpi.com/2304-8158/12/5/1089 — autores, formulações, ingredientes de cura e estudo sensorial de salame.

## 4. Auditoria dos limites
O registro preserva `country=null` onde não foi possível confirmar afiliação. Dados de resumo não são rotulados como texto integral. Formulações com nitrato/nitrito vegetal ou nitrito convencional não são reclassificadas como NaCl exclusivo. A inserção de DOI não valida segurança, doses, associação sensorial ou harmonização.

**Contagem documental inalterada:** 21 fontes brasileiras, 9 fontes internacionais, 37 condimentos cadastrados. As referências continuam sendo **triagem**, não validações científicas independentes. Nenhuma alteração no catálogo operacional, protótipo de maturação, `main` ou estados C0–C4.

## 5. Próximos passos
Conferir autoria e DOI restantes, prioridade aos estudos originais brasileiros com matriz sensorial controlada, examinar os PDFs fornecidos no projeto, resolver metadados de mostarda e feno-grego, e depois preparar comparação metódica para 12A.03.03 **sem promover scores ou receitas**.

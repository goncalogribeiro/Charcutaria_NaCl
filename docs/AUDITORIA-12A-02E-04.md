# 12A.02E.04 — Gradientes internos e cinética de secagem

**Data:** 01/12/2026. **Baseline:** `42b38b85d6b211ba4908e66e5e1c533692490ee3`. Dossiê científico-documental; não oferece temperatura, UR, duração, dose ou fim de processo seguro.

## Evidência conferida por alcance
- **FAO, Guidelines for slaughtering, meat cutting and further processing:** trecho sobre embutidos secos registra que **secagem excessivamente rápida causa crosta externa** e pode impedir a secagem da região interna, ao passo que umidade ambiental excessiva favorece microrganismos superficiais. Trata-se de mecanismo tecnológico, não de regra de processo (FAO, documento técnico). https://www.fao.org/4/t0279e/T0279E06.htm
- **Drying dynamics of meat highlighting areas of relevance to dry-aging of beef** (2021), DOI 10.1111/1541-4337.12845: revisão científica trata gradientes centro-superfície, modelos de Fick, resistência interna/externa, geometria tridimensional e encolhimento. Trechos indexados e resumos foram examinados; **não declarar leitura integral de todas as seções**. https://doi.org/10.1111/1541-4337.12845
- **Drying modelling of defrosted pork meat under forced convection conditions** (2011), PubMed 21334143: resumo indexado de comparação de quatro modelos com/sem encolhimento e resistência externa. Evidencia necessidade de declarar hipóteses, não coeficientes transferíveis. https://pubmed.ncbi.nlm.nih.gov/21334143/
- **Influence of meat sample geometry on dehydration dynamics during dry-aging of beef** (2023), PubMed 37207552: resumo indexado relaciona geometria e dinâmica de secagem e declara medições de umidade, aw e LF-NMR por região; a transferência para charcutaria seca **não é direta**. https://pubmed.ncbi.nlm.nih.gov/37207552/
- **Mathematical Modeling of Goat Meat Drying Kinetics with Thermal Oscillations** (2024): trecho indexado sobre influência de temperatura e modelos em carne caprina; artigo integral não consultado; não extrapolar a ovinos. https://pmc.ncbi.nlm.nih.gov/articles/PMC11640360/
- **Manufacture of dry-cured ham: A review. Part 2. Drying kinetics, modeling and equipment** (2014), SINTEF: referência institucional de revisão de presuntos, texto completo ainda não auditado. https://www.sintef.no/en/publications/publication/0198cc50009f-d39f1646-3b48-4ebd-be3c-977692da7951/

## Matriz conceitual
| Variável | Efeito ou preocupação relevante | O que NÃO se conclui |
|---|---|---|
| Espessura e relação área/volume | Percurso de difusão, heterogeneidade centro-superfície | Prazo de cura ou secagem seguro sem validação |
| UR ambiente | Força motriz ambiental e risco de secagem desequilibrada | aw interna igual à UR instantânea |
| Temperatura e ventilação | Resistências de transporte e condições de crescimento microbiano | Temperatura de processamento recomendada |
| Sal e distribuição | Retenção/redistribuição de água e solutos | Penetração homogênea a partir do sal inicial |
| Crosta superficial (*case hardening*) | Possível bloqueio/retardo da perda interna de água | Produto estável porque a superfície está dura |
| Encolhimento e geometria variável | Limita modelos que assumem forma imutável | Coeficiente de difusão aplicável a todas as espécies |
| Perda global de massa | Indicador de tendência/rendimento | aw central, letalidade, esterilidade ou segurança |

## Monitoramento pragmático, sem confundir com validação
Registrar massa e perda relativa, tempo, geometria inicial e observada, temperatura, UR, localização dos instrumentos e história de interrupções; quando o objetivo depender de aw/umidade **do centro ou da superfície**, exigir a respectiva análise apropriada. Nenhum instrumento é obrigatório para mera consulta cadastral, mas o não conhecimento da variável impede afirmar segurança baseada nela.

## Aplicação por grupo do catálogo
- **Suínos:** presuntos inteiros e embutidos de diâmetro distinto; não aplicar equações de carne moída a músculos inteiros.
- **Bovinos:** dados de *dry-aging* não equivalem automaticamente a cura por NaCl/defumação.
- **Ovinos:** manta e Pinnekjøtt precisam distinguir apresentações, espessuras e preparo posterior; estudos caprinos fornecem apenas analogia metodológica.
- **Aves:** pele/gordura e anatomia de magret exigem fontes próprias; não transplantar difusão de presunto suíno.

## Estado de evidência e gate
O inventário `data/research/conservation-drying-12a02e.json` registra oito relações, sete fontes e oito variáveis de monitoramento. Trata-se de **triagem documental inicial 02E.04**, não estudo experimental, sistema HACCP ou modelo numérico validado. Mantêm-se `safetyValidation=false`, `legalApproval=false`, `operationalUse=false` e valores críticos `null`.

**Próximo passo:** 12A.02E.05 — tecnologia de barreiras e comparação de funções por tipo de processo, sem prescrição de doses, tempos ou temperatura. 12A.02E.04 permanece aberta para avaliação de artigos integrais e dados quantitativos específicos.

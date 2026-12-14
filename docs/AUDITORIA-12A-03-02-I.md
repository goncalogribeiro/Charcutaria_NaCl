# AUDITORIA 12A.03.02-I — conflitos de tratamento e metadados institucionais

**Base:** `ea465c1b3b0a0cfae4d246cedf69db9fa6cb47d6` · **Data:** 02/12/2026 · **Escopo:** revisão documental não operacional.

## CI do HEAD anterior
Runs #626 e #627 concluíram `success` no HEAD de entrada. PR #2 segue Draft, sem merge.

## Estudo brasileiro de coentro — correção do erro de identificação no resumo
- **Marangoni e Moura (2011), DOI 10.1590/S0101-20612011000100016:** o resumo define coentro como T3, mas a **metodologia** define T2 como coentro, T3 como BHT e T4 como a combinação; a seção de resultados atribui a T2 as notas sensoriais reduzidas de ranço.
- **Marangoni e Moura (2011), DOI 10.1590/S0101-20612011000100017:** artigo acompanhante de atividade antioxidante confirma a identidade dos tratamentos T2/T3 pelos métodos e pelo resultado e reporta **ausência de sinergia antioxidante** no contraste combinado. Este artigo provavelmente relata lote/série experimental relacionados, **não é replicação científica independente**.

| Tratamento | Identificação apoiada por métodos e resultados |
|---|---|
| T1 | Controle sem os antioxidantes comparados |
| T2 | Óleo essencial de coentro |
| T3 | BHT |
| T4 | Óleo essencial de coentro + BHT |

**Decisão de qualidade:** `sourceConflict.resolved=true` somente para o identificador T2/T3, com `abstractStillIncorrect=true`. Não removemos a trilha de auditoria. Não importamos as concentrações experimentais e não extraímos segurança sanitária de TBARS, peróxidos, sabor rançoso ou alegação de vida útil. O controle por agentes de cura e parâmetros específicos ainda deve ser validado por outras fontes.

**Primárias:** https://new.scielo.br/j/cta/a/WPSRcxFCsKrWwKFP4hGdjVn/?ilang=en&lang=en ; https://www.scielo.br/j/cta/a/sv7sCCqHWjvTbYx9XTkmHsm/?lang=en .

## Registro institucional do estudo de chouriço galego
**Rodríguez-González, M.; Purriños, L.; Martínez, S.; Carballo, J. (2025)**, *Spices affect the biochemical events taking place during the manufacture of Galician chorizo sausage*, LWT **216**, DOI **10.1016/j.lwt.2025.117322**, país **Espanha** (Universidade de Vigo). O catálogo institucional confirma título/autoria/DOI/ano; o resumo do editor informa cinco tratamentos com páprica doce, picante, alho e orégano, em triplicata. **O texto integral ainda não foi conferido**; não atribuir diferenças hedônicas, diferenças significativas, sinergia, dose ou segurança.

**Fontes:** https://portalcientifico.uvigo.gal/documentos/6796b41fc8fe9e4224769227 ; https://www.sciencedirect.com/science/article/pii/S0023643825000064 .

## Continuação
Fontes de triagem passam a **22 brasileiras + 9 internacionais**; o número de grupos experimentais independentes pode ser **menor** que a contagem de artigos. Os 37 condimentos seguem catalogados, sem associações ou dosagens promovidas. Buscar texto integral autorizado da publicação galega; avaliar detalhadamente estudos brasileiros restantes sem confundir fruta/óleo essencial/extrato; revisar riscos e controle da cura sob premissas C0–C4. Nenhuma mudança de `main` ou de produto operacional.

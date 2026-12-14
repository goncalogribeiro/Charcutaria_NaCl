# AUDITORIA 12A.03.02-K — Identificabilidade de efeitos sensoriais para a futura 12A.03.03

Data: 02/12/2026; base: `01a4e7d7f35c8a2a1531f9d689dd570d10002f56`. **Preparação metodológica, não encerramento da 12A.03.02 ou aprovação da 12A.03.03**.

## CI e proveniência
- Workflows de entrada #634/#635: ambos `success`, jobs static/browser aprovados.
- Rodríguez-González et al. (2025), `LWT 216, 117322`, DOI `10.1016/j.lwt.2025.117322`, fornecido em PDF original de 11 páginas. Hash SHA-256: `2224415ade28ff6dd2bf224b5ec624f29ef37d20a9fe17b066cdde0bd2133b75`.
- Fonte: `1-s2.0-S0023643825000064-main.pdf`, especialmente **Tabela 1, página 2**, e análise sensorial **seções 2.6 e 3.4, páginas 3 e 8**, conclusões p. 9.

## Tratamentos observados e células inexistentes
Páprica doce é base constante; fatores adicionais binários H = páprica picante **em pó**, G = alho **fresco picado**, O = orégano **desidratado**.

| Célula HGO | Lote | Interpretação |
|---|---|---|
| 000 | A | Referência com páprica doce |
| 100 | B | H adicionado |
| 010 | C | G adicionado |
| 001 | D | O adicionado |
| 111 | E | H, G e O adicionados |
| 110 | **ausente** | H+G sem O |
| 101 | **ausente** | H+O sem G |
| 011 | **ausente** | G+O sem H |

Dos oito pontos de um fatorial completo `2^3`, o estudo tem cinco células. O modelo com intercepto, três efeitos principais, três interações duplas e uma tripla possui **8 parâmetros para 5 células distintas**, logo não permite identificá-los simultaneamente. Repetir cada lote três vezes melhora a estimativa de variação experimental **dentro das células observadas**, mas não cria as três células ausentes.

## Contrastes admissíveis versus não admissíveis
| Contraste | O que representa | O que **não** autoriza |
|---|---|---|
| B−A | H adicionado isoladamente à base | Efeito médio geral da páprica picante em outros contextos |
| C−A | G adicionado isoladamente à base | Doses de alho para outros produtos; eficácia antimicrobiana |
| D−A | O adicionado isoladamente à base | Equivalência de óleo essencial, extrato ou orégano seco |
| E−A | Mistura H+G+O adicional | Sinergia ou contribuição individual de cada ingrediente na mistura |
| E−C | H+O adicionados **juntos** à base com alho | Efeito individual de H ou O na presença de alho |

A interação `tempo×tratamento` referida na ANOVA do artigo corresponde à diferença de **trajetórias de maturação entre formulações**, e **não** a interação específica `alho×orégano×páprica picante`. Para estimar interações sensoriais específicas, é necessário delineamento que identifique efeitos principais/interações, medição em réplicas independentes e análise apropriada. O texto experimental **não** calcula coeficiente de sinergia.

## Efeito sensorial versus segurança alimentar
A maior pontuação de sabor/aroma de C/E por painel treinado (Rodríguez-González et al., 2025) é evidência **daquela matriz suína e processo**, não ranking universal de ingredientes. Dados físico-químicos não estabelecem controle contra `Clostridium botulinum` ou ausência de nitrito/nitrato; teor de sal, temperaturas e outras condições descritas no estudo **não são receita segura**. Não extrapolar para aves, bovinos, ovinos, inocuidade ou legislação brasileira.

## Continuação
Prosseguir na triagem dos **37 condimentos**, revisar estudos nacionais por forma e matriz, e só então desenhar a 12A.03.03 como critérios de **comparabilidade de evidências**, sem pontuar harmonizações prematuramente. Campos de validação, associações e dosagens permanecem bloqueados.

# AUDITORIA 12A.06.02 — Métodos tecnológicos, metrologia e barreiras

**Corte:** 01/12/2026. **Baseline:** `0e77c1b4cb275bb67087d0f5e1f0cbf18a4a822c`. **Natureza:** investigação documental sem receitas, dosagens, limites críticos, instruções de fabricação ou aprovação de processo. Matriz estruturada: `data/research/meat-process-technology-12a06.json`.

## Princípio de validação

O Codex (CXC 1-1969, edição acessada, Anexo II) inclui confirmar o fluxograma no local, analisar perigos e validar limites críticos, enquanto o USDA-FSIS (2023, Apêndice 15) distingue os dados científicos do processo dos registros da execução na instalação. O USDA-FSIS (2021, Apêndice B) separa estabilização por resfriamento da letalidade do aquecimento. Essas fontes internacionais **não fornecem aprovação automática para uma formulação brasileira**.

Os textos de PDF foram consultados por extração, e as tentativas de screenshot não estavam disponíveis nesta sessão; não se alega análise visual. A FAO distingue medição rotineira útil de análises especializadas quando uma afirmação de segurança depende delas.

## Oito módulos comparados

| Módulo | Mecanismo investigado | Equívoco a evitar | Necessidade de validação |
|---|---|---|---|
| Salga seca | Difusão de NaCl, distribuição e efeito potencial sobre aw | Sal na superfície não comprova centro protegido | Sal aquoso/aw e gradientes, quando relevantes |
| Salga por equilíbrio | Partição/migração de soluto | Massa de sal formulada não é concentração em água do alimento | Composição efetiva e homogeneidade |
| Salmoura | Transferência entre banho e tecido | Concentração do banho não equivale à do centro | Qualidade do banho, difusão e amostragem |
| Fermentação | Culturas, acidificação e barreiras | pH final não documenta a trajetória; acidificação não é letalidade | pH–tempo–temperatura, patógenos e enterotoxina |
| Secagem | Transferência de água e gradientes | Perda de massa e UR não estimam automaticamente aw | aw real, história e centro/superfície |
| Cocção | Letalidade pelo histórico térmico | Uma temperatura pontual não prova inativação | Agente-alvo, ponto frio e curva temporal |
| Resfriamento | Estabilização contra crescimento | Cocção validada não valida resfriamento | Curva e esporulados do processo |
| Maturação e embalagem | Evolução das barreiras, recontaminação | Vácuo, aparência e tempo não provam estabilidade | Condição de conservação e perigo pós-processo |

A distinção entre aw e umidade e entre concentração da salmoura e sal na fase aquosa é explicitada pela FAO (manual de conservação) e pelo USDA-FSIS (2023). Dados não mensurados continuam desconhecidos, inclusive diante de modelos teóricos.

## Nove classes instrumentais

| Recurso | Observação útil | Conclusão que não autoriza sozinho |
|---|---|---|
| Balança | Massa e tendência temporal | aw e letalidade |
| Termômetro/registrador | Temperatura no ponto observado | História térmica completa ou letalidade |
| Termohigrômetro | UR e temperatura ambiente | aw e temperatura interna |
| Registro de lote e tempo | Rastreabilidade | Inocuidade |
| Medição geométrica | Espessura e forma | Difusão completa |
| pHmetro apropriado | pH da amostra | Acidificação histórica e segurança |
| Analisador de aw | aw da amostra e temperatura mensurada | Toxina prévia ou centro não representado |
| Análise de sal em fase aquosa | Fração de NaCl relativa à água | Estabilidade sem outros controles |
| Avaliação especializada | Desfecho microbiológico ou químico definido | Segurança universal sem plano |

A FAO indica que métodos simples são úteis para muitos controles, mas toxinas e resíduos requerem técnicas específicas (FAO, manual de controle de qualidade). **Instrumentação proporcional** não significa dispensar evidência necessária à validação.

## Oito bloqueios técnicos

1. aw, umidade, UR e perda de massa são grandezas distintas.
2. NaCl formulado, NaCl no banho e sal na fase aquosa da carne não são intercambiáveis.
3. Superfície e centro não são homogêneos por presunção.
4. A trajetória até o estabelecimento de barreiras importa para formação de toxina.
5. Inibição microbiana não é automaticamente letalidade.
6. Letalidade e estabilização são verificações diferentes.
7. Pronto para consumo (RTE) não equivale a alimento que exige cocção.
8. Vácuo, aparência e prazo alegado não estabelecem estabilidade.

## Referências rastreáveis

- [USDA-FSIS (2023)](https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf), Apêndice 15, variáveis observadas por etapa.
- [USDA-FSIS (2021)](https://fsistraining.fsis.usda.gov/pluginfile.php/17042/mod_resource/content/2/Appendix-B.pdf), Apêndice B, estabilização.
- [Codex (CXC 1-1969, edição consultada)](https://www.fao.org/fao-who-codexalimentarius/sh-proxy/pt/?lnk=1&url=https%253A%252F%252Fworkspace.fao.org%252Fsites%252Fcodex%252FStandards%252FCXC%2B1-1969%252FCXC_001e.pdf), Anexo II, APPCC.
- [FAO, secagem e salga](https://www.fao.org/4/x6932e/X6932E02.htm), [qualidade](https://www.fao.org/4/x6932e/X6932E05.htm), [calor](https://www.fao.org/4/x6932e/X6932E03.htm) e [embalagem](https://www.fao.org/4/x6932e/X6932E04.htm).
- [MAPA IN 92/2020](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN922020RTCharqueCarneSalgadaMidoSalgado.pdf) e [IN 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf/@@download/file), identidade dos produtos; sem pressupor que cumprimento de RTIQ comprova segurança.

**Resultado:** 8 módulos, 9 instrumentos, 8 bloqueios e 9 fontes. `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`; parâmetros, receitas e aprovação permanecem `null`.

**Próximo passo: 12A.06.03**, rastreabilidade por variante e lacunas de evidência, sem alterar catálogo operacional nem criar instruções de preparo.

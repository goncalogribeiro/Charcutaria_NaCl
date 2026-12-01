# 12A.02E.01 — Inventário metrológico de conservação e atividade de água

**Data:** 01/12/2026. **Base GitHub:** `fbe8cc198041946eb5d53118dd0f80edc0a8c0d9`; etapa **documental**, subsequente ao aceite funcional restrito 12A.02B.12. **Objetivo**: distinguir grandezas observáveis, indicadores e evidências de barreiras antes de propor formulações. Inventário estruturado em `data/research/conservation-metrology-12a02e.json`.

## Fundamentos conferidos em fontes externas
- **FDA (1984, guia técnico):** a atividade de água é a razão entre pressões de vapor da água no alimento e da água pura sob a mesma temperatura, no equilíbrio. Não se confunde com quantidade total de água. https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/inspection-technical-guides/water-activity-aw-foods
- **USDA-ARS (s.d.):** quantidade de água e disponibilidade de água para microrganismos são diferentes. https://pmp.errc.ars.usda.gov/WaterActivity.aspx
- **ISO (2017), ISO 18787:2017:** o **resumo público** apresenta requisitos gerais para determinar aw no intervalo 0–1, **não é a íntegra do método**; não atribuir procedimentos ou critérios de conformidade não observados. https://www.iso.org/standard/63379.html
- **Manitoba Agriculture (s.d.):** teor de umidade total é uma grandeza composicional distinta da atividade de água. https://www.gov.mb.ca/agriculture/food-safety/education-resources/water-content-water-activity.html
- **FAO (manual técnico):** secagem, aw, acidez, sal e aditivos podem atuar como barreiras combinadas; a secagem prolongada enquanto aw ainda está elevada pode permitir deterioração, de modo que redução final de massa não equivale a proteção durante todo o percurso. https://www.fao.org/4/x6932e/X6932E05.htm
- **USDA-FSIS (2023), FSIS-GD-2023-0002:** guia sobre produtos fermentados, salgados e secos prontos para consumo. Introdução e descrição dos riscos encontrados em fonte indexada; **a leitura integral de tabelas não foi realizada nesta rodada**. https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf

## Matriz de grandezas, instrumentos e limitações
| Grandeza | Unidade | Medição ou registro | Interpretação e restrição |
|---|---|---|---|
| Atividade de água (aw) | adimensional, 0–1 | Medidor/metodologia adequada à matriz; documentar temperatura e amostragem | Indício termodinâmico para crescimento; **não comprova letalidade ou ausência de toxinas** |
| Umidade total | % m/m ou g/100 g | Análise composicional adequada; explicitar base úmida/seca | Água total, não se converte automaticamente em aw |
| Umidade relativa do ar (UR) | % UR | Termohigrômetro, tempo e posição | Controle ambiental; não é a aw de produto em secagem fora de equilíbrio |
| Perda de massa | % | Balança, tara, momento, massa inicial e atual | Indicador de rendimento/desidratação, **não autorização para consumo** |
| Sal na fase aquosa (WPS) | % m/m sal/(sal+água) | Exige dados analíticos de sal e umidade na mesma base | Diferente de sal adicionado e de aw; não calcular usando apenas receita |
| pH | adimensional | Método e instrumento adequados à matriz | Barreira isolada insuficiente |
| Temperatura | °C | Sensor da câmara e, quando pertinente, da peça | Necessária história térmica e da localização |
| Tempo | min, h, dias | Registro por etapa, com interrupções | Isoladamente não demonstra controle microbiano |
| Geometria | mm, cm | Espessura, orientação e localização | Relevante aos gradientes de secagem e difusão; não prova aw do centro |

## Regras que o projeto deve respeitar
1. **Proibir inferência de aw a partir de perda de peso**, a menos que um modelo tenha validação específica para a matriz e processo; mesmo modelos exploratórios não substituem medição requerida.
2. A relação termodinâmica entre aw e umidade relativa **de equilíbrio** requer sistema equilibrado, mesma temperatura e condições apropriadas. A UR ambiente instantânea de câmara **não é** a aw do alimento.
3. Teor de sal adicionado, sal em fase aquosa e atividade de água são métricas diferentes; a absorção de sal e redistribuição de água não podem ser inferidas só da dose inicial.
4. **Segurança depende do histórico do processo**: temperatura, tempo, espessura, embalagens, acidez, sal, tratamento térmico, origem da carne e perigos definidos. Um valor final de aw não demonstra que toxina não se formou antes da secagem.
5. **Métodos de rotina simples** (balança, termohigrômetro, sonda) poderão ser empregados para monitoramento; **quando a conclusão depende de aw/pH/análises, a falta do ensaio limita a conclusão**, não justifica imputação.
6. Limiares de órgãos estrangeiros não se aplicam automaticamente ao Brasil; consultar MAPA/Anvisa e RTIQ por categoria antes de qualquer uso normativo.
7. Em produtos prontos para consumo e produtos destinados à cocção, riscos e critérios diferem; não generalizar Pinnekjøtt, Magret, presuntos e manta ovina.
8. Todo dado não obtido deve permanecer `null` ou `not_verified`, e nenhum registro documental recebe `safetyValidation=true`, `legalApproval=true` ou `operationalUse=true`.

## Relação com o cronograma e lacunas
**02E.01**: levantamento inicial de terminologia, fontes e instrumentos **concluído documentalmente**, com texto integral de norma ainda pendente. **02E.02–02E.07**: abertos. Próxima investigação: matriz perigo × produto × operação × barreira × evidência, usando dados específicos por microrganismo e condição; evitar valores universais de aw.

**Observação de direitos de acesso:** a ISO 18787:2017 foi verificada apenas por resumo público. Não reproduzir nem afirmar conformidade com métodos completos sem consultar a publicação integral.

**Este documento não propõe limiar de segurança, receita, tempo ou método validado de cura.**

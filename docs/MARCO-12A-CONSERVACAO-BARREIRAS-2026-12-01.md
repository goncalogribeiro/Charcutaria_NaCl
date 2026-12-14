# Marco complementar 12A — Conservação, atividade de água e sequência tecnológica
**Decisão aprovada:** 01/12/2026, após discussão técnica com o responsável pelo projeto. **HEAD anterior:** `6780cd56618aa9dca2a99b78b2d0761fdb3c8d16`; branch exclusiva `research/base-cientifica-v1.1`, PR #2 draft. **Natureza:** atualização de planejamento e requisitos científicos, **não** validação de processo e **não** implantação de funcionalidade.

## Precedência e limites
- Este marco **altera prospectivamente a ordem de execução** do cronograma no [MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md), **sem renumerar arquivos históricos**. Mantém P33 e P34–P50, critérios e rastreabilidade.
- Os processos de conservação devem ser estudados **antes** de formular, adaptar ou recomendar receitas; a atividade de água e os perigos microbiológicos devem informar a decisão sobre nitrito/nitrato e NaCl exclusivo, nunca o contrário.
- O aceite funcional do módulo de carnes 12A.02B.12 não é aprovação de receitas legadas ou de candidatos. O marco de processos 12A.06 é **antecipado na execução**, não renumerado.
- Não exigir recursos laboratoriais de rotina para simples registro/consulta. **Contudo, não substituir medições necessárias à validação**: quando aw, pH, letalidade ou microbiologia forem necessários e não disponíveis, marcar **não verificado / não aprovado**, jamais inferir segurança.

## Novas premissas P51–P60
| ID | Premissa |
|---|---|
| P51 | **Teor de umidade, atividade de água (aw), umidade relativa (UR) e perda de massa são grandezas diferentes**; documentar unidade, método, local, temperatura e momento da medição. |
| P52 | aw é relevante para o crescimento microbiano, **mas valor isolado não garante ausência de patógenos, toxinas pré-formadas ou estabilidade**. Avaliar pH, temperatura, tempo, sal na fase aquosa, tratamentos térmicos, embalagem e outros fatores. |
| P53 | **Proibir derivação automática de aw, pH ou liberação sanitária a partir de perda percentual de massa**. Modelos de inferência só poderão ser estudados com validação para matriz e processo específicos, com incerteza explícita, nunca como substituto de medição requerida. |
| P54 | Adotar **tecnologia de barreiras** como estrutura de avaliação, exigindo justificativa por perigo, etapa, tipo de produto, finalidade de consumo (cru/pronto para consumo versus requer cocção), condições de armazenamento e embalagem. |
| P55 | Mapear **salga seca, salga por equilíbrio, salmoura, secagem, fermentação, cura convencional/indireta, defumação a frio/quente, cocção, refrigeração e maturação**. A função e o efeito variam entre processos; não presumir equivalência. |
| P56 | Monitorar de forma prática massa, tempo, temperatura, UR e características geométricas, associadas a instrumentos e registros; pH, aw, medições de temperatura interna e análises específicas entram quando aplicáveis. **Ausência de instrumento necessário implica limite explícito de validação**. |
| P57 | Separar **indicadores operacionais** (ex.: perda de massa, curvas e taxa de secagem) de **critérios de aceitação microbiológica/legais**, definidos apenas com norma e validação do processo. |
| P58 | Investigar gradientes internos de umidade, transporte de massa e **endurecimento superficial**; peso final e aparência da superfície não demonstram homogeneidade ou segurança. |
| P59 | Para estratégias C1–C4, identificar **barreiras e riscos de retirar ou substituir agentes de cura** antes de propor ingredientes ou dosagens; distinguir eficácia experimental de produto validado. |
| P60 | Cada processo/variante deve possuir **estado de evidência verificável**, barreiras, controles e limites de aplicação; sem evidência, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false` quando presentes. |

## Roteiro revisado, por ordem de execução (IDs históricos preservados)
| Ordem | Identificador | Atividade | Gate de saída |
|---:|---|---|---|
| 1 | 12A.02B.11-E e 12A.02B.12 | Fechar módulo de carnes e aceite **funcional com ressalvas** | SSOT, integridade e CI; sem aprovação sanitária |
| 2 | **12A.02E (novo, transversal)** | Fundamentos de conservação: aw, umidade, UR, sal na fase aquosa, difusão, transferência de massa, pH, microbiologia e barreiras | Matriz de grandezas, de perigos e de controles; evidências e limitações |
| 3 | 12A.02C | Sais de cura convencionais, mecanismos, riscos e legislação | Matriz de necessidades e restrições por variante |
| 4 | 12A.02D | Fontes vegetais de nitrato/nitrito e cura indireta | Revisão por espécie, parte, variabilidade e efeito; sem dose automática |
| 5 | **12A.06 (antecipado)** | Processos tecnológicos e tecnologia de barreiras por método | Fluxogramas de operações, perigos, variáveis e requisitos de validação |
| 6 | **12A.05 (antecipado)** | Madeiras e processos de defumação; composição, fumaça e perigos | Matriz de espécies, processos, limitações e fontes |
| 7 | **12A.07 (antecipado)** | Maturação, cinética de secagem, gradientes e monitoramento | Modelos apenas descritivos até verificação por produto/processo |
| 8 | 12A.03 | Harmonização de carnes e especiarias | Compatibilidade sensorial e técnica com os processos definidos |
| 9 | 12A.04 | Formulações por variante/estratégia | Só iniciar formulação operacional após evidências e gates pertinentes |
| 10 | 12A.08 | Integração, ensaios e validação final | Integridade, CI, auditabilidade e aprovação separada da legislação/segurança |

**12A.02E** é a única designação nova, reservada à fundamentação transversal: conserva as etapas 12A.02C/02D e 12A.06/05/07 já existentes e evita usar seus identificadores para duas finalidades. Os módulos antecipados têm etapa documental antes de eventualmente produzir software; o marco não altera nenhuma receita.

## Matriz básica de variáveis, evidência e uso
| Variável ou fato | Fonte / instrumento possível | Pode orientar observação? | Autoriza conclusão de segurança sozinha? |
|---|---|---|---|
| Massa inicial e atual | Balança identificada | Sim, rendimento e tendência | **Não** |
| Perda de massa (%) | Cálculo da massa inicial e atual | Sim, indicador indireto | **Não** |
| UR e temperatura ambiente | Termohigrômetro e registros | Sim, condições de processo | **Não** |
| Tempo | Registros de etapa e lote | Sim, rastreabilidade | **Não** |
| Geometria da peça | Dimensões e forma | Sim, cinética e interpretação | **Não** |
| Temperatura interna | Termômetro calibrado, processo aplicável | Sim, avaliação de tratamento | **Não, isoladamente** |
| pH | Medida válida na matriz | Sim, barreira avaliada junto às demais | **Não, isoladamente** |
| aw | Equipamento de aw adequado, amostragem | Sim, indício relevante de crescimento | **Não, isoladamente** |
| Microbiologia | Métodos/laboratórios apropriados | Evidência de validação para perigo/desfecho | **Não, se insuficiente ou sem plano** |

### Restrições de implementação futura
1. Uma tela de acompanhamento pode mostrar perda de massa `((massa_inicial-massa_atual)/massa_inicial)*100`, mas **não** gerar classificação `seguro`, `pronto`, previsão de aw, shelf-life ou prazo legal a partir desse resultado.
2. Diferenciar alimento **pronto para consumo** de produto que **exige cocção**; por exemplo, a identificação de Pinnekjøtt não autoriza tratá-lo como carne seca pronta para consumo sem preparo.
3. Distinguir instrumentos de rotina acessíveis dos ensaios exigidos quando se deseja afirmar segurança. Não simular ou preencher medições inexistentes.
4. Nenhum valor pontual de aw, UR, pH, tempo, temperatura ou perda de massa é incorporado como **limiar universal**; reunir dados por produto/variante/risco e conferir normas atualizadas.
5. Para produto com alta aw ou evidência de perecibilidade (como amostras de manta ovina estudadas), declarar explicitamente a limitação: salga e secagem **não conferem estabilidade ambiente por definição**.

## Fundamento bibliográfico inicial (referências para verificação aprofundada)
- Leistner, L. (2000). *Basic aspects of food preservation by hurdle technology*. **International Journal of Food Microbiology**, 55(1–3), 181–186. DOI: https://doi.org/10.1016/S0168-1605(00)00161-6. **Referência metodológica**, não valida qualquer receita.
- Barbosa-Cánovas, G. V., Fontana, A. J., Schmidt, S. J. & Labuza, T. P. (eds., 2007). *Water Activity in Foods: Fundamentals and Applications*. Wiley-Blackwell. Referência para terminologia e princípios; capítulos, tabelas específicas e aplicabilidade ficam pendentes de leitura direcionada.
- Toldrá, F. (ed., 2010). *Handbook of Meat Processing*. Wiley-Blackwell. Referência ampla de processos, não especificação operacional por si só.
- FDA (2012), *Bad Bug Book: Foodborne Pathogenic Microorganisms and Natural Toxins*, 2ª edição; consultar microorganismo e contexto, sem transplantar parâmetros de crescimento como limites de segurança.
- Pedrosa e colaboradores (2009; estudo de manta ovina), fontes e ressalvas no [AUDITORIA-12A-02B-11-E.md](AUDITORIA-12A-02B-11-E.md). Valores de amostras não autorizam protocolo.

**Estado:** cronograma reformulado e aprovado conceitualmente. Pesquisa técnica, implementação do acompanhamento e validação continuam **pendentes**; o primeiro gate em aberto é 12A.02B.12.

## Transição 12A.02B.12 → 12A.02E em 01/12/2026
Após os workflows 514 e 515 (ambos sucesso, static e 37/37 testes de navegador), o cadastro de carnes recebeu **aceite exclusivamente funcional com ressalvas** em [ACEITE-12A-02B-12.md](ACEITE-12A-02B-12.md). Aberta a [pesquisa 12A.02E](MARCO-12A-02E.md) para fundamentos de conservação, variáveis de secagem, perigos e barreiras, SEM receita, validação sanitária ou promoção automática de candidatos.

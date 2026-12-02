# MARCO — 12A.02C: sais de cura convencionais

**Abertura:** 01/12/2026. **Predecessor:** 12A.02E.01–07, primeira rodada documental. **HEAD de origem:** `7f13628b3a8a862cdf2792ef3c4c40e248899e13`.

## Critério de investigação
Pesquisa estratificada de nitritos INS 249/250 e nitratos INS 251/252, química, atividade antimicrobiana, cor, efeitos oxidativos, riscos de nitrosação e regulamentação brasileira por categoria. Nenhuma dose, instrução de produção, classificação segura ou homologação nacional por analogia. NaCl exclusivo é preferência condicional apenas quando seguro e legal; a substituição de barreiras exige prova para o processo. C0–C4 não são liberação sanitária (premissas P34–P60).

## Entregas e sequência
| Etapa | Conteúdo | Estado |
|---|---|---|
| [12A.02C.01](AUDITORIA-12A-02C-01.md) | Quatro compostos, mecanismos, exposição, fonte e limitação por matriz | Primeira rodada documental concluída |
| [12A.02C.02](AUDITORIA-12A-02C-02.md) | Matriz RTIQ×Anvisa por artigo, obrigatoriedade condicional e alterações de 2026 | Primeira rodada documental concluída; normas por produto pendentes |
| [12A.02C.03](AUDITORIA-12A-02C-03.md) | Matriz por perigo, RTIQ, espécie e estratégias C0–C4 | Primeira rodada documental concluída; validação específica pendente |
| 12A.02D | Fontes vegetais e cura indireta separadas | Posterior a 02C |

**Restrições:** não alterar `data/catalog/meats.js`, `src/*`, formulações, dosagens, catálogo/índices nem `sw.js`; `safetyValidation=false`, `scienceValidated=false`, `legalApproval=false`, `operationalUse=false`. Estados sem prova permanecem `null`.


### Incremento 12A.02C.02 — RTIQ e aditivos por identidade (01/12/2026)
Adicionados [AUDITORIA-12A-02C-02.md](AUDITORIA-12A-02C-02.md) e `data/research/curing-rtiq-additives-12a02c.json`, com 11 fontes, 9 identidades, 4 subcategorias Anvisa e 3 atualizações de 2026. Comprovada obrigatoriedade localizada para carne salgada curada dessecada, copa e salame, ausência de obrigatoriedade listada para charque/presunto cru e opcionalidade para presunto tipo Parma, conforme RTIQ consultados. Mudanças 432 e 476/2026 atingem categorias cárneas em coadjuvantes, **não se inferindo mudança de limites INS 249–252**. Sem dosagem, limite operacional ou aprovação. Próximo gate: **12A.02C.03**.


### Incremento 12A.02C.03 — decisão por perigo e estratégia (01/12/2026)
Criados [AUDITORIA-12A-02C-03.md](AUDITORIA-12A-02C-03.md) e `data/research/curing-risk-decision-12a02c.json` com 5 estratégias C0–C4 (não receitas), 7 grupos de perigos, 8 variantes exemplares e 7 gates de evidência. Diferencia classe candidata de estado de validação; inclusive C0 **não** autoriza NaCl isolado. RTIQ e medidas físico-químicas são necessários mas não suficientes para segurança. Próxima frente: **12A.02D** fontes vegetais, pesquisa abrangente documental antes de incorporar ingredientes.


### Correção transversal de taxonomia — 12A.02C.03 → 12A.02D (01/12/2026)
A auditoria 02C.03 tinha divergência semântica com o marco P34–P50. **Taxonomia prevalente e preservada: C0 indeterminado; C1 NaCl exclusivo; C2 cura convencional nitrito/nitrato; C3 cura indireta vegetal; C4 outras barreiras**. JSON, tabela, variantes e testes foram reconciliados; nenhum cenário de C3 foi promovido a substituição legal de agente obrigatório. O registro original e as premissas de segurança permanecem intactos.

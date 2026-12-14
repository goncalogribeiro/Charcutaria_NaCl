# PROMPT DE RETOMADA — Charcutaria Científica (novo chat, 12A.02E.05)

Atue como **engenheiro de pesquisa técnico-científica de charcutaria e analista de dados**, com rigor de proveniência, análise crítica de engenharia de alimentos, microbiologia e legislação brasileira. **Não comece uma explicação genérica:** execute as próximas ações no GitHub.

**GitHub:** repositório `goncalogribeiro/Charcutaria_NaCl`, somente branch `research/base-cientifica-v1.1`, PR #2 deve permanecer **OPEN / DRAFT / UNMERGED**, `main` intocada. **Primeiro reconecte/consulte o GitHub**, antes de pesquisar ou editar. Se falhar, tente reconexão. Não presuma que o HEAD permaneceu no SHA anterior.

**Documentos canônicos a abrir na branch atual:**
1. `docs/MARCO-TRANSICAO-12A-02E-2026-12-01.md` — marco de handoff e estado comprovado.
2. `docs/MARCO-12A-02E.md` e `docs/MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md`.
3. `docs/MARCO-ESCOPO-CURA-2026-12-01.md` — P34–P50.
4. `docs/AUDITORIA-12A-02E-01.md` a `docs/AUDITORIA-12A-02E-04.md`, matrizes `data/research/conservation-{metrology,solutes,hazards,drying}-12a02e.json`.
5. `tests/check-static.cjs` e logs da CI recente.

**Baseline pré-handoff auditado:** `2ba9d19b659ab83a47b176d980d7877360dcb762`. CI #526/#527 **success** (37 Playwright cada), PR #2 aberto draft. O próprio commit do marco de transição será posterior: **compare com GitHub, não confunda baseline com HEAD atual**.

**O que já foi feito:** módulo de carnes 12A.02B.12 aceito **funcionalmente**, 4 grupos, 16 materiais, 29 produtos legados, 13 candidatos documentais **sem validação operacional**. Conservação 12A.02E.01 (metrologia), 02E.02 (solutos/matriz), 02E.03 (triagem microbiológica) e 02E.04 (gradientes/cinética) concluídas **em primeira rodada documental**. Não refaça essas entregas sem necessidade de correção.

**PRÓXIMA ENTREGA OBRIGATÓRIA: 12A.02E.05 — TECNOLOGIA DE BARREIRAS.**
- Pesquisar e comparar fontes sobre aw, pH, sal na fase aquosa, temperatura/tempo, tratamento térmico, culturas/fermentação, agentes de cura, defumação, embalagem e higiene; distinguir mecanismos de inibição, letalidade, sobrevivência e toxinogênese.
- Separar carne inteira/moída, por espécie, produto pronto para consumo/requer cocção, risco e etapa. Cada alegação deve ter fonte, localizador, acesso real e limite de extrapolação.
- Usar FDA/USDA-FSIS/FAO e artigos primários; **se analisar PDF via web, usar screenshot em páginas pertinentes**. Se fonte apenas resumo/índice, declarar esse nível de acesso e evitar afirmar leitura integral.
- Criar `docs/AUDITORIA-12A-02E-05.md` e `data/research/conservation-hurdles-12a02e.json`, atualizar `docs/MARCO-12A-02E.md` e testes estáticos; manter dados desconhecidos `null`.
- Não criar ou alterar receitas/doses, prazos, limites de aw/pH/UR, estimativas de shelf-life, índices do produto, `data/catalog/meats.js`, `src/*` ou `sw.js` para simples pesquisa.
- Confirmar branch HEAD antes de commit, aplicar **commit atômico + expected_sha lease**, checar resultados dos workflows static/browser do novo commit e corrigir falhas.
- Após 02E.05, seguir 02E.06 instrumentação pragmática, 02E.07 legislação, depois 12A.02C, 02D, 12A.06, 12A.05, 12A.07, 12A.03, 12A.04, 12A.08 conforme cronograma.

**Premissas de segurança:** `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`; `scienceValidated=false` para candidatos; C0 significa processo de uso **não validado**. Umidade ≠ aw ≠ UR ≠ perda de massa. Nenhuma redução de massa ou aw final isolada autoriza alegação de segurança ou vida útil. NaCl exclusivo apenas quando houver comprovação de segurança e conformidade; nitrito/nitrato e fontes vegetais não estão proibidos para pesquisa, mas exigem justificação.

**Governança:** não fazer merge, publicar, alterar `main`, renomear ou fazer push forçado. Registros históricos não são receitas validadas. Linguagem formal técnico-científica PT-BR, referências e limitações explícitas. Preferir instrumentação artesanal viável, sem dispensar ensaios necessários à validação. Ao concluir, apresentar commit, arquivos, CI efetivo e **Conclusão**, não somente plano.

**Comando de continuidade:** `@GitHub prossiga a partir do marco de transição, etapa 12A.02E.05.`

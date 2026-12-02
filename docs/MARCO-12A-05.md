# MARCO — 12A.05: madeiras, fumaça e perigos de defumação

**Data:** 01/12/2026. **Baseline:** `3fc63547a43e849abbb95e11eb645fd5c5819f37`. Depois da rodada documental 12A.06.01–03. Preserva P33–P60, 29 produtos e 13 candidatos e a sequência 12A.07 maturação antes de 12A.03/04.

## Etapas
| ID | Entrega | Estado |
|---|---|---|
| [12A.05.01](AUDITORIA-12A-05-01.md) | Triagem de 22 candidatos, oito dimensões, 11 fontes e reconciliação dos seis arquivos anteriores | Primeira rodada registrada |
| 12A.05.02 | Evidência primária da química da fumaça, PAH4/BaP e variação de equipamento/combustível | Pendente |
| 12A.05.03 | Direito brasileiro, comparação de aromatizante versus fumaça direta, risco/medição | Pendente |
| 12A.07 | Maturação e gradientes | Posterior |
| 12A.03/04 | Harmonização/receitas | Bloqueadas até evidências e validação necessárias |

A identificação botânica não comprova adequação ao alimento; espécie lenhosa “conhecida” não é garantia de baixos HAP. **Nenhuma madeira, temperatura, tempo, procedimento, limite de HAP ou receita é aprovada**. Guardas: `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`; qualquer campo de dose/processo permanece `null`. O PR #2 continua Draft e nenhuma modificação na `main` é autorizada.


12A.05.02A: comparação inicial S1 registrada em [AUDITORIA-12A-05-02A.md](AUDITORIA-12A-05-02A.md). Próxima: 12A.05.02B; comparação completa ainda pendente.

### Incremento 12A.05.02B (01/12/2026)
Registrado [AUDITORIA-12A-05-02B.md](AUDITORIA-12A-05-02B.md) e `data/research/smoking-studies-evidence-12a05.json` com sete estudos por desenho, nove fontes de apoio, cinco descritores de fenóis, 22 vínculos de cobertura e correção de atribuição bibliográfica Hitzel (2013) versus Pöhlmann (2013). **12A.05.02C** permanece pendente para S2–S6 e comparação integral; **12A.05.03** para direito e risco brasileiro. Nenhuma aprovação de combustível ou processo.

### Adendo Brasil — 12A.05.02C (01/12/2026)
Registrados [AUDITORIA-12A-05-02C.md](AUDITORIA-12A-05-02C.md) e `data/research/smoking-brazil-evidence-12a05.json` com 15 fontes brasileiras (primárias, revisões, manual), Tabela 4 de Merlo/USP 2020 conferida no PDF do projeto e dois novos candidatos de madeira (W23 *Acacia mangium*, W24 *Mimosa scabrella*); inventário total **24**. Reconciliação documenta que artigo Racovita de sete páginas não contém SI S1–S6; dados S1 existentes ficam em quarentena até acesso ao SI autêntico. Próxima 12A.05.02D e depois 12A.05.03. Pesquisa sem uso operacional.

### Adendo 12A.05.02D — diversidade brasileira e triagem de duplicações (01/12/2026)
[Auditoria](AUDITORIA-12A-05-02D.md) concluída como **rodada documental**: cinco fontes adicionais (Noll/Unicamp 1993; Mörschbächer/UNISC 2014; Silva et al. salame 2022; Silva et al. IAL 2024; Antonio/USP 2020), elevando o total rastreado para 20. Estudo publicado em revista brasileira, mas experimentalmente realizado no Irã, permanece referência internacional. Não somar amostras potencialmente duplicadas de Silva/USP/IAL; mantida quarentena S1–S6 e 24 madeiras. **Próxima etapa 12A.05.03**: auditoria regulatória por tipo de contaminante e produto.

### Etapa 12A.05.03 — Auditoria regulatória brasileira (01/12/2026)
Criados [AUDITORIA-12A-05-03.md](AUDITORIA-12A-05-03.md) e `data/research/smoking-regulatory-brazil-12a05.json` com **9 fontes** e **7 gates**. RIISPOA art. 289 exige estufas destinadas à defumação e uso de madeiras **não resinosas, secas e duras**. A RDC 725/2022 regula a transferência por **aromatizantes de fumaça** (0,03 µg/kg de 3,4-benzopireno no alimento); a IN 160/2022, Anexo III, não contém LMT explícito de BaP/HAP4 para carnes defumadas na tabela consultada. IN 463/2026 modificou micotoxinas do Anexo II. Nenhum limite europeu foi convertido em brasileiro. **A primeira rodada 12A.05.01–03 fica documentalmente encerrada, com ressalvas e pendências**; a próxima etapa é **12A.07.01** (maturação e gradientes). Nenhum processo autorizado.

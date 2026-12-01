# MARCO DE TRANSIÇÃO — Charcutaria Científica — 12A.02E.04 → 12A.02E.05

**Data de congelamento documental:** 01/12/2026.
**Repositório:** `goncalogribeiro/Charcutaria_NaCl`.
**Branch obrigatória:** `research/base-cientifica-v1.1`.
**HEAD auditado antes deste marco:** `2ba9d19b659ab83a47b176d980d7877360dcb762`.
**PR:** [#2](https://github.com/goncalogribeiro/Charcutaria_NaCl/pull/2), **OPEN / DRAFT / UNMERGED**. Base `main`, intocada.
**Workflows de referência para o HEAD auditado:** [#526](https://github.com/goncalogribeiro/Charcutaria_NaCl/actions/runs/46740713181) e [#527](https://github.com/goncalogribeiro/Charcutaria_NaCl/actions/runs/46740722372), ambos `completed/success`; jobs `static` e `browser` concluídos com sucesso; **37/37 testes Playwright em cada execução**.
**Escopo do marco:** documentação de handoff, não aceite científico-sanitário, publicação ou receita.

> **Regra de retomada:** ao abrir novo chat, **reconectar e consultar primeiro o GitHub**. O SHA acima é apenas um ponto auditado. Consultar novamente HEAD, PR #2, workflows e alterações posteriores; não presumir que a branch permaneceu parada. O commit que registra este próprio marco será posterior ao SHA auditado.

## 1. Missão e premissas imutáveis

**Charcutaria Científica:** pesquisa, rastreabilidade e apoio técnico para charcutaria, com aplicação acessível em escala artesanal e gestão de lotes. **NaCl exclusivo é preferência de estudo quando tecnicamente seguro e legal**, não dogma. Nitrito, nitrato, sais de cura e fontes vegetais indiretas podem ser estudados, mas nenhuma dosagem, substituição, processo ou formulação adquire liberação automática. Governança original em [MARCO-ESCOPO-CURA-2026-12-01.md](MARCO-ESCOPO-CURA-2026-12-01.md), P34–P50.

As **premissas P51–P60** e o [cronograma de conservação](MARCO-12A-CONSERVACAO-BARREIRAS-2026-12-01.md) antecipam fundamentos, perigos, mecanismos e tecnologia de barreiras à formulação. **Umidade, aw, UR, perda de massa e sal na fase aquosa não são sinônimos**. Perda de peso, aparência, crosta ou aw final não comprovam isoladamente a segurança de todo o processo (FDA, 1984; Leistner, 2000; FAO, manual técnico).

**Segurança:** manter `safetyValidation=false`, `legalApproval=false`, `operationalUse=false` onde previstos, e `scienceValidated=false` para candidatos. `curingClass:"C0"` significa ausência de **processo validado para uso nesta aplicação**, não reprovação de produtos tradicionais. Não projetar `aw`, prazo de validade, estabilidade ambiente nem condições seguras sem evidências aplicáveis. Ausência de dado → `null`/não verificado; sem inventar números, limites, doses ou aprovação brasileira. Segregar crescimento, sobrevivência, produção de toxinas, letalidade e estabilidade.

**Governança Git:** trabalhar **somente** na branch `research/base-cientifica-v1.1`; PR #2 permanece draft e não mesclado; `main` não deve ser editada. Sem merge, publicação, deploy, renomeação remota, auto-merge ou force-push sem autorização expressa. Antes de escrita, comparar HEAD com baseline; criar commit atômico com `expected_sha` no `update_ref`; checar CI do novo commit e corrigir falhas antes de declarar aprovado. Cache `sw.js` **R53**, sem mudança para documentação.

## 2. Estado científico e funcional reconciliado

| Entrega | Estado verificado | Artefato | Observação crítica |
|---|---|---|---|
| Cadastro histórico de carnes | **Aceite funcional restrito** 12A.02B.12 | [ACEITE-12A-02B-12.md](ACEITE-12A-02B-12.md) | 4 grupos, 16 materiais, 29 produtos; não aprova fabricação |
| Pesquisa de candidatos | **13/13 fichas documentais**, 4 prioritárias e 9 secundárias | [AUDITORIA-12A-02B-11-E.md](AUDITORIA-12A-02B-11-E.md) | 0/13 estratégias de uso validadas; não promover |
| 12A.02E.01 | Metrologia: **primeira rodada documental concluída** | [AUDITORIA-12A-02E-01.md](AUDITORIA-12A-02E-01.md), `data/research/conservation-metrology-12a02e.json` | 9 grandezas, 7 fontes; ISO 18787 apenas resumo público |
| 12A.02E.02 | Solutos/matriz: **primeira rodada documental concluída** | [AUDITORIA-12A-02E-02.md](AUDITORIA-12A-02E-02.md), `data/research/conservation-solutes-12a02e.json` | 7 relações; fontes integrais/quantificação pendentes |
| 12A.02E.03 | Perigos microbianos: **triagem inicial documental** | [AUDITORIA-12A-02E-03.md](AUDITORIA-12A-02E-03.md), `data/research/conservation-hazards-12a02e.json` | 7 grupos de perigos, 7 etapas; não é HACCP validado |
| 12A.02E.04 | Gradientes e cinética: **triagem inicial documental** | [AUDITORIA-12A-02E-04.md](AUDITORIA-12A-02E-04.md), `data/research/conservation-drying-12a02e.json` | 7 fontes, 8 relações, 8 registros de monitoramento; sem parâmetro de processo |
| 12A.02E.05 | Tecnologia de barreiras | **Próxima etapa, não iniciada neste marco** | A criar com fontes primárias | Proibida validação por combinação intuitiva de fatores |
| 12A.02E.06 e 02E.07 | Instrumentação e normas brasileiras | Pendentes | A pesquisar | Não substituir requisito legal ou instrumental por conveniência |

Os 29 produtos históricos estão em `data/catalog/meats.js` (fonte única de verdade), com inventários documentais correspondentes. Os 13 candidatos estão isolados na pesquisa, inclusive em `data/inventory/meat-candidate-priority-12b.json`; **sem alteração cadastral ou promoção operacional**. Os resultados de testes anteriores são vinculados a seus respectivos commits, não equivalem a testes de futuras modificações.

### Ressalvas de fonte que devem acompanhar o novo chat
- Diferenciar **fontes primárias, normas oficiais, resumos, índices e analogias**. A reabertura de conteúdo integral deve preceder alegação de dados que não estão no resumo.
- Para **PDF analisado** via web, inspecionar páginas relevantes também como imagens; registrar páginas e limitações. Na 02E.03 já houve inspeção visual limitada de páginas do guia USDA-FSIS (2023) e FDA *Bad Bug Book* (2012), não leitura integral desses livros/guias.
- **Manta ovina**: Pedrosa et al. (2009) encontraram amostras perecíveis, sem prova de estabilidade ambiente por salga/secagem. **Pinnekjøtt**: considerar dessalga e cocção. Distinguir produtos **prontos para consumo** e produtos que **exigem cocção**.
- Não transportar coeficientes de difusão, isotermas, limites de aw, critérios microbiológicos ou RTIQ de outra espécie, processo, jurisdição ou produto sem exame de aplicabilidade.
- Identidade taxonômica de condimentos: `Pimpinella anisum` é **anis**; `Foeniculum vulgare` é **funcho/erva-doce**; manter chaves e revisões distintas.

## 3. Próxima ação prioritária: 12A.02E.05 — tecnologia de barreiras

**Objetivo:** organizar uma **matriz bibliográfica e estruturada** `produto/matriz × perigo × etapa × barreira × mecanismo × evidência × limite de extrapolação`, sem propor procedimento de produção ou pontuação artificial.

**Frentes científicas propostas:**
1. Separar barreiras de **prevenção do crescimento**, **inibição de toxinogênese**, **letalidade** e **prevenção de recontaminação**.
2. Estudar combinações de aw, NaCl/sal na fase aquosa, pH/fermentação, temperatura, tempo, tratamento térmico, culturas, agentes de cura, oxigênio/embalagem, armazenamento e medidas higiênico-sanitárias.
3. Distinguir **estado final** de **trajetória do processo**. A aw final não demonstra que microrganismos ou toxinas estiveram controlados durante fases anteriores.
4. Estratificar **inteiros versus moídos/embutidos**, diferentes espécies, dimensões, presenças de pele/gordura, condições de consumo (RTE ou cocção) e acondicionamento.
5. Revisar criticamente fontes metodológicas: Leistner (2000), Toldrá (2010), FDA, USDA-FSIS e FAO, consultando fontes primárias e regulação aplicável. Não converter exemplos internacionais em limites brasileiros.
6. Manter **metadados de proveniência**: URL/DOI, autor, ano, localizador, tipo e nível de acesso, finalidade do estudo, matriz e limites.
7. Criar documentação (sugestão: `docs/AUDITORIA-12A-02E-05.md`) e inventário (sugestão: `data/research/conservation-hurdles-12a02e.json`); estender os testes estáticos para garantir `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`, sem parâmetros críticos numéricos não verificados.
8. Conferir workflow **static/browser** do novo HEAD, resolver falhas e atualizar o marco de 12A.02E.

**Critério de saída 02E.05:** mecanismos e distinções fundamentados com fonte e limites; rastreabilidade entre perigos, etapas e barreiras; lacunas e extrapolações visíveis. Isso autoriza **seguir a pesquisa**, não aprova HACCP nem formulações.

## 4. Cronograma prospectivo preservado
Após 12A.02E.05, desenvolver 12A.02E.06 (monitoramento pragmático), 12A.02E.07 (marco jurídico brasileiro). Prosseguir com 12A.02C (sais de cura), 12A.02D (fontes vegetais), 12A.06 (processos tecnológicos), 12A.05 (defumação), 12A.07 (maturação), 12A.03 (harmonização), 12A.04 (formulações) e 12A.08 (integração/validação). **A ordem de execução foi deliberadamente alterada para ciência da conservação antes de formulações**, preservando numeração histórica.

## 5. Controles de desenvolvimento
- `data/catalog/meats.js`: SSOT, 4 grupos, 16 materiais, 29 associações históricas. Não reescrever receitas ou nomenclaturas em um marco documental.
- `tests/check-static.cjs`: inclui checagens para carnes e conservação 02E.01–02E.04, flags e integridade de fontes.
- `tests/browser.spec.cjs`: 37 testes Playwright no HEAD auditado. Não declarar contagem de testes de outro commit como validação do commit atual.
- `sw.js`: cache R53, preservar salvo alteração funcional autorizada que exija invalidação.
- Variantes/produtos em pesquisa: `scienceValidated=false`, `operationalUse=false`, `legalApproval=false` conforme esquema; pontuações de mercado/consumo sem evidência devem permanecer `null`.
- Em mudanças documentais, atualizar links, marco e testes sem tocar código de fórmulas, doses, UI ou cache.

## 6. Protocolo ao abrir o novo chat
1. Invocar GitHub; buscar branch, HEAD, PR #2 e workflows recentes. Se houver falha na conexão, tentar reconectar antes de presumir estado.
2. Abrir **este marco**, o `docs/MARCO-12A-02E.md`, o cronograma de conservação, as matrizes 02E.01–02E.04 e testes correspondentes **na branch real**.
3. Comparar HEAD atual ao SHA auditado `2ba9d19b659ab83a47b176d980d7877360dcb762` e aos commits posteriores deste marco. Se avançou, inspecionar commits e não duplicar pesquisa.
4. Iniciar 12A.02E.05. Pesquisar fontes pertinentes e **inspecionar PDFs relevantes visualmente** quando utilizados; registrar níveis de acesso reais.
5. Implementar dossiê estruturado/documental e testes; commit atômico com SHA esperado; verificar CI e corrigir.
6. Responder em português técnico-científico do Brasil, com conclusões fundamentadas, limitações e seção **Conclusão**.

## 7. Compromissos e lacunas inalterados
Não houve autorização para merge, publicar, liberar receitas, recomendar dosagens de nitrito/nitrato, declarar produto estável sem refrigeração, estimar validade ou transformar dados científicos parciais em protocolos de produção.

**Estado neste marco:** 12A.02E.01–02E.04 documentadas em primeira rodada, 12A.02E.05 próxima, 12A.02E.06–02E.07 pendentes; CI 526/527 verde no commit de referência. A implementação deste marco deve gerar commit posterior e novos workflows a verificar.

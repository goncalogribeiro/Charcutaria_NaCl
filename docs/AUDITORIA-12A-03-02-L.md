# AUDITORIA 12A.03.02-L — Rastreabilidade de fontes internacionais nos 37 condimentos

Data: 02/12/2026 · baseline: `24d0de70cbc1b1e707484d50e5c0e9edb2d7dd0a`. PR #2 Draft · sem merge · sem liberação de receita.

## CI anterior
Workflows **#636 e #637**: `success`, jobs static e browser aprovados no baseline.

## Questão metodológica
O inventário `spice-coverage-matrix-12a03.json` incorpora referências brasileiras por **nome exato** do catálogo, com algumas associações a pesquisas estrangeiras registradas apenas em arquivos externos. Esse mecanismo pode comunicar uma **lacuna de mapeamento** como se fosse falta de literatura: por exemplo, o estudo galego completo de Rodríguez-González et al. (2025) contribui com ensaio experimental envolvendo alho fresco, páprica doce e orégano seco, mas não entra na contagem brasileira. Não corrigir o problema transformando o experimento estrangeiro em estudo brasileiro ou promovendo equivalência de ingrediente.

## Decisão implementada
Criada a camada auxiliar `data/research/spice-literature-crosswalk-12a03.json`: para **todas as 37 entradas** registra (i) estudos brasileiros vinculados por nome, (ii) correspondências internacionais no registro de identidade botânica, (iii) cruzamentos relacionados por espécie/forma que **não** são sinônimos comprovados, (iv) ausência de link na base atual. Os campos `directExperimentEvidenceApproved`, `identicalMatrixFormDoseAndProcessConfirmed` e validações continuam `false`.

### Contagens derivadas do conjunto cadastrado
| Campo | Total |
|---|---:|
| Entradas no catálogo | 37 |
| Entradas com pelo menos um vínculo bibliográfico na base atual | 25 |
| Entradas sem vínculo na base atual | 12 |
| Entradas com vínculo por nome brasileiro | 15 |
| Entradas com vínculo por nome internacional | 13 |
| Menções ingrediente↔fonte em artigos internacionais | 19 |
| Registros documentais brasileiros / internacionais | 22 / 9 |
| Harmonizações aprovadas | 0 |

**Crítico:** vínculo por nome, espécie ou parte **não** representa prova de efeito isolado. Na pesquisa galega, páprica doce foi constante em todas as formulações; páprica picante em pó não equivale a pimenta-calabresa em flocos; no estudo brasileiro de Kawski et al. (2017), preparados comerciais de aipo com agentes de cura não equivalem a semente de aipo (Rodríguez-González et al., 2025; Kawski et al., 2017). Para fontes de óleo essencial/extrato, a forma comercial é especialmente importante.

## Limites da matriz e diretrizes
- A contagem de links é **cobertura estrutural, não exaustividade da busca**. Ausência de vínculo não permite afirmar ausência de evidência científica.
- Manter separadas **aceitação sensorial**, **intensidade do perfil aromático**, **efeito tecnológico** e **segurança alimentar**. Nem mesma família de carnes nem mesmo nome de ingrediente bastam para transferência de dados.
- Os vínculos internacionais reportam `country=null` somente onde a pesquisa não tem país confirmado (sem inventar procedência); `formMatchingStatus` conserva `undetermined` quando o material não está claro.
- **Não houve reclassificação de `coverageState`**: seus estados contam apenas a revisão brasileira por nome exato/registro fitoquímico; a camada de comparação corrige a observabilidade do conjunto internacional, sem sobrescrever a fonte.
- A publicação brasileira acompanhante de Marangoni e Moura (2011) não é considerada replicação independente de coentro. As 22 fontes brasileiras são **registros documentais**, não 22 ensaios independentes.

## Próximos passos
Revisar as entradas `unlinkedCatalogNames` com prioridade a literatura brasileira primária e mundial por identidade, cultivar, forma de processamento e matriz cárnea; resolver previamente registros indefinidos; preparar critérios metodológicos da 12A.03.03 somente depois de completar comparação verificável. Não implementar ranking/score, receituário, dosagem, barreiras de cura, temperatura operacional ou alteração de `main`.

# Marco 12A.02B — carnes, cortes e produtos cárneos

## Objetivo
Consolidar o cadastro de espécies/grupos de carne, cortes anatômicos e produtos cárneos, separando identificação, composição, processo e segurança. Manter as duas bases lógicas de pesquisa e cadastro operacional. P33: consultar GitHub primeiro e tentar reconectar em caso de falha. Branch research/base-cientifica-v1.1, PR #2 draft; não alterar main.

## Inventário inicial
Extraído da constante R de src/catalog.js no baseline cd801ba95c3bfa41f8f79e325cbf1549f1d5de2a. 29 associações produto/grupo, não 29 produtos validados.
| Grupo legado | Entradas |
|---|---:|
| Suína | 10 |
| Bovina | 9 |
| Ovina | 5 |
| Aves | 5 |
| Total | 29 |

- Suína: Bacon, Prosciutto di Parma, Pancetta, Guanciale, Coppa, Lonza, Lardo, Chouriço, Salame, Speck.
- Bovina: Pastrami, Bresaola, Biltong, Jerky, Charque, Carne-de-sol, Basturma, Cecina, Corned beef.
- Ovina: Fenalår, Presunto ovino, Paleta defumada, Charque ovino, Biltong ovino.
- Aves: Magret de pato, Peru defumado, Pastrami de peru, Frango defumado, Jerky de aves.

## Critérios de execução e aceite
1. Inventariar dependências de R, espécies, cortes, produtos e referências já existentes; recuperar pesquisas antes de buscar novas.
2. Separar grupos comerciais de espécies biológicas; cortes, matéria-prima e produtos acabados com IDs estáveis, aliases e contexto geográfico. Não inferir identidade anatômica por tradução.
3. Conferir denominações e cortes em documentos primários e normas relevantes; identificar produtos protegidos, definições genéricas e perfis apenas propostos. Não presumir uso exclusivo de NaCl ou segurança.
4. Consolidar em cadastro único consumido pelo código; manter chaves e compatibilidade de receitas/lotes. Preservar sugestões de ingredientes e técnicas como legadas até revisão dos módulos correspondentes.
5. Integrar UI, testes de integridade, cálculo, persistência, exportação/importação e cache. Testar antes do aceite.
6. Documentar restrições e lacunas; não converter composição, perda de massa ou Aw presumida em liberação sanitária. Legislação e segurança são transversais.
7. Aceite somente após evidência selecionada, código integrado, testes confirmados e limitações registradas. Evitar expansão para harmonização ou receitas antes da consolidação.

Status: aberto para inventário; nenhuma associação anatômica ou tecnológica nova aprovada neste marco.

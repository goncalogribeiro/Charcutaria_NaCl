# AUDITORIA 12A.05.03 — Regulação brasileira de defumação, HAPs e aromatizantes

**Corte jurídico:** 01/12/2026. **HEAD anterior:** `71dadae229e6a2f26a970287113c0eef2bd2194e`. Pesquisa documental de normas, sem chancela de produto nem parecer jurídico vinculante. Dados estruturados em `data/research/smoking-regulatory-brazil-12a05.json`.

## 1. Fontes normativas oficiais

| Norma | Objeto e aplicabilidade | Resultado jurídico limitado |
|---|---|---|
| [Decreto 9.013/2017 (RIISPOA), art. 289](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9013.htm) | Define defumados, permite processos a quente/a frio; §2º exige estufas apropriadas e madeiras não resinosas, secas e duras | Categoria e exigência de combustível, não licença automática a toda madeira de um gênero botânico |
| [RDC Anvisa 725/2022, arts. 6º–7º](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=8542&cod_modulo=310&link=S&numeroAto=00000725&orgao=RDC%2FDC%2FANVISA%2FMS&seqAto=000&tipo=RDC&valorAno=2022) | **Aromatizantes de fumaça** e matérias-primas relacionadas | Art. 7º, II: transferência máxima **0,03 µg de 3,4-benzopireno por kg do alimento**, para aromatizante, avaliada pelo uso no alimento final; NÃO transpor à fumaça direta |
| [RDC 722/2022 e IN 160/2022](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=9431&cod_modulo=310&link=S&numeroAto=00000160&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022) | Contaminantes; Anexo III item 3.1 | BaP **2,0 µg/kg no óleo de bagaço/caroço de oliva**; não consta na tabela consultada um LMT específico de BaP ou HAP4 para carne defumada |
| [IN Anvisa 463/2026](https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&codTipo=&cod_menu=8499&cod_modulo=293&desItem=&desItemFim&link=S&numeroAto=00000463&orgao=DC%2FANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2026) | Altera IN 160, publicada em 06/08/2026 | Altera o **Anexo II (micotoxinas)**, e não o item de BaP do Anexo III |
| [IN MAPA 21/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao) | Identidade de bacon/barriga defumada e lombo suíno | Conferir RTIQ produto e composição por variante; não generalizar |
| [IN MAPA 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao) | Salame, copa e presuntos crus | Identidade específica; não estende uma regra de cura a todos defumados |
| [CIPOA/SP IS 02/2020](https://www.defesa.agricultura.sp.gov.br/www/servicos/getpdf.php?idform=1183) | Documento estadual relacionado à fumaça líquida | Não aplicar fora da competência territorial/institucional sem conferência |
| [UE 2023/915](https://eur-lex.europa.eu/eli/reg/2023/915/eng) | Comparador internacional de contaminantes | Critérios da União Europeia não constituem limite brasileiro por transposição |

## 2. Conclusões específicas com alcance restrito

**(a) Defumação direta com madeira:** o RIISPOA (Brasil, 2017, art. 289) caracteriza produtos defumados e define requisitos de instalação e combustível. A lei não disponibiliza lista genérica de todas as espécies florestais aprovadas para qualquer processo. Por isso, os **24 materiais botânicos do inventário continuam apenas candidatos de pesquisa**. Material de madeira tratado, pintado, colado ou de procedência desconhecida não é objeto de aprovação neste projeto.

**(b) Aromatizante de fumaça:** a RDC 725/2022 (Brasil/Anvisa, 2022, art. 7º) tem alvo normativo **o aromatizante adicionado**. Seu limite de transferência de **0,03 µg/kg** de 3,4-benzopireno no alimento **não é o limite da fumaça da madeira** nem autoriza calcular conformidade de um bacon apenas a partir de massa perdida, teor de fenóis ou cheiro de fumaça.

**(c) BaP e HAP4 em carnes:** no texto consolidado da **IN 160/2022, Anexo III item 3.1**, foi localizada a linha de **2,0 µg/kg de BaP para óleo de bagaço/caroço de oliva**. Não se identificou nessa tabela **uma linha específica para BaP ou HAP4 em carnes diretamente defumadas**; portanto **não é cientificamente nem juridicamente correto inventar um LMT brasileiro de carne copiando o da União Europeia, nem concluir que a ausência de linha elimina o dever geral de segurança sanitária** (Anvisa, 2022; 2026).

**(d) Alteração de 2026:** a IN 463/2026 altera exclusivamente **micotoxinas do Anexo II** da IN 160, conforme arts. 2º e anexos. A existência da alteração deve ser registrada em qualquer citação do texto consolidado, mas ela **não criou um LMT brasileiro de HAP4 para carnes** (Anvisa, 2026).

**(e) Competência federativa e identidade:** inspeção e RTIQ devem ser examinados por produto, âmbito e local de produção, sobretudo bacon/salame/copa. Regulamento estadual de São Paulo não é aplicável automaticamente ao restante do Brasil. A classificação “defumado” não equivale a aprovação por HACCP, nem garante letalidade ou estabilidade do produto (MAPA, 2000; RIISPOA, 2017).

## 3. Testes de segurança e método

A matriz `decisions[]` documenta sete gates de aplicabilidade com fundamento e resultado negativo ou “revisão necessária”. Preservados `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false`, `operationalUse=false`. Não foram definidos duração, temperatura, perda de massa, limite de HAP4 no produto, agente de cura ou validade de qualquer receita.

## 4. Conclusão

A **12A.05.03 encerra a primeira rodada da auditoria normativa**, sem concluir conformidade por produto. A próxima etapa do cronograma **12A.07.01 — Maturação, atividade de água e gradientes** poderá aprofundar conservação por barreiras de forma documental, seguida de validação por matriz específica antes de eventual uso operacional. Permanece pendente a conferência de material suplementar autêntico S1–S6 de Racovita e dos RTIQ completos por identidade.

# AUDITORIA 12A.03.02-D — Segunda auditoria das treze lacunas e origem das evidências

Data: 01/12/2026. Baseline `92f5e6cfbf7ecdadbf977ec4af38fb74af84fa38`. Documentação de pesquisa, sem validação ou integração operacional.

## Controle da CI anterior
Os workflows #608 e #609 (HEAD anterior `92f5e6cfbf7ecdadbf977ec4af38fb74af84fa38`) finalizaram **success** nos jobs `static` e `browser`. O PR #2 permanece Draft e sem merge.

## Revisão orientada por matriz e forma
A matriz mantém todas as 37 entradas da categoria `spice`, inclusive as 13 originalmente `gap_not_yet_verified`. Foi produzido o inventário de reconciliação `data/research/spice-gap-reconciliation-12a03.json` com o *estado anterior* preservado. O novo estado não elimina o rastreamento histórico.

| Fonte | País real da pesquisa | Material efetivamente testado | Alcance |
|---|---|---|---|
| **Kawski et al. (2017)**, DOI 10.1590/0103-8478cr20151510 | Brasil, Concórdia/SC (Embrapa/IFSC) | Salame colonial, extrato oleoso de alecrim, insumos comerciais de aipo que fornecem nitrato/nitrito; controle e tratamento com sal de cura | Preferência sensorial nas condições experimentais, sem demonstrar NaCl exclusivo ou equivalência ao fruto denominado 'semente de aipo' |
| **Bortolotto et al. (2018)**, DOI 10.1590/0103-8478cr20180233 | Brasil (PUCPR, colaboração do Canadá) | Óleo essencial de alho + isotiocianato de alila em linguiça suína; desafio com *E. coli* O157:H7 | Sinergia antibacteriana **in vitro** no contexto testado, não sinergia sensorial nem proteção contra *C. botulinum* |
| **Matos Junior et al. (2015)**, DOI 10.1590/1981-6723.5615 | Brasil (USP) | Salsicha cozida de frango com cebola fresca e alho desidratado, mas tratamentos são formas de vitamina C | Contexto de aroma/sabor; sem separação causal dos condimentos |
| **Wójciak e Dolatowski (2016)**, DOI 10.1590/0103-9016-2015-0087 | **Polônia**, apesar do periódico *Scientia Agricola* brasileiro | Extratos de `Sinapis alba`, `Juniperus communis` e alecrim, combinados com soro ácido | Perfil sensorial de embutido fermentado, não eficácia de mostarda ou zimbro integrais |
| **Gök, Çağlar e Tomar (2021)**, DOI 10.1590/fst.09020 | **Turquia**, apesar do periódico *Food Science and Technology* brasileiro | Sementes moídas de três espécies de mostarda, autoclavadas ou não | Fitoquímica sem teste cárneo ou sensorial |

## Resultado das treze lacunas originais

| Indicador | Total |
|---|---:|
| Entradas inicialmente sem correspondência na matriz brasileira | 13 |
| Com algum registro brasileiro contextual adicionado | 1 |
| Sem correspondência brasileira pelo **nome exato** após a rodada | 12 |
| Novos estudos internacionais de texto integral registrados | 2 |
| Novas associações de harmonização validadas | **0** |

**Precisão:** a ausência de correspondência pelo nome exato não demonstra ausência de literatura. Referências de ingredientes sob outra apresentação podem existir, porém exigem identificação da espécie, parte, processamento, matriz e delineamento antes de atribuição.

## Segurança e classificação da cura
O produto com alecrim de Kawski et al. (2017) continha também sal de cura; a variante de aipo utilizava insumos comerciais fornecedores de nitrato/nitrito. Chamar essas formulações de 'sem nitrito' ou 'NaCl exclusivo' seria errado. A formulação pode ser relevante às classes C2/C3, sob reavaliação normativa atual, jamais liberação C1 automática. O texto legal citado pelo estudo de 2017 é histórico, não verificação da legislação vigente em 2026.

O artigo de Bortolotto et al. (2018) trata da sinergia **antibacteriana** em ensaios específicos; não autoriza a expressão 'sinergia sensorial' nem substituição de barreiras e agentes de cura. Do mesmo modo, atividade antioxidante ou perfis GC-MS não são aprovação microbiológica ou dose.

## Próximos passos
Manter busca com recortes explícitos: pápricas por espécie e processamento, alhos fresco/desidratado, mostardas por espécie e parte, pimenta preta/branca, feno-grego, aipo e casca cítrica. Priorizar dados de estudos brasileiros originais, ampliar de modo transparente a literatura internacional e conferir os PDFs já presentes no projeto. Somente após evidência sensorial diretamente aplicável, discutir a metodologia de comparação na 12A.03.03.

Todos os gates negativos permanecem em `false`; `promotedAssociations=[]`; `approvedDosages=[]`. Nenhum protocolo ou receita, concentração ou alteração da `main` foi introduzido.

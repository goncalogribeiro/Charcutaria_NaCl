# AUDITORIA 12A.07.01 — Maturação: difusão, aw, secagem e gradientes

**Data:** 01/12/2026. **Baseline HEAD:** `07e57930d3c67f2cb8cb007736a8e522af665da6`. **Natureza:** documento técnico-científico para modelagem de registro/consulta, **sem validação sanitária ou liberação de receita**. Preserva premissas P51–P60 e distinções C1–C4.

## 1. Quadro de grandezas (não equivalentes)

| Grandeza | Unidade | Instrumento ou origem | Interpretação permitida | Limite |
|---|---|---|---|---|
| Massa | g, kg | Balança identificada | Monitoramento do rendimento | Não informa a distribuição interna |
| Perda de massa, L=(m0−mt)/m0×100 | % da massa inicial | Série de pesagens válidas | Tendência gravimétrica, se m0>0 | Não é aw, nem liberação de produto |
| Umidade (%) | % de água na amostra | Análise de composição específica | Conteúdo total de água na fração amostrada | Não mede sozinha água disponível |
| Atividade de água (aw) | Adimensional | Equipamento e amostragem adequados | Equilíbrio termodinâmico relevante para crescimento microbiano | Não certifica segurança isoladamente |
| Umidade relativa do ar (UR) | % | Termohigrômetro | Condição ambiental de transferência de massa | Não é aw do produto |
| Sal na fase aquosa (WPS) | % | Cálculo com NaCl e água **medidos** | Concentração salina da fase aquosa amostrada | Não equivale à dose de sal original |
| pH | Adimensional | pHmetro e amostragem adequada | Barreira de acidez | Não comprova letalidade |
| Geometria/espessura | mm | Medida direta | Fator de difusão | Não permite deduzir tempo seguro |

**Atenção:** WPS = 100×mNaCl/(mNaCl+mÁgua) quando ambas as massas pertencem à mesma base da análise; a grandeza é adimensional expressa em %. Não confundir sal no produto (%) com sal na fase aquosa (%). Temperatura central (quando aplicável), embalagem, patógenos e histórico das fases devem permanecer associados (Leistner, 2000; FAO; Patarata et al., 2022).

## 2. Sequência física — maturação

```text
Temperatura, UR, velocidade do ar e superfície exposta
                    |
                    v
        Evaporação superficial de água
                    ^
                    |
        Migração interna de água
     (microestrutura, espessura, NaCl)
                    |
                    v
  Possível gradiente núcleo > periferia
                    |
                    v
Secagem externa demasiadamente rápida?
   sim -> endurecimento superficial
          -> menor transferência do interior
          -> núcleo possivelmente ainda úmido
```

A FAO explica que a formação de uma camada endurecida adjacente à tripa pode restringir o fluxo de água, mantendo o núcleo úmido apesar de sinais externos de desidratação. **Aparência e percentual de massa perdida não comprovam aw do núcleo** (FAO, *Small-scale sausage production*). Modelos de difusão exigem geometria e hipótese de homogeneidade/contração: não extrapolar parâmetros entre tipos de carnes (revisão *Drying dynamics*, 2021).

## 3. Evidência primária do Brasil: salame colonial em SC

O estudo [*Detection of Enteric Viruses and Core Microbiome Analysis in Artisanal Colonial Salami-Type Dry-Fermented Sausages from Santa Catarina, Brazil*](https://pmc.ncbi.nlm.nih.gov/articles/PMC8392621/) coletou salames em **13 estabelecimentos do Vale do Rio do Peixe** sob SIE. A **Tabela 1** contém, por produto, dias de maturação, pH, % de umidade, % NaCl, % de sal em fase aquosa e aw.

| Exemplo **observacional** | Dias | Umidade | NaCl | WPS | aw |
|---|---:|---:|---:|---:|---:|
| L01 | 40 | 30,02% | 4,30% | 12,50% | 0,891 |
| L04 | 7 | 30,20% | 6,15% | 16,90% | 0,829 |
| L08 | 6 | 38,10% | 3,01% | 7,30% | 0,946 |
| L10 | 16 | 28,48% | 5,04% | 15,00% | 0,857 |

**Não é série longitudinal:** os dias se referem a produtos de produtores diferentes. A comparação visual dos dias não cria uma curva temporal de secagem ou uma regra de maturação. O artigo declara presença de agente de cura com **nitrito**, portanto não se trata de comprovação de produto NaCl-exclusivo. A não detecção viral na amostragem não equivale a demonstração experimental de inativação de vírus, toxinas ou controle de *Clostridium botulinum* (estudo catarinense, 2021).

O inventário JSON contém 12 linhas transcritas de 13 locais; a última linha não foi reconstruída por inferência. Esta limitação consta explicitamente no registro e deverá ser reconciliada na 12A.07.02.

## 4. Estudo experimental brasileiro: charque e carne salgada desidratada

[Sabadini, Hubinger, Sobral & Carvalho Jr. (2001)](https://new.scielo.br/j/cta/a/byfJBJFDYmpTzWJK8PqHNCJ/?ilang=pt_BR&lang=pt) observaram variações de aw e cor em carne bovina submetida a salga úmida e seca. No término do ensaio, relataram aw **0,79 a 10 °C** e **0,75 a 20 °C**. São valores específicos do experimento, **não metas nem normas gerais** para charque, manta ovina, salame, copa ou bresaola.

## 5. Evidência externa aplicável aos mecanismos, não a formulações

[Patarata et al. (2022)](https://pmc.ncbi.nlm.nih.gov/articles/PMC8833945/) examinaram diferentes níveis de NaCl e efeitos sobre aw e sobrevivência de *Salmonella* em chouriço. O ajuste de aw à perda de massa foi formulado **para aquelas oito combinações experimentais**; sem validação por matriz, formulação e processo não é correto oferecer a equação no aplicativo como preditor de aw. Reduções de sal alteraram o comportamento da barreira de aw, demonstrando a importância de monitorar alterações de formulação (Patarata et al., 2022).

## 6. Instrumentos viáveis e gates negativos

A etapa documental **não exige laboratório ao usuário apenas para fazer registros**. Peso, data/hora, temperatura, UR e geometria são observações acessíveis. Quando uma alegação de segurança depende de pH, aw, perfil de sal ou validação microbiológica, deve ser exibida como **não verificada** se a medição não existir. Não se convertem medições ausentes em valores calculados. O uso da balança é útil para tendência e rendimento, não aprovação.

Os sete gates de controle em `data/research/maturation-drying-12a07.json` bloqueiam inferir aw da massa, WPS da dose original, letalidade da defumação, estabilidade ambiente da aparência ou segurança sem validação. O algoritmo de tela de acompanhamento somente poderá monitorar medidas, nunca recomendar consumo, época de retirada ou validade.

## 7. Conclusão

A **12A.07.01 registra os mecanismos de secagem e gradientes**, duas fontes brasileiras relevantes, sete fontes no total, 11 variáveis, cinco mecanismos e sete gates. Continua necessário aprofundar evidências por família de produto na **12A.07.02**, reconciliar amostras e instrumentos, e diferenciar maturação de salame e carne inteira. **Nenhum parâmetro operacional aprovado.**

# AUDITORIA 12A.06.01 — Processos tecnológicos de charcutaria: fluxos, perigos e barreiras

**Data:** 01/12/2026. **Base GitHub:** `9c5f3e0b57711c7a7bd36713c3c4c712fa970a41`. **Natureza:** estrutura comparativa e fluxogramas de investigação, **não fluxogramas operacionais, instruções de preparo, PCC homologados ou receitas**. Dados: `data/research/meat-process-flows-12a06.json`.

## 1. Distinções obrigatórias

**Letalidade** é a redução/inativação de agentes-alvo por processo demonstrado; **estabilização** limita crescimento de esporulados ou outros perigos durante resfriamento/etapas de controle; **estabilidade de armazenamento** requer manutenção de barreiras sob embalagem e prazo real. Uma condição de aw final não comprova nenhuma das outras duas isoladamente. O FSIS (2023, p. 10–12) explicita a diferença entre *suporte científico do desenho* e *dados de validação da execução*. O FSIS (2021, Apêndice B) trata resfriamento separadamente de cocção, sem que seus limites sejam transferidos ao Brasil.

O Codex HACCP, em versão online histórica, recomenda construir e verificar fluxogramas pela equipe e revisar o plano quando houver mudanças de produto/processo. A versão internacional atualizada deverá ser reconciliada antes do uso normativo. O manual FAO descreve salga, secagem e cura como operações distintas e lembra que controle simples auxilia registro, sem medir diretamente contaminantes ou toxinas que exijam laboratório (FAO, manual; Codex, versão histórica).

## 2. Fluxo documental padrão, não instrução de fabricação

```mermaid
flowchart TD
 A[Identidade legal da variante] --> B[Recebimento e rastreabilidade]
 B --> C[Espécie, estrutura e geometria]
 C --> D{Qual família tecnológica?}
 D --> E[Salga e difusão]
 D --> F[Moagem e embutimento]
 D --> G[Tratamento térmico]
 E --> H[Secagem ou maturação quando pertinente]
 F --> I[Fermentação quando pertinente]
 I --> H
 G --> J[Estabilização após aquecimento]
 H --> K[Embalagem e conservação]
 J --> K
 K --> L{Há evidência por perigo e destino?}
 L -->|Não ou desconhecida| M[Pesquisa apenas; sem liberação]
 L -->|Sim, sujeito a revisão formal| N[Revisão independente de segurança e legalidade]
```

**Cada ligação é classificação de etapas possíveis, não uma rota aprovada para produção.** A matriz JSON registra oito famílias e ramificações normativas/tecnológicas. Não existe tempo, temperatura, concentração, dose ou validade embutidos no diagrama.

## 3. Dezesseis operações e suas funções

| Operação documental | Mecanismo / cuidado central | Principais registros |
|---|---|---|
| Recebimento e seleção | Contaminação da matéria-prima | Procedência, lote, temperatura |
| Corte/toalete | Geometria, exposição, recontaminação | Dimensões, tempo e higiene |
| Moagem/embutimento | Patógenos distribuídos e recontaminação | Estrutura e equipamento |
| Salga seca | Difusão, sal na fase aquosa | Cobertura, geometria, histórico |
| Salga por equilíbrio | Balanço soluto/água, heterogeneidade | Massas, contato e temperatura |
| Salmoura | Transferência, qualidade da solução | Água, lote, troca e temperatura |
| Cura convencional C2 | Efeito condicional de nitrito/nitrato | INS, teor declarado e RTIQ |
| Cura indireta vegetal C3 | Conversão e composição incertas | Espécie, extrato e função |
| Fermentação | pH ao longo do tempo e microbiota | Cultura, trajetória pH/tempo |
| Secagem | Transferência de água e gradiente | Massa, UR, T, aw medida |
| Defumação fria | Fumaça e exposição, sem letalidade presumida | Origem lenhosa, fumaça e T |
| Defumação quente | Fumaça + possível aquecimento | História térmica e HAPs |
| Cocção | Letalidade quando demonstrada | Históricos internos de T e tempo |
| Resfriamento | Estabilização contra crescimento | Curva tempo–temperatura |
| Maturação | Transformações e difusão | Ambiente, centro/superfície |
| Embalagem/distribuição | Contaminação e armazenamento | Atmosfera, cadeia fria e lote |

## 4. Oito famílias: não transportar resultados entre estruturas

| Família | Exemplo | Distinção crítica |
|---|---|---|
| Inteira salgada/dessecada | Charque × carne salgada curada dessecada | RTIQ e agentes de cura diferentes (MAPA, 2020) |
| Inteira maturada | Copa, Parma, presunto cru | Cura obrigatória ou opcional varia por identidade (MAPA, 2000) |
| Moída, fermentada e seca | Salame | Letalidade de RTE e acidificação são questões distintas |
| Cozida e resfriada | Presunto cozido, frankfurter | Cocção e estabilização devem ser demonstradas separadamente |
| Ave com pele/gordura | Magret | Não assumir RTE ou equivalência com suíno |
| Ovina seca ou dessalgada/cozida | Manta, Pinnekjøtt | Não atribuir segurança ambiente por secagem genérica |
| Defumada a frio/quente | Peças defumadas | Fumaça fria não é letalidade presumida; HAPs em etapa 12A.05 |
| Fresca para cocção | Embutido fresco | NRTE, preparo final pelo consumidor e rotulagem a verificar |

**Exemplo de gate estrutural:** a perda de massa pode ser facilmente medida para todas as peças em secagem, mas **não permite calcular automaticamente a atividade de água ou afirmar segurança microbiológica**. Isto é premissa P53, com fundamentos de transporte e heterogeneidade em 12A.02E.01–06. Um produto curado não está dispensado de segurança por possuir INS aprovado; um produto sem nitrito em sua identidade não está protegido por mera ausência desse ingrediente.

## 5. Validação e medição proporcional aos recursos

O monitoramento prático de massa, tempo, ambiente, histórico de matéria-prima e geometria é útil **para estudo de processo**. Ao pretender afirmar controle microbiológico por barreira de aw, pH, redução de patógenos ou toxina, dados científicos aplicáveis e medidas/ensaios apropriados precisam ser demonstrados; a ausência deles **bloqueia a conclusão**, não gera valor presumido. O FSIS (2023) distingue suporte do desenho e execução em condições reais; a FAO reconhece diferentes necessidades instrumentais conforme a alegação.

| Componente de evidência | Documento aceitável como triagem | Falta que bloqueia aprovação |
|---|---|---|
| Identidade | RTIQ/denominação, espécie e destino | Produto/legalidade sem enquadramento |
| Desenho científico | Artigo primário ou diretriz aplicável | Literatura de outra matriz sem correspondência |
| Execução | Registros de tempo/T e medições críticas | Histórico não rastreado |
| Perigos | APPCC e validação por agente/fase | Confundir letalidade, inibição e toxina |
| Embalagem | Condição e distribuição | Inferir validade por vácuo |
| Instrumentos | Balança e sensores para monitoramento | Substituir ensaio necessário por indicador indireto |

## 6. Fontes e limites

| Fonte | Locais examinados | Limitação |
|---|---|---|
| [USDA-FSIS (2023)](https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf) | Tabela 1, p. 10–12, diferenciações entre desenho e execução | Guia EUA, valores e exigências não transpostos |
| [USDA-FSIS (2021)](https://fsistraining.fsis.usda.gov/pluginfile.php/17042/mod_resource/content/2/Appendix-B.pdf) | Apêndice B, p. 5–6, estabilização de cozidos | Não importar curvas/limiares |
| [FAO — salga e secagem](https://www.fao.org/4/x6932e/X6932E02.htm) | Conceitos de secagem, cura e sal | Manual geral e histórico |
| [FAO — tratamento térmico](https://www.fao.org/4/x6932e/X6932E03.htm) | Cocção e aquecimento | Sem validação de lote |
| [FAO — embalagem](https://www.fao.org/4/x6932e/X6932E04.htm) e [controle](https://www.fao.org/4/x6932e/X6932E05.htm) | Proteção e medição | Não certifica estabilidade |
| [Codex HACCP — versão histórica](https://www.fao.org/4/w6419e/w6419e03.htm) | Fluxograma, reavaliação de processo | Requer reconciliação com edição atual |
| [MAPA IN 92/2020](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN922020RTCharqueCarneSalgadaMidoSalgado.pdf) e [IN 22/2000](https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf/@@download/file) | RTIQ por tipo de produto, previamente analisado | Necessária verificação da versão vigente |
| [Portal Anvisa](https://www.gov.br/anvisa/pt-br/assuntos/alimentos/seguranca-de-alimentos/controle-de-micro-organismos) | Padrões microbiológicos, triagem anterior | Padrões por categoria/alterações pendentes |

## 7. Estado e cronograma

Foram estruturadas **10 fontes, 16 operações, 8 famílias de fluxos e 10 gates**. No JSON, todos os limites, vida útil e decisões operacionais são `null`; `scienceValidated=false`, `safetyValidation=false`, `legalApproval=false` e `operationalUse=false`. A 12A.06.01 é **uma primeira matriz documental**, não desenho final APPCC.

**Próxima 12A.06.02:** aprofundar operações por módulo (salga seca, por equilíbrio, salmoura, fermentação, secagem, cocção e resfriamento), instrumentos mínimos, gradientes e pontos de decisão, sem prescrever valores. As áreas 12A.05 (defumação) e 12A.07 (maturação/gradientes) serão aprofundadas posteriormente.

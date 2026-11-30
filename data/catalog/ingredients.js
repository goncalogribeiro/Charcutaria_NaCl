'use strict';
// Single ingredient registry; legacy migration, not a scientific approval.
const ingredientCatalog = {
  "schemaVersion": 1,
  "status": "legacy_migration_pending_field_review",
  "sourceCommit": "df3af136402ba203ab259e2c4e4e16e2e201fd85",
  "limitations": [
    "Legacy defaults are software values, not recommendations.",
    "Taxonomy and sensory profiles are preliminary; no new scientific approvals.",
    "Documentary identifiers refer to preserved historical sources; exact form and matrix required."
  ],
  "entries": [
    {
      "name": "Pimenta-do-reino preta ou branca",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta-do-reino preta ou branca",
        "taxon": "Piper nigrum",
        "family": "Piperaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Piper nigrum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:682369-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto",
          "commercialForm": "preta ou branca; apresentação não especificada",
          "normative": {
            "taxon": "Piper nigrum L.",
            "parts": "frutos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "HH2007-T3-pepper"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-01",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, itens 27 e 29"
        },
        "form": "frutos secos de Piper nigrum com processamento distinto",
        "aroma": null,
        "taste": null,
        "chemesthesis": "Pungência associada à piperina",
        "status": "documentary_qualitative_description",
        "limitations": "Aroma não generalizado entre formas.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Aroma não generalizado entre formas.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 100,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta-do-reino preta ou branca"
    },
    {
      "name": "Semente de aipo",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Semente de aipo",
        "taxon": "Apium graveolens",
        "family": "Apiaceae",
        "part": "fruto seco comercializado como semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Apium graveolens L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:838067-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto seco comercializado como semente",
          "commercialForm": "fruto seco comercializado como semente",
          "normative": {
            "taxon": "Apium graveolens L.",
            "parts": "talos, folhas e sementes",
            "status": "terminology_difference",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "HH2007-T3-celery"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-02",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 8"
        },
        "form": "fruto seco",
        "aroma": "Aroma de aipo",
        "taste": "Amargo",
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Aroma de aipo",
        "order": 101,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Semente de aipo"
    },
    {
      "name": "Cebola",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Cebola",
        "taxon": "Allium cepa",
        "family": "Amaryllidaceae",
        "part": "bulbo",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Allium cepa L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:527795-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "bulbo",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Allium cepa L.",
            "parts": "bulbos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Sulfuroso, aroma de cebola",
        "families": [
          "Sulfuroso"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 24
      },
      "documentaryClaimIds": [
        "HH2007-T3-onion"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-03",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "CHOI2017",
          "year": 2017,
          "url": "https://pubmed.ncbi.nlm.nih.gov/28450021/",
          "locator": "Resumo, análise descritiva e voláteis"
        },
        "form": "bulbo fresco e pós secos por convecção",
        "aroma": "Notas verdes na cebola fresca; notas caramelizadas associadas à secagem",
        "taste": null,
        "chemesthesis": null,
        "status": "experimental_olfactory_observation",
        "limitations": "Atributos dependem da secagem; impressão adocicada não foi classificada como gosto doce. Resumo consultado; tabelas integrais não auditadas.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "published_abstract",
          "status": "bibliography_and_abstract_checked",
          "limitations": "Texto integral não auditado."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Atributos dependem da secagem; impressão adocicada não foi classificada como gosto doce. Resumo consultado; tabelas integrais não auditadas.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Sulfuroso, aroma de cebola",
        "order": 24,
        "families": [
          {
            "family": "Sulfuroso",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "bulbo",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [
          {
            "family": "Vegetal",
            "form": "bulbo fresco",
            "basis": "documentary_mapping",
            "sourceId": "CHOI2017",
            "locator": "Resumo, análise descritiva e voláteis",
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          },
          {
            "family": "Caramelizado",
            "form": "pó seco por convecção",
            "basis": "documentary_mapping",
            "sourceId": "CHOI2017",
            "locator": "Resumo, análise descritiva e voláteis",
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          }
        ],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Cebola"
    },
    {
      "name": "Alho",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Alho",
        "taxon": "Allium sativum",
        "family": "Amaryllidaceae",
        "part": "bulbo",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Allium sativum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:528796-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "bulbo",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Allium sativum L.",
            "parts": "bulbos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Sulfuroso; processamento não especificado",
        "families": [
          "Sulfuroso"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 23
      },
      "documentaryClaimIds": [
        "HH2007-T3-garlic"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-04",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "ABE2020",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6966211/",
          "year": 2020,
          "locator": "Resumo e discussão do processamento",
          "doi": "10.3892/etm.2019.8394",
          "author": "Abe; Hori; Myoda"
        },
        "form": "bulbo; processamento indeterminado",
        "aroma": null,
        "taste": null,
        "chemesthesis": null,
        "status": "identity_or_processing_context_only",
        "limitations": "Perfil volátil varia com processamento; confirmar apresentação antes de atribuir descritor.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "indexed_article_and_abstract",
          "status": "relevant_passages_checked",
          "url": "https://pubmed.ncbi.nlm.nih.gov/32010343/",
          "limitations": "Revisão bibliográfica; perfil depende do processamento; acesso direto ao PMC bloqueado."
        }
      },
      "sensoryReview": {
        "status": "context_only",
        "reason": "Perfil volátil varia com processamento; confirmar apresentação antes de atribuir descritor.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Sulfuroso; processamento não especificado",
        "order": 23,
        "families": [
          {
            "family": "Sulfuroso",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "bulbo",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Alho"
    },
    {
      "name": "Cardamomo",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Cardamomo",
        "taxon": "Elettaria cardamomum",
        "family": "Zingiberaceae",
        "part": "fruto/semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Elettaria cardamomum (L.) Maton",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/796556-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "fruto/semente",
          "commercialForm": "fruto inteiro ou sementes; confirmar",
          "normative": {
            "taxon": "Elettaria cardamomum L.",
            "parts": "sementes",
            "status": "part_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Floral, fresco e especiado",
        "families": [
          "Floral",
          "Cítrico",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 2
      },
      "documentaryClaimIds": [
        "FAO1991-T7-cardamom-0",
        "FAO1991-T7-cardamom-1",
        "FAO1991-T7-cardamom-2",
        "HH2007-T3-cardamom"
      ],
      "phytochemistryIds": [
        "BLAZ-2025-19",
        "BLAZ-2025-20",
        "BLAZ-2025-21",
        "BLAZ-2025-22",
        "BLAZ-2025-23"
      ],
      "historicalCoverageId": "COVER11A-05",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 7"
        },
        "form": "sementes de frutos secos",
        "aroma": "Aromático",
        "taste": null,
        "chemesthesis": "Ligeiramente pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Floral, fresco e especiado",
        "order": 2,
        "families": [
          {
            "family": "Floral",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto/semente",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto/semente",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Cardamomo"
    },
    {
      "name": "Anis",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Anis",
        "taxon": "Pimpinella anisum",
        "family": "Apiaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Pimpinella anisum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/846658-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "fruto",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Pimpinella anisum L.",
            "parts": "frutos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Anisado, impressão adocicada",
        "families": [
          "Anisado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 12
      },
      "documentaryClaimIds": [
        "FAO1991-T7-anise-1"
      ],
      "phytochemistryIds": [
        "PLANTS-2022-2617-38",
        "PLANTS-2022-2617-39"
      ],
      "historicalCoverageId": "COVER11A-06",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 3"
        },
        "form": "fruto seco",
        "aroma": "Anisado, lembra alcaçuz",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Anisado, impressão adocicada",
        "order": 12,
        "families": [
          {
            "family": "Anisado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 3",
            "form": "fruto seco",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Anis"
    },
    {
      "name": "Alcaravia",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Alcaravia",
        "taxon": "Carum carvi",
        "family": "Apiaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Carum carvi L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:839677-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Carum carvi L.",
            "parts": "sementes",
            "status": "terminology_difference",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Especiado, herbal e toque cítrico",
        "families": [
          "Especiado",
          "Cítrico"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 15
      },
      "documentaryClaimIds": [
        "FAO1991-T7-caraway-0",
        "FAO1991-T7-caraway-1"
      ],
      "phytochemistryIds": [
        "PLANTS-2022-2617-40",
        "PLANTS-2022-2617-41"
      ],
      "historicalCoverageId": "COVER11A-07",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 6"
        },
        "form": "fruto seco",
        "aroma": null,
        "taste": null,
        "chemesthesis": null,
        "status": "identity_or_processing_context_only",
        "limitations": "A fonte descreve sabor aromático e identifica d-carvona, sem distinguir modalidades; não atribuir aroma mentolado.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "context_only",
        "reason": "A fonte descreve sabor aromático e identifica d-carvona, sem distinguir modalidades; não atribuir aroma mentolado.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado, herbal e toque cítrico",
        "order": 15,
        "families": [
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Cítrico",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Alcaravia"
    },
    {
      "name": "Macis",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Macis",
        "taxon": "Myristica fragrans",
        "family": "Myristicaceae",
        "part": "arilo",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Myristica fragrans Houtt.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/586076-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "arilo",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Myristica fragrans Houtt",
            "parts": "sementes e arilos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Quente e especiado",
        "families": [
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 17
      },
      "documentaryClaimIds": [
        "FAO1991-T7-mace-0",
        "FAO1991-T7-mace-1",
        "FAO1991-T7-mace-2",
        "HH2007-T3-mace"
      ],
      "phytochemistryIds": [
        "MACE-32515616-46",
        "MACE-32515616-47",
        "MACE-32515616-48",
        "MACE-32515616-49",
        "MACE-32515616-50"
      ],
      "historicalCoverageId": "COVER11A-08",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 19"
        },
        "form": "arilo seco",
        "aroma": "Lembra noz-moscada",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado, lembra noz-moscada",
        "order": 17,
        "families": [
          {
            "family": "Especiado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 19",
            "form": "arilo seco",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Macis"
    },
    {
      "name": "Manjerona",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Manjerona",
        "taxon": "Origanum majorana",
        "family": "Lamiaceae",
        "part": "partes aéreas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Origanum majorana L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/453303-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "partes aéreas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Majorana hortensis Moench. ou Origanum majorana L.",
            "parts": "folhas e talos",
            "status": "part_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Herbal e floral",
        "families": [
          "Herbal",
          "Floral"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 9
      },
      "documentaryClaimIds": [
        "FAO1991-T7-marjoram-0",
        "FAO1991-T7-marjoram-1",
        "FAO1991-T7-marjoram-2"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-09",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 20"
        },
        "form": "folhas secas e possíveis ápices florais",
        "aroma": "Aroma agradável característico",
        "taste": "Ligeiramente amargo",
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal e floral",
        "order": 9,
        "families": [
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "folhas secas e possíveis ápices florais",
            "qualification": "Classificação culinária preliminar; o documento não especifica esta família."
          },
          {
            "family": "Floral",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "partes aéreas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Manjerona"
    },
    {
      "name": "Estragão",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Estragão",
        "taxon": "Artemisia dracunculus",
        "family": "Asteraceae",
        "part": "partes aéreas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Artemisia dracunculus L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/307848-2",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "partes aéreas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Artemisia dracunculus L.",
            "parts": "folhas e talos",
            "status": "part_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Herbal e anisado",
        "families": [
          "Herbal",
          "Anisado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 14
      },
      "documentaryClaimIds": [
        "FAO1991-T7-tarragon-1",
        "FAO1991-T7-tarragon-2"
      ],
      "phytochemistryIds": [
        "TARR-2020-42",
        "TARR-2020-43",
        "TARR-2020-44",
        "TARR-2020-45"
      ],
      "historicalCoverageId": "COVER11A-10",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 35"
        },
        "form": "folhas e ápices florais secos",
        "aroma": "Anisado",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal e anisado",
        "order": 14,
        "families": [
          {
            "family": "Anisado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 35",
            "form": "folhas e ápices florais secos",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          },
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "partes aéreas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Estragão"
    },
    {
      "name": "Mostarda em semente",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Mostarda em semente",
        "taxon": "Sinapis / Brassica",
        "family": "Brassicaceae",
        "part": "semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "semente",
          "commercialForm": "semente; espécie indeterminada",
          "normative": {
            "taxon": "Sinapsis alba L. / Brassica alba Rabenth / Brassica nigra (L.) Koch / Sinapis nigra L. / Brassica hirta Moench. / Brassica juncea L.",
            "parts": "sementes",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Sinapis alba L.",
                "url": "https://powo.science.kew.org/taxon/288952-1",
                "note": "Nome aceito POWO"
              },
              {
                "name": "Brassica nigra (L.) W.D.J.Koch",
                "url": "https://powo.science.kew.org/taxon/279422-1",
                "note": "Sinônimo de Mutarda nigra na classificação POWO; taxonomias alternativas mantêm Brassica"
              },
              {
                "name": "Brassica × juncea (L.) Czern.",
                "url": "https://powo.science.kew.org/taxon/60442520-2",
                "note": "Sinônimo de × Brassarda juncea na classificação POWO"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO1991-T7-mustard-0",
        "FAO1991-T7-mustard-1"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-11",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 21"
        },
        "form": "sementes de Brassica/Sinapis",
        "aroma": null,
        "taste": null,
        "chemesthesis": null,
        "status": "identity_or_processing_context_only",
        "limitations": "Espécie e preparo precisam ser identificados; não atribuir pungência uniforme.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "context_only",
        "reason": "Espécie e preparo precisam ser identificados; não atribuir pungência uniforme.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 110,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Mostarda em semente"
    },
    {
      "name": "Páprica não especificada",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Páprica não especificada",
        "taxon": "Capsicum spp.",
        "family": "Solanaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "fruto",
          "commercialForm": "tipo e processamento indeterminados",
          "normative": {
            "taxon": "Capsicum annuum L. var. annuum",
            "parts": "frutos",
            "status": "conditional_candidate_only",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Capsicum annuum L.",
                "url": "https://powo.science.kew.org/taxon/316944-2",
                "note": "Espécie candidata; não confirma variedade comercial"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO1991-T7-paprika-0",
        "FAO1991-T7-paprika-1",
        "FAO1991-T7-paprika-2",
        "HH2007-T3-paprika"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-12",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 25"
        },
        "form": "fruto vermelho maduro seco moído",
        "aroma": null,
        "taste": null,
        "chemesthesis": "Depende da apresentação",
        "status": "documentary_qualitative_description",
        "limitations": "Definição FDA abrange não pungente e ligeiramente pungente; não extrapolar a todas as pápricas comerciais.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Definição FDA abrange não pungente e ligeiramente pungente; não extrapolar a todas as pápricas comerciais.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 111,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Páprica não especificada"
    },
    {
      "name": "Pimenta não especificada",
      "category": "spice",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta não especificada",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "identity_required",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "status": "identity_required",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO1991-T7-pepper-0",
        "FAO1991-T7-pepper-1",
        "FAO1991-T7-pepper-2"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-13",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryReview": {
        "status": "identity_required",
        "reason": "Nome genérico não identifica táxon, parte vegetal ou processamento; não atribuir aroma, gosto ou pungência.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 112,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta não especificada"
    },
    {
      "name": "Pimenta-do-reino",
      "category": "spice",
      "legacyDefaultGPerKg": 3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta-do-reino",
        "taxon": "Piper nigrum",
        "family": "Piperaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Piper nigrum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:682369-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto",
          "commercialForm": "fruto preto seco; moagem não especificada",
          "normative": {
            "taxon": "Piper nigrum L.",
            "parts": "frutos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Piper nigrum",
        "Piperina; β-cariofileno",
        "Pungente; amadeirado"
      ],
      "preliminaryCulinary": {
        "description": "Amadeirado e especiado; pungência separada",
        "families": [
          "Amadeirado",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 25
      },
      "documentaryClaimIds": [
        "FAO-SSSP-T4-black-pepper",
        "FAO-SSSP-T5-black-pepper",
        "FAO-SSSP-T6-black-pepper"
      ],
      "phytochemistryIds": [
        "SP21-14",
        "PIP-KOREA-71-1",
        "PIP-VIETNAM-160-1",
        "PIP-THAI-28-1"
      ],
      "historicalCoverageId": "COVER11A-14",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 27"
        },
        "form": "fruto imaturo seco, moído",
        "aroma": "Aroma penetrante característico",
        "taste": null,
        "chemesthesis": "Pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Amadeirado e especiado; pungência separada",
        "order": 25,
        "families": [
          {
            "family": "Amadeirado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta-do-reino"
    },
    {
      "name": "Pimenta-branca",
      "category": "spice",
      "legacyDefaultGPerKg": 2,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta-branca",
        "taxon": "Piper nigrum",
        "family": "Piperaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Piper nigrum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:682369-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto",
          "commercialForm": "fruto sem envoltório externo; moagem não especificada",
          "normative": {
            "taxon": "Piper nigrum L.",
            "parts": "frutos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Piper nigrum",
        "Piperina",
        "Pungente"
      ],
      "preliminaryCulinary": {
        "description": "Especiado; pungência separada",
        "families": [
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 26
      },
      "documentaryClaimIds": [
        "FAO-SSSP-T4-white-pepper",
        "FAO-SSSP-T6-white-pepper"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-15",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 29"
        },
        "form": "fruto maduro seco sem envoltório externo",
        "aroma": null,
        "taste": null,
        "chemesthesis": "Pungência associada à piperina",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado; pungência separada",
        "order": 26,
        "families": [
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta-branca"
    },
    {
      "name": "Alho seco",
      "category": "spice",
      "legacyDefaultGPerKg": 3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Alho seco",
        "taxon": "Allium sativum",
        "family": "Amaryllidaceae",
        "part": "bulbo",
        "processing": "seco",
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Allium sativum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:528796-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "bulbo",
          "commercialForm": "seco; pó ou granulado não determinado",
          "normative": {
            "taxon": "Allium sativum L.",
            "parts": "bulbos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Allium sativum",
        "Compostos organossulfurados",
        "Sulfuroso"
      ],
      "preliminaryCulinary": {
        "description": "Sulfuroso, aroma de alho seco",
        "families": [
          "Sulfuroso"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 22
      },
      "documentaryClaimIds": [
        "AFDO23-garlic",
        "ERIC23-garlic"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-16",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "GARLIC-SENSORY-2022",
          "year": 2022,
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9843716/",
          "locator": "Tabela 2 e conclusão",
          "author": "Hwang; Kim",
          "doi": "10.3746/pnf.2022.27.4.464"
        },
        "form": "alho comercial em pó",
        "aroma": "Amostras com notas que lembram alho fresco ou tostado",
        "taste": null,
        "chemesthesis": null,
        "status": "experimental_olfactory_observation",
        "limitations": "Oito produtos comerciais: seis declarados 100% alho, GP6 com 70% alho e 30% farinha de milho, GP7 com 33,4% alho, 33,3% pão em pó e 33,3% farinha de milho. Métodos de secagem desconhecidos. Avaliação ortonasal de amostras diluídas; não extrapolar intensidade ou dose a granulado, alho fresco ou carne. Verificar composição no rótulo.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "original_article_text_tables_1_2",
          "status": "relevant_passages_checked",
          "url": "https://www.pnfs.or.kr/journal/download_pdf.php?doi=10.3746%2Fpnf.2022.27.4.464",
          "limitations": "Texto e tabelas extraídos; captura visual indisponível. Avaliação ortonasal de amostras diluídas.",
          "sampleComposition": {
            "pureGarlicSamples": 6,
            "totalSamples": 8,
            "GP6GarlicMassPercent": 70,
            "GP7GarlicMassPercent": 33.4,
            "trainedPanelists": 6
          }
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Oito amostras comerciais de alho em pó; não transferir a alho granulado ou fresco.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Sulfuroso, aroma de alho seco",
        "order": 22,
        "families": [
          {
            "family": "Sulfuroso",
            "basis": "documentary_mapping",
            "sourceId": "GARLIC-SENSORY-2022",
            "locator": "Tabela 2 e conclusão",
            "form": "alho comercial em pó",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Alho seco"
    },
    {
      "name": "Alho fresco",
      "category": "spice",
      "legacyDefaultGPerKg": 8,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Alho fresco",
        "taxon": "Allium sativum",
        "family": "Amaryllidaceae",
        "part": "bulbo",
        "processing": "fresco",
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Allium sativum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:528796-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "bulbo",
          "commercialForm": "bulbo fresco",
          "normative": {
            "taxon": "Allium sativum L.",
            "parts": "bulbos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Allium sativum",
        "Alicina e derivados",
        "Sulfuroso"
      ],
      "preliminaryCulinary": {
        "description": "Sulfuroso, aroma de alho",
        "families": [
          "Sulfuroso"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 21
      },
      "documentaryClaimIds": [
        "FAO-SSSP-FRESH2-garlic",
        "FAO-SSSP-MERGUEZ1-garlic",
        "RGM2025-C-garlic"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-17",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "ABE2020",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6966211/",
          "year": 2020,
          "locator": "Seção Volatile compounds of fresh garlic",
          "doi": "10.3892/etm.2019.8394",
          "author": "Abe; Hori; Myoda"
        },
        "form": "bulbo fresco triturado",
        "aroma": "Sulfuroso, característico de alho fresco",
        "taste": null,
        "chemesthesis": null,
        "status": "documentary_qualitative_description",
        "limitations": "A formação de alicina após ruptura dos tecidos e sua degradação alteram o aroma; não transferir a alho seco.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "indexed_article_and_abstract",
          "status": "relevant_passages_checked",
          "url": "https://pubmed.ncbi.nlm.nih.gov/32010343/",
          "limitations": "Revisão bibliográfica, não painel próprio de carne; acesso direto ao PMC bloqueado."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "A formação de alicina após ruptura dos tecidos e sua degradação alteram o aroma; não transferir a alho seco.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Sulfuroso, aroma de alho",
        "order": 21,
        "families": [
          {
            "family": "Sulfuroso",
            "basis": "documentary_mapping",
            "sourceId": "ABE2020",
            "locator": "Seção Volatile compounds of fresh garlic",
            "form": "bulbo fresco triturado",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Alho fresco"
    },
    {
      "name": "Páprica doce",
      "category": "spice",
      "legacyDefaultGPerKg": 5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Páprica doce",
        "taxon": "Capsicum spp.",
        "family": "Solanaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "fruto",
          "commercialForm": "fruto seco moído; confirmar identidade",
          "normative": {
            "taxon": "Capsicum annuum L. var. annuum",
            "parts": "frutos",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Capsicum annuum L.",
                "url": "https://powo.science.kew.org/taxon/316944-2",
                "note": "Espécie candidata; não confirma variedade comercial"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "RGM2025-A-paprika"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-18",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 25"
        },
        "form": "fruto maduro seco e moído",
        "aroma": null,
        "taste": null,
        "chemesthesis": "Não pungente na definição de páprica doce",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 117,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Páprica doce"
    },
    {
      "name": "Páprica defumada",
      "category": "spice",
      "legacyDefaultGPerKg": 3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Páprica defumada",
        "taxon": "Capsicum spp.",
        "family": "Solanaceae",
        "part": "fruto",
        "processing": "defumada",
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "fruto",
          "commercialForm": "fruto seco moído; defumação declarada",
          "normative": {
            "taxon": "Capsicum annuum L. var. annuum",
            "parts": "frutos",
            "status": "conditional_candidate_only",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Capsicum annuum L.",
                "url": "https://powo.science.kew.org/taxon/316944-2",
                "note": "Espécie candidata; não confirma variedade comercial"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Defumado, aroma de pimentão",
        "families": [
          "Defumado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 20
      },
      "documentaryClaimIds": [
        "AFDO23-paprika"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-19",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "EU-VERA-2025",
          "year": 2025,
          "url": "https://eur-lex.europa.eu/eli/C/2025/3697/oj/eng",
          "locator": "Descrição do produto, Pimentón de la Vera"
        },
        "form": "frutos secos com fumaça de madeira e moídos",
        "aroma": "Defumado, característico da secagem com fumaça de madeira",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Especificação DOP; não generalizar intensidade ou pungência a outras pápricas, nem inferir segurança.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "official_indexed_product_description",
          "status": "relevant_passages_checked",
          "url": "https://eur-lex.europa.eu/eli/C/2025/3697/oj/eng",
          "limitations": "Excerto oficial indexado; descrição específica do Pimentón de la Vera."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Especificação DOP; não generalizar intensidade ou pungência a outras pápricas, nem inferir segurança.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Defumado, aroma de pimentão",
        "order": 20,
        "families": [
          {
            "family": "Defumado",
            "basis": "documentary_mapping",
            "sourceId": "EU-VERA-2025",
            "locator": "Descrição do produto, Pimentón de la Vera",
            "form": "frutos secos com fumaça de madeira e moídos",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Páprica defumada"
    },
    {
      "name": "Alecrim",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Alecrim",
        "taxon": "Salvia rosmarinus",
        "family": "Lamiaceae",
        "part": "folhas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Salvia rosmarinus Spenn.",
          "synonyms": [
            "Rosmarinus officinalis L."
          ],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/457138-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "folhas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Rosmarinus officinalis L.",
            "parts": "folhas e talos",
            "status": "synonym_correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Salvia rosmarinus",
        "Cineol; cânfora",
        "Herbal"
      ],
      "preliminaryCulinary": {
        "description": "Herbal, resinoso e fresco",
        "families": [
          "Herbal",
          "Resinoso"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 6
      },
      "documentaryClaimIds": [
        "FAO-SSSP-T3-rosemary",
        "FAO-SSSP-T5-rosemary",
        "FAO-SSSP-T6-rosemary"
      ],
      "phytochemistryIds": [
        "PLANTS-2023-RO-33",
        "PLANTS-2023-RO-34",
        "PLANTS-2023-RO-35"
      ],
      "historicalCoverageId": "COVER11A-20",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 30"
        },
        "form": "folha seca triturada",
        "aroma": "Lembra chá, levemente canforado",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal, resinoso e fresco",
        "order": 6,
        "families": [
          {
            "family": "Canforado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 30",
            "form": "folha seca triturada",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          },
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "folhas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Resinoso",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "folhas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Alecrim"
    },
    {
      "name": "Tomilho",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Tomilho",
        "taxon": "Thymus vulgaris",
        "family": "Lamiaceae",
        "part": "partes aéreas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Thymus vulgaris L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/461765-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "partes aéreas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Thymus vulgaris L.",
            "parts": "folhas e talos",
            "status": "part_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Thymus vulgaris",
        "Timol; carvacrol",
        "Herbal; fenólico"
      ],
      "preliminaryCulinary": {
        "description": "Herbal e especiado",
        "families": [
          "Herbal",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 7
      },
      "documentaryClaimIds": [
        "FAO1991-T7-thyme-1",
        "FAO1991-T7-thyme-2"
      ],
      "phytochemistryIds": [
        "FFT-2021-77-24",
        "FFT-2021-77-25",
        "FFT-2021-77-26",
        "FFT-2021-77-27",
        "LIFE-2022-1783-36",
        "LIFE-2022-1783-37"
      ],
      "historicalCoverageId": "COVER11A-21",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 36"
        },
        "form": "folhas e ápices florais secos",
        "aroma": "Aroma característico",
        "taste": null,
        "chemesthesis": "Pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal e especiado",
        "order": 7,
        "families": [
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "partes aéreas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "partes aéreas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Tomilho"
    },
    {
      "name": "Louro",
      "category": "spice",
      "legacyDefaultGPerKg": 0.5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Louro",
        "taxon": "Laurus nobilis",
        "family": "Lauraceae",
        "part": "folhas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Laurus nobilis L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/465049-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "folhas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Laurus nobilis L.",
            "parts": "folhas",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Laurus nobilis",
        "1,8-cineol",
        "Herbal"
      ],
      "preliminaryCulinary": {
        "description": "Herbal, balsâmico",
        "families": [
          "Herbal"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 11
      },
      "documentaryClaimIds": [
        "FAO1991-T7-bay-0",
        "FAO1991-T7-bay-1"
      ],
      "phytochemistryIds": [
        "SP21-13"
      ],
      "historicalCoverageId": "COVER11A-22",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 5"
        },
        "form": "folha seca triturada",
        "aroma": "Aroma delicado característico",
        "taste": "Amargo",
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal, balsâmico",
        "order": 11,
        "families": [
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "folhas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Louro"
    },
    {
      "name": "Zimbro",
      "category": "spice",
      "legacyDefaultGPerKg": 2,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Zimbro",
        "taxon": "Juniperus communis",
        "family": "Cupressaceae",
        "part": "gálbulo",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Juniperus communis L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/30088655-2",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "gálbulo",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Juniperus communis L.",
            "parts": "folhas e frutos",
            "status": "terminology_difference",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Juniperus communis L. (gálbulos maduros)",
        "α-pineno; sabineno; mirceno; germacreno D (óleo essencial; Chatzopoulou e Katsiotis 1993; Orav et al. 2010)",
        "Resinoso; amadeirado (descritores preliminares, não intensidade medida)"
      ],
      "preliminaryCulinary": {
        "description": "Resinoso, pinheiro, madeira e toque cítrico",
        "families": [
          "Resinoso",
          "Amadeirado",
          "Cítrico"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 0
      },
      "documentaryClaimIds": [
        "FAO-SSSP-T4-juniper",
        "EU-2016-JUN-36"
      ],
      "phytochemistryIds": [
        "JEO-2020-1",
        "JEO-2020-2",
        "JEO-2020-3",
        "JEO-2020-4",
        "JEO-2020-5",
        "JEO-2020-6",
        "JEO-2020-7",
        "JEO-2020-8"
      ],
      "historicalCoverageId": "COVER11A-23",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FALASCA2016",
          "year": 2016,
          "url": "https://www.sciencedirect.com/science/article/pii/S0305197816301880",
          "locator": "Introdução",
          "doi": "10.1016/j.bse.2016.07.026",
          "author": "Falasca et al."
        },
        "form": "gálbulos de Juniperus communis",
        "aroma": "Aroma de conífera, balsâmico, com nota frutada discreta",
        "taste": "Ligeiramente amargo",
        "chemesthesis": null,
        "status": "literature_qualitative_description",
        "limitations": "Descrição bibliográfica na introdução, não ensaio sensorial do estudo. Composição depende de origem e maturação.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "original_article_introduction",
          "status": "relevant_passages_checked",
          "url": "https://www.iris.unina.it/retrieve/e268a72d-b9b8-4c8f-e053-1705fe0a812c/J.communis%20biochemical%20syst..pdf",
          "limitations": "Descrição bibliográfica confirmada no texto indexado da introdução; não ensaio sensorial. Captura visual indisponível."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição bibliográfica na introdução, não ensaio sensorial do estudo. Composição depende de origem e maturação.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Resinoso, pinheiro, madeira e toque cítrico",
        "order": 0,
        "families": [
          {
            "family": "Resinoso",
            "basis": "documentary_mapping",
            "sourceId": "FALASCA2016",
            "locator": "Introdução",
            "form": "gálbulos de Juniperus communis",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          },
          {
            "family": "Frutado",
            "basis": "documentary_mapping",
            "sourceId": "FALASCA2016",
            "locator": "Introdução",
            "form": "gálbulos de Juniperus communis",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          },
          {
            "family": "Amadeirado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "gálbulo",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Cítrico",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "gálbulo",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Zimbro"
    },
    {
      "name": "Coentro",
      "category": "spice",
      "legacyDefaultGPerKg": 3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Coentro",
        "taxon": "Coriandrum sativum",
        "family": "Apiaceae",
        "part": "fruto ou folha não especificado",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Coriandrum sativum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/840760-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "fruto ou folha não especificado",
          "commercialForm": "fruto ou folha; confirmar",
          "normative": {
            "taxon": "Coriandrum sativum L.",
            "parts": "talos, folhas e frutos",
            "status": "part_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Coriandrum sativum",
        "Linalol",
        "Floral; cítrico"
      ],
      "preliminaryCulinary": {
        "description": "Se em grão: floral e cítrico; folhas têm perfil diferente",
        "families": [
          "Floral",
          "Cítrico"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 1
      },
      "documentaryClaimIds": [
        "FAO1991-T7-coriander-0",
        "FAO1991-T7-coriander-1",
        "FAO1991-T7-coriander-2",
        "HH2007-T3-coriander"
      ],
      "phytochemistryIds": [
        "SATYAL-2020-15",
        "SATYAL-2020-16",
        "SATYAL-2020-17",
        "SATYAL-2020-18"
      ],
      "historicalCoverageId": "COVER11A-24",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 12"
        },
        "form": "fruto seco",
        "aroma": "Aroma característico suave",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Se em grão: floral e cítrico; folhas têm perfil diferente",
        "order": 1,
        "families": [],
        "conditionalFamilies": [
          {
            "family": "Floral",
            "form": "fruto",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          },
          {
            "family": "Cítrico",
            "form": "fruto",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          }
        ],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Coentro"
    },
    {
      "name": "Erva-doce",
      "category": "spice",
      "legacyDefaultGPerKg": 2,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Erva-doce",
        "taxon": "Foeniculum vulgare",
        "family": "Apiaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Foeniculum vulgare Mill.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/842680-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "fruto",
          "commercialForm": "fruto; processamento não especificado",
          "normative": {
            "taxon": "Foeniculum vulgare Mill.",
            "parts": "folhas e talos",
            "status": "part_mismatch",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false,
            "note": "Frutos constam do Anexo I (chás), não da linha de funcho no Anexo II (especiarias). Não inferir autorização para uso como especiaria.",
            "teaAnnexParts": "frutos"
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Foeniculum vulgare (confirmar espécie)",
        "Anetol",
        "Anisado"
      ],
      "preliminaryCulinary": {
        "description": "Anisado, impressão adocicada",
        "families": [
          "Anisado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 13
      },
      "documentaryClaimIds": [
        "AFDO23-fennel"
      ],
      "phytochemistryIds": [
        "FFT-2021-77-31",
        "FFT-2021-77-32"
      ],
      "historicalCoverageId": "COVER11A-25",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FENNEL-THYME-2005",
          "year": 2005,
          "doi": "10.1021/jf050340+",
          "url": "https://pubmed.ncbi.nlm.nih.gov/15969523/",
          "locator": "Resumo, resultados GC-O"
        },
        "form": "extratos voláteis de frutos de Foeniculum vulgare",
        "aroma": "Anisado; notas canforadas e de cogumelo identificadas por GC-O",
        "taste": null,
        "chemesthesis": null,
        "status": "experimental_olfactory_observation",
        "limitations": "Descrição de compostos odoríferos em extratos; não é perfil sensorial integral ou intensidade no produto.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "published_abstract",
          "status": "bibliography_and_abstract_checked",
          "limitations": "Texto integral não auditado."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição de compostos odoríferos em extratos; não é perfil sensorial integral ou intensidade no produto.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Anisado, impressão adocicada",
        "order": 13,
        "families": [],
        "conditionalFamilies": [
          {
            "family": "Anisado",
            "form": "extrato volátil de frutos",
            "basis": "documentary_mapping",
            "sourceId": "FENNEL-THYME-2005",
            "locator": "Resumo, resultados GC-O",
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          },
          {
            "family": "Canforado",
            "form": "extrato volátil de frutos",
            "basis": "documentary_mapping",
            "sourceId": "FENNEL-THYME-2005",
            "locator": "Resumo, resultados GC-O",
            "qualification": "Forma específica não selecionável no cadastro atual; não contar na roda."
          }
        ],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Funcho (erva-doce)"
    },
    {
      "name": "Cominho",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Cominho",
        "taxon": "Cuminum cyminum",
        "family": "Apiaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Cuminum cyminum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/840882-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "fruto",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Cuminun cyminum L.",
            "parts": "frutos",
            "status": "normative_spelling_difference",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Cuminum cyminum",
        "Cuminaldeído",
        "Terroso"
      ],
      "preliminaryCulinary": {
        "description": "Terroso, quente e especiado",
        "families": [
          "Terroso",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 5
      },
      "documentaryClaimIds": [
        "FAO1991-T7-cumin-0",
        "FAO1991-T7-cumin-1",
        "FAO1991-T7-cumin-2",
        "HH2007-T3-cumin"
      ],
      "phytochemistryIds": [
        "SP21-11",
        "SP21-12"
      ],
      "historicalCoverageId": "COVER11A-26",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 13"
        },
        "form": "fruto seco",
        "aroma": "Aroma característico",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Terroso e especiado",
        "order": 5,
        "families": [
          {
            "family": "Terroso",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "fruto",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Cominho"
    },
    {
      "name": "Noz-moscada",
      "category": "spice",
      "legacyDefaultGPerKg": 0.5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Noz-moscada",
        "taxon": "Myristica fragrans",
        "family": "Myristicaceae",
        "part": "semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Myristica fragrans Houtt.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/586076-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "semente",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Myristica fragrans Houtt",
            "parts": "sementes e arilos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Myristica fragrans",
        "Sabineno; miristicina",
        "Amadeirado"
      ],
      "preliminaryCulinary": {
        "description": "Quente, amadeirado e especiado",
        "families": [
          "Amadeirado",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 16
      },
      "documentaryClaimIds": [
        "FAO1991-T7-nutmeg-0",
        "FAO1991-T7-nutmeg-1",
        "FAO1991-T7-nutmeg-2",
        "HH2007-T3-nutmeg"
      ],
      "phytochemistryIds": [
        "NUTMEG-2010-51",
        "NUTMEG-2010-52",
        "NUTMEG-2010-53",
        "NUTMEG-2010-54"
      ],
      "historicalCoverageId": "COVER11A-27",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 23"
        },
        "form": "semente seca",
        "aroma": "Aroma característico marcante",
        "taste": "Ligeiramente amargo",
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Amadeirado e especiado",
        "order": 16,
        "families": [
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "semente seca",
            "qualification": "Classificação culinária preliminar; o documento não especifica esta família."
          },
          {
            "family": "Amadeirado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "semente",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Noz-moscada"
    },
    {
      "name": "Cravo",
      "category": "spice",
      "legacyDefaultGPerKg": 0.2,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Cravo",
        "taxon": "Syzygium aromaticum",
        "family": "Myrtaceae",
        "part": "botão floral",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Syzygium aromaticum (L.) Merr. & L.M.Perry",
          "synonyms": [
            "Caryophyllus aromaticus L.",
            "Eugenia caryophyllata Thunb."
          ],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/601421-1",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "botão floral",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Caryophyllus aromaticus L. ou Eugenia caryphyllata Thumb",
            "parts": "botões florais",
            "status": "synonym_correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Syzygium aromaticum",
        "Eugenol",
        "Fenólico"
      ],
      "preliminaryCulinary": {
        "description": "Quente, aroma característico de cravo",
        "families": [
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 3
      },
      "documentaryClaimIds": [
        "FAO1991-T7-clove-0",
        "FAO1991-T7-clove-1",
        "FAO1991-T7-clove-2",
        "HH2007-T3-clove"
      ],
      "phytochemistryIds": [
        "SP21-8"
      ],
      "historicalCoverageId": "COVER11A-28",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 11"
        },
        "form": "botão floral seco",
        "aroma": "Aroma característico",
        "taste": null,
        "chemesthesis": "Pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado, aroma característico de cravo",
        "order": 3,
        "families": [
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "botão floral",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Cravo"
    },
    {
      "name": "Canela",
      "category": "spice",
      "legacyDefaultGPerKg": 0.3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Canela",
        "taxon": "Cinnamomum spp.",
        "family": "Lauraceae",
        "part": "casca",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "casca",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Cinnamomum cassia Ness ex Blume / Cinnamomum burmannii / Cinnamomum zeylanicum Ness",
            "parts": "cascas",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Cinnamomum verum J.Presl",
                "url": "https://powo.science.kew.org/taxon/463752-1",
                "note": "Candidata"
              },
              {
                "name": "Cinnamomum burmanni (Nees & T.Nees) Blume",
                "url": "https://powo.science.kew.org/taxon/463328-1",
                "note": "POWO inclui C. cassia Nees ex Blume como sinônimo; não confundir diferentes autorias de cassia"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Cinnamomum spp.",
        "Cinamaldeído",
        "Quente"
      ],
      "preliminaryCulinary": {
        "description": "Quente, amadeirado, impressão adocicada",
        "families": [
          "Especiado",
          "Amadeirado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 4
      },
      "documentaryClaimIds": [
        "FAO1991-T7-cinnamon-1",
        "HH2007-T3-cinnamon"
      ],
      "phytochemistryIds": [
        "SP21-9",
        "SP21-10"
      ],
      "historicalCoverageId": "COVER11A-29",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 10"
        },
        "form": "casca seca",
        "aroma": "Aroma típico de canela",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado, amadeirado, impressão aromática adocicada",
        "order": 4,
        "families": [
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "casca",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Amadeirado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "casca",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Canela"
    },
    {
      "name": "Gengibre",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Gengibre",
        "taxon": "Zingiber officinale",
        "family": "Zingiberaceae",
        "part": "rizoma",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Zingiber officinale Roscoe",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/798372-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "rizoma",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Zingiber officinale Roscoe",
            "parts": "rizomas",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Zingiber officinale",
        "Gingeróis; shogaóis",
        "Pungente"
      ],
      "preliminaryCulinary": {
        "description": "Cítrico e especiado; pungência separada",
        "families": [
          "Cítrico",
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 27
      },
      "documentaryClaimIds": [
        "FAO1991-T7-ginger-0",
        "FAO1991-T7-ginger-1",
        "FAO1991-T7-ginger-2",
        "HH2007-T3-ginger"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-30",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 17"
        },
        "form": "rizoma seco",
        "aroma": "Aroma característico",
        "taste": null,
        "chemesthesis": "Pungente",
        "status": "documentary_qualitative_description",
        "limitations": "Não adotar atribuição histórica da pungência ao zingibereno; não transferir a rizoma fresco.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Não adotar atribuição histórica da pungência ao zingibereno; não transferir a rizoma fresco.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Cítrico e especiado; pungência separada",
        "order": 27,
        "families": [
          {
            "family": "Cítrico",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "rizoma",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          },
          {
            "family": "Especiado",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "rizoma",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Gengibre"
    },
    {
      "name": "Orégano",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Orégano",
        "taxon": "Origanum spp.",
        "family": "Lamiaceae",
        "part": "partes aéreas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "partes aéreas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Origanum vulgare L. / Lippia graveolens Kunth",
            "parts": "folhas e talos",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Origanum vulgare L.",
                "url": "https://powo.science.kew.org/taxon/453395-1",
                "note": "Candidata"
              },
              {
                "name": "Lippia graveolens Kunth",
                "url": "https://powo.science.kew.org/taxon/863641-1",
                "note": "Sinônimo de Lippia origanoides segundo POWO; não equiparar ao Origanum"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Origanum spp.",
        "Carvacrol; timol",
        "Herbal"
      ],
      "preliminaryCulinary": {
        "description": "Herbal, típico de orégano",
        "families": [
          "Herbal"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 8
      },
      "documentaryClaimIds": [
        "FAO-SSSP-T5-oregano"
      ],
      "phytochemistryIds": [
        "FFT-2021-77-28",
        "FFT-2021-77-29",
        "FFT-2021-77-30"
      ],
      "historicalCoverageId": "COVER11A-31",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 24"
        },
        "form": "folha seca triturada",
        "aroma": "Canforado",
        "taste": "Ligeiramente amargo",
        "chemesthesis": "Pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal, típico de orégano",
        "order": 8,
        "families": [
          {
            "family": "Canforado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 24",
            "form": "folha seca triturada",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          },
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "partes aéreas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Orégano"
    },
    {
      "name": "Mostarda",
      "category": "spice",
      "legacyDefaultGPerKg": 2,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Mostarda",
        "taxon": "Sinapis / Brassica",
        "family": "Brassicaceae",
        "part": "semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "semente",
          "commercialForm": "semente, farinha ou outra apresentação; confirmar",
          "normative": {
            "taxon": "Sinapsis alba L. / Brassica alba Rabenth / Brassica nigra (L.) Koch / Sinapis nigra L. / Brassica hirta Moench. / Brassica juncea L.",
            "parts": "sementes",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Sinapis alba L.",
                "url": "https://powo.science.kew.org/taxon/288952-1",
                "note": "Nome aceito POWO"
              },
              {
                "name": "Brassica nigra (L.) W.D.J.Koch",
                "url": "https://powo.science.kew.org/taxon/279422-1",
                "note": "Sinônimo de Mutarda nigra na classificação POWO; taxonomias alternativas mantêm Brassica"
              },
              {
                "name": "Brassica × juncea (L.) Czern.",
                "url": "https://powo.science.kew.org/taxon/60442520-2",
                "note": "Sinônimo de × Brassarda juncea na classificação POWO"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Brassica spp. / Sinapis alba",
        "Isotiocianatos (dependem da espécie)",
        "Pungente"
      ],
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO-SSSP-T3-mustard",
        "FAO-SSSP-T5-mustard"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-32",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, itens 21–22"
        },
        "form": "semente ou farinha; apresentação cadastral indeterminada",
        "aroma": null,
        "taste": null,
        "chemesthesis": null,
        "status": "identity_or_processing_context_only",
        "limitations": "Não equiparar semente, farinha e pasta.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "context_only",
        "reason": "Não equiparar semente, farinha e pasta.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 131,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Mostarda"
    },
    {
      "name": "Pimenta-da-jamaica",
      "category": "spice",
      "legacyDefaultGPerKg": 0.5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta-da-jamaica",
        "taxon": "Pimenta dioica",
        "family": "Myrtaceae",
        "part": "fruto",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Pimenta dioica (L.) Merr.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/196799-2",
            "locator": "Accepted name; synonyms where applicable",
            "checkedDate": "2026-11-30"
          },
          "botanicalPart": "fruto",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Pimenta officinalis Lindl. ou Pimenta dioica (L.) Merr.",
            "parts": "frutos",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Pimenta dioica",
        "Eugenol",
        "Quente"
      ],
      "preliminaryCulinary": {
        "description": "Quente, lembra cravo e canela",
        "families": [
          "Especiado"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 18
      },
      "documentaryClaimIds": [
        "FAO1991-T7-allspice-0",
        "FAO1991-T7-allspice-1",
        "FAO1991-T7-allspice-2",
        "HH2007-T3-allspice"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-33",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 2"
        },
        "form": "fruto seco",
        "aroma": "Lembra cravo (eugenol)",
        "taste": null,
        "chemesthesis": "Pungente",
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Especiado, lembra cravo e canela",
        "order": 18,
        "families": [
          {
            "family": "Especiado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 2",
            "form": "fruto seco",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta-da-jamaica"
    },
    {
      "name": "Feno-grego",
      "category": "spice",
      "legacyDefaultGPerKg": 3,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Feno-grego",
        "taxon": "Trigonella foenum-graecum",
        "family": "Fabaceae",
        "part": "semente",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Trigonella foenum-graecum L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/523957-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "semente",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Trigonella foenum-graecum L.",
            "parts": "sementes",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO-SSSP-T3-fenugreek"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-34",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 16"
        },
        "form": "semente seca",
        "aroma": "Lembra açúcar caramelizado",
        "taste": "Ligeiramente amargo",
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Lembra açúcar caramelizado",
        "order": 133,
        "families": [
          {
            "family": "Caramelizado",
            "basis": "documentary_mapping",
            "sourceId": "FDA-CPG-525750",
            "locator": "Definitions, item 16",
            "form": "semente seca",
            "qualification": "Classificação editorial do descritor cadastrado; não valida intensidade."
          }
        ],
        "conditionalFamilies": [],
        "status": "documentary_and_or_preliminary",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Feno-grego"
    },
    {
      "name": "Açúcar mascavo",
      "category": "complementary",
      "legacyDefaultGPerKg": 5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Açúcar mascavo",
        "taxon": "Saccharum spp.",
        "family": "Poaceae",
        "part": "derivado processado",
        "processing": "processado",
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "derivado processado",
          "commercialForm": "açúcar processado",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "ERIC23-BROWN"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Condimentação; composição variável; não assumir equivalência com dextrose.",
      "displayName": "Açúcar mascavo"
    },
    {
      "name": "Mel",
      "category": "complementary",
      "legacyDefaultGPerKg": 5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Mel",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "produto apícola",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "ERIC24-HONEY"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Condimentação; contém água e açúcares; não assumir composição fixa.",
      "displayName": "Mel"
    },
    {
      "name": "Sálvia",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Sálvia",
        "taxon": "Salvia officinalis",
        "family": "Lamiaceae",
        "part": "folhas",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": "Salvia officinalis L.",
          "synonyms": [],
          "taxonomicReference": {
            "url": "https://powo.science.kew.org/taxon/456833-1",
            "locator": "Accepted name",
            "checkedDate": "2026-11-30",
            "verificationScope": "indexed POWO accepted-name record"
          },
          "botanicalPart": "folhas",
          "commercialForm": "não especificada; conferir insumo",
          "normative": {
            "taxon": "Salvia officinalis L.",
            "parts": "folhas",
            "status": "correspondence",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Salvia officinalis",
        "Tujona; cineol",
        "Herbal"
      ],
      "preliminaryCulinary": {
        "description": "Herbal e balsâmico",
        "families": [
          "Herbal"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 10
      },
      "documentaryClaimIds": [
        "FAO1991-T7-sage-0",
        "FAO1991-T7-sage-1",
        "FAO1991-T7-sage-2"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-35",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "FDA-CPG-525750",
          "url": "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/cpg-sec-525750-spices-definitions",
          "year": 1980,
          "locator": "Definitions, item 32"
        },
        "form": "folha seca",
        "aroma": "Aroma marcante, relativamente livre de notas canforadas",
        "taste": null,
        "chemesthesis": null,
        "status": "institutional_qualitative_description",
        "limitations": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "definition_text",
          "status": "locator_reopened",
          "limitations": "Terminologia histórica; não é ensaio sensorial moderno."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Descrição da forma especificada na fonte, não avaliação sensorial de carne. Sem intensidade validada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Herbal e balsâmico",
        "order": 10,
        "families": [
          {
            "family": "Herbal",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "folhas",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Sálvia"
    },
    {
      "name": "Pimenta-calabresa",
      "category": "spice",
      "legacyDefaultGPerKg": 1.5,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Pimenta-calabresa",
        "taxon": "Capsicum annuum L. var. annuum / Capsicum baccatum L. var. umbilicatum",
        "family": "Solanaceae",
        "part": "fruto",
        "processing": null,
        "status": "identidade normativa conferida; identificação do lote pendente",
        "normativeReference": "IN Anvisa 419/2025, retificação DOU 10/11/2026",
        "normativeUrl": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=detalharAto&cod_menu=9434&cod_modulo=310&numeroAto=00000419&orgao=DC%2FANVISA%2FMS&seqAto=RET&tipo=INM&valorAno=2025",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "fruto",
          "commercialForm": "flocos ou outra apresentação; confirmar rótulo",
          "normative": {
            "taxon": "Capsicum annuum L. var. annuum / Capsicum baccatum L. var. umbilicatum",
            "parts": "frutos",
            "status": "species_requires_confirmation",
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II, linha correspondente ao ingrediente",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Capsicum annuum L.",
                "url": "https://powo.science.kew.org/taxon/316944-2",
                "note": "Espécie candidata; não confirma variedade comercial"
              },
              {
                "name": "Capsicum baccatum var. umbilicatum (Vell.) Hunz. & Barboza",
                "url": "https://powo.science.kew.org/taxon/1003841-1",
                "note": "Candidata registrada; verificar fornecedor"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": [
        "Capsicum spp.",
        "Capsaicinoides",
        "Pungente"
      ],
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "CLUBE-CAL-PEPPER"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-36",
      "safetyValidation": false,
      "operationalUse": false,
      "relatedResearchIds": [
        "DOSE12A-RED-FLAKES"
      ],
      "sensoryDocumentary": {
        "source": {
          "id": "EMBRAPA-DEDO-MOCA",
          "url": "https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/pimenta-dedo-de-moca",
          "year": null,
          "locator": "Como consumir; características da dedo-de-moça"
        },
        "form": "flocos desidratados com sementes, quando provenientes de dedo-de-moça",
        "aroma": null,
        "taste": null,
        "chemesthesis": "Pungência variável",
        "status": "documentary_qualitative_description",
        "limitations": "Fonte relativa a dedo-de-moça; não transferir faixa Scoville nem aroma a todos os produtos comerciais.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "institutional_indexed_description",
          "status": "relevant_passages_checked",
          "url": "https://www.embrapa.br/web/hortalicas/hortalica-nao-e-so-salada/pimenta-dedo-de-moca",
          "limitations": "Descrição de apresentação de dedo-de-moça; não valida intensidade ou todos os produtos."
        }
      },
      "sensoryReview": {
        "status": "documentary_attribute_available",
        "reason": "Fonte relativa a dedo-de-moça; não transferir faixa Scoville nem aroma a todos os produtos comerciais.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Perfil aromático ainda não determinado",
        "order": 137,
        "families": [],
        "conditionalFamilies": [],
        "status": "unclassified",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Pimenta-calabresa"
    },
    {
      "name": "Casca de laranja",
      "category": "spice",
      "legacyDefaultGPerKg": 1,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Casca de laranja",
        "taxon": "Citrus spp.",
        "family": "Rutaceae",
        "part": "casca",
        "processing": null,
        "status": "proposta taxonômica; conferência documental e identificação do insumo pendentes",
        "review": {
          "status": "documentary_crosswalk_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": "casca",
          "commercialForm": "casca; flavedo ou casca integral, fresca ou seca; confirmar",
          "normative": {
            "status": "not_matched_annex_II",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false,
            "note": "Casca de frutos consta de entradas de Citrus no Anexo I para chás; não localizada linha específica no Anexo II. Não concluir proibição geral."
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false,
          "identityResolution": {
            "status": "supplier_confirmation_required",
            "candidates": [
              {
                "name": "Citrus × sinensis (L.) Osbeck",
                "url": "https://powo.science.kew.org/taxon/772052-1",
                "note": "Nome usado para laranja-doce; tratamento taxonômico alternativo POWO em Citrus × aurantium; não confirma insumo"
              }
            ],
            "candidateListExhaustive": false,
            "checkedDate": "2026-11-30",
            "note": "Candidatos documentais não confirmam identidade do insumo, não autorizam uso nem transferência de dosagens. Confirmar espécie, parte vegetal e processamento."
          }
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": {
        "description": "Cítrico, casca de laranja",
        "families": [
          "Cítrico"
        ],
        "status": "legacy_preliminary_not_validated",
        "order": 19
      },
      "documentaryClaimIds": [
        "ERIC23-orange"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": "COVER11A-37",
      "safetyValidation": false,
      "operationalUse": false,
      "sensoryDocumentary": {
        "source": {
          "id": "CITRUS-DRY-2020",
          "year": 2020,
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6977496/",
          "locator": "Introdução e métodos; composição do óleo essencial",
          "doi": "10.1002/fsn3.1279",
          "author": "Farahmandfar et al."
        },
        "form": "casca de Citrus sinensis cv. Thomson navel submetida a diferentes tratamentos de secagem",
        "aroma": null,
        "taste": null,
        "chemesthesis": null,
        "status": "identity_or_processing_context_only",
        "limitations": "Óleo essencial localizado no flavedo; método de secagem altera composição. Não equiparar raspas frescas, casca seca e óleo essencial; estudo não estabelece descritor sensorial integral.",
        "safetyValidation": false,
        "operationalUse": false,
        "sourceReview": {
          "date": "2026-11-30",
          "scope": "publisher_indexed_text_and_abstract",
          "status": "relevant_passages_checked",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31993139/",
          "limitations": "Estudo de composição de óleo essencial; não valida perfil sensorial integral. Acesso direto ao PMC bloqueado."
        }
      },
      "sensoryReview": {
        "status": "context_only",
        "reason": "Óleo essencial localizado no flavedo; método de secagem altera composição. Não equiparar raspas frescas, casca seca e óleo essencial; estudo não estabelece descritor sensorial integral.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "aromaProfile": {
        "description": "Cítrico, casca de laranja",
        "order": 19,
        "families": [
          {
            "family": "Cítrico",
            "basis": "preliminary_culinary",
            "sourceId": null,
            "locator": null,
            "form": "casca",
            "qualification": "Classificação culinária preliminar, sem validação sensorial."
          }
        ],
        "conditionalFamilies": [],
        "status": "preliminary_only",
        "safetyValidation": false,
        "operationalUse": false
      },
      "displayName": "Casca de laranja"
    },
    {
      "name": "NaCl",
      "category": "complementary",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "NaCl",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "sal; composição e aditivos conforme rótulo",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "FAO85-FRESH-SALT"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Sal alimentar; dose inicial não estabelece estabilidade, atividade de água ou segurança.",
      "displayName": "NaCl"
    },
    {
      "name": "Água",
      "category": "complementary",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Água",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "água",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "ERIC23-WATER"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Balanço de massa; distinguir volume e massa; não duplicar salmoura.",
      "displayName": "Água"
    },
    {
      "name": "Vinho",
      "category": "complementary",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Vinho",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "bebida fermentada; tipo a confirmar",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "ERIC24-WINE"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Marinada e condimentação; álcool e acidez variáveis; não inferir pH final.",
      "displayName": "Vinho"
    },
    {
      "name": "Vinagre",
      "category": "complementary",
      "legacyDefaultGPerKg": 0,
      "defaultStatus": "legacy_software_value_not_recommendation",
      "taxonomy": {
        "name": "Vinagre",
        "taxon": null,
        "family": null,
        "part": null,
        "processing": null,
        "status": "identidade botânica indeterminada ou não aplicável",
        "review": {
          "status": "complementary_identity_review",
          "acceptedScientificName": null,
          "synonyms": [],
          "taxonomicReference": null,
          "botanicalPart": null,
          "commercialForm": "produto de fermentação acética; matéria-prima a confirmar",
          "normative": {
            "status": "outside_spice_scope",
            "taxon": null,
            "parts": null,
            "source": "https://anvisalegis.datalegis.net/action/ActionDatalegis.php?acao=abrirTextoAto&cod_menu=1686&cod_modulo=135&link=S&numeroAto=00000159&orgao=ANVISA%2FMS&seqAto=000&tipo=INM&valorAno=2022",
            "locator": "Anexo II",
            "checkedDate": "2026-11-30",
            "legalApproval": false
          },
          "lotIdentityConfirmed": false,
          "safetyValidation": false,
          "operationalUse": false
        },
        "source": "data/references/taxonomy.json"
      },
      "preliminaryChemistry": null,
      "preliminaryCulinary": null,
      "documentaryClaimIds": [
        "ERIC-BILT-VINEGAR"
      ],
      "phytochemistryIds": [],
      "historicalCoverageId": null,
      "safetyValidation": false,
      "operationalUse": false,
      "technicalNote": "Acidez declarada pelo fornecedor; não inferir pH da carne nem letalidade.",
      "displayName": "Vinagre"
    }
  ],
  "aromaFamilies": [
    "Herbal",
    "Resinoso",
    "Amadeirado",
    "Cítrico",
    "Floral",
    "Anisado",
    "Especiado",
    "Terroso",
    "Sulfuroso",
    "Defumado",
    "Canforado",
    "Caramelizado",
    "Vegetal",
    "Frutado"
  ]
};

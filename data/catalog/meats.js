'use strict';
// Central meat registry; documentary notes are not safety approval.
const meatCatalog = {
  "schemaVersion": 1,
  "status": "legacy_migration_with_documentary_notes",
  "sourceCommit": "ba0cab1a09e53068e17a10bf7cdb18d6a47a6bde",
  "groups": [
    {
      "id": "suina",
      "legacyName": "Suína",
      "kind": "commercial_group",
      "speciesIds": [],
      "status": "legacy_group_not_species",
      "reference": {
        "groupId": "suina",
        "taxon": "Sus scrofa domesticus",
        "sourceId": "MAPA744",
        "locator": "Tabela 9"
      }
    },
    {
      "id": "bovina",
      "legacyName": "Bovina",
      "kind": "commercial_group",
      "speciesIds": [],
      "status": "legacy_group_not_species",
      "reference": {
        "groupId": "bovina",
        "taxon": "Bos taurus",
        "sourceId": "MAPA744",
        "locator": "Tabela 3"
      }
    },
    {
      "id": "ovina",
      "legacyName": "Ovina",
      "kind": "commercial_group",
      "speciesIds": [],
      "status": "legacy_group_not_species",
      "reference": {
        "groupId": "ovina",
        "taxon": "Ovis spp.",
        "sourceId": "MAPA744",
        "locator": "Tabela 4",
        "candidate": "Ovis aries",
        "candidateSourceId": "NLM101743152"
      }
    },
    {
      "id": "aves",
      "legacyName": "Aves",
      "kind": "commercial_group",
      "speciesIds": [],
      "status": "legacy_group_not_species",
      "reference": {
        "groupId": "aves",
        "taxon": null,
        "sourceId": "MAPA744",
        "locator": "Tabela 1",
        "candidates": [
          "Gallus gallus domesticus",
          "Meleagris gallopavo",
          "Anatidae (pato/marreco)"
        ],
        "qualification": "grupo comercial; não confirmar espécie de pato ou jerky de aves"
      }
    }
  ],
  "materials": [
    {
      "id": "suina-barriga",
      "groupId": "suina",
      "legacyName": "Barriga",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-barriga",
        "groupId": "suina",
        "legacyName": "Barriga",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 2",
          "status": "nominal_match",
          "name": "Barriga"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-barriga",
        "region": "ventral do tronco",
        "internationalLabel": "Belly",
        "sourceId": "CFIA-PORK",
        "locator": "8, 8.1",
        "status": "regional_correspondence",
        "qualification": "Conferir costelas, pele e aparagem.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-pernil",
      "groupId": "suina",
      "legacyName": "Pernil",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-pernil",
        "groupId": "suina",
        "legacyName": "Pernil",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 1, 2",
          "status": "nominal_match",
          "name": "Pernil"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-pernil",
        "region": "membro posterior",
        "internationalLabel": "Leg",
        "sourceId": "CFIA-PORK",
        "locator": "6",
        "status": "regional_correspondence",
        "qualification": "Conferir osso, pele e limites.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-papada",
      "groupId": "suina",
      "legacyName": "Papada",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-papada",
        "groupId": "suina",
        "legacyName": "Papada",
        "kind": "separately_listed_material",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 5",
          "status": "nominal_match",
          "name": "Papada"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-papada",
        "region": "região mandibular adjacente à paleta",
        "internationalLabel": "Jowl",
        "sourceId": "CFIA-PORK",
        "locator": "5.4",
        "status": "regional_correspondence",
        "qualification": "Conferir aparagem e tecido adiposo.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-sobrepaleta",
      "groupId": "suina",
      "legacyName": "Sobrepaleta",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-sobrepaleta",
        "groupId": "suina",
        "legacyName": "Sobrepaleta",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 1, 2",
          "status": "nominal_match",
          "name": "Sobrepaleta"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-sobrepaleta",
        "region": "região escapular",
        "internationalLabel": "Shoulder blade",
        "sourceId": "CFIA-PORK",
        "locator": "5.8",
        "status": "candidate_only",
        "qualification": "Não equiparar à musculatura específica de Coppa.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-lombo",
      "groupId": "suina",
      "legacyName": "Lombo",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-lombo",
        "groupId": "suina",
        "legacyName": "Lombo",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 2",
          "status": "nominal_match",
          "name": "Lombo"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-lombo",
        "region": "região dorsal entre paleta e pernil",
        "internationalLabel": "Loin",
        "sourceId": "CFIA-PORK",
        "locator": "7, 7.7",
        "status": "regional_correspondence",
        "qualification": "Não confundir com tenderloin; conferir osso e músculos incluídos.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-toucinho",
      "groupId": "suina",
      "legacyName": "Toucinho",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-toucinho",
        "groupId": "suina",
        "legacyName": "Toucinho",
        "kind": "adipose_material",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 8",
          "status": "nominal_match",
          "name": "Toucinho"
        },
        "anatomicalIdentity": null,
        "qualification": "Localização e presença de pele a confirmar.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-toucinho",
        "region": "tecido adiposo subcutâneo; dorso se declarado",
        "internationalLabel": "Fat back",
        "sourceId": "FAO-CUTS",
        "locator": "Pork cutting, loin, fig. 104",
        "status": "candidate_only",
        "qualification": "Origem do toucinho não determinada; não assumir gordura dorsal.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-paleta",
      "groupId": "suina",
      "legacyName": "Paleta",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-paleta",
        "groupId": "suina",
        "legacyName": "Paleta",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 9, item 1, 2",
          "status": "nominal_match",
          "name": "Paleta"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-paleta",
        "region": "região anterior",
        "internationalLabel": "Shoulder",
        "sourceId": "CFIA-PORK",
        "locator": "5, 5.7, 5.8",
        "status": "regional_correspondence",
        "qualification": "Conferir limites e subdivisão.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "suina-paleta-e-gordura",
      "groupId": "suina",
      "legacyName": "Paleta e gordura",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "suina-paleta-e-gordura",
        "groupId": "suina",
        "legacyName": "Paleta e gordura",
        "kind": "material_combination",
        "normativeMatch": null,
        "anatomicalIdentity": null,
        "qualification": "Separar componentes; sem proporção presumida.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "suina-paleta-e-gordura",
        "region": null,
        "internationalLabel": null,
        "sourceId": null,
        "locator": null,
        "status": "material_combination",
        "qualification": "Componentes e proporções a declarar; não é corte único.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "bovina-peito",
      "groupId": "bovina",
      "legacyName": "Peito",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "bovina-peito",
        "groupId": "bovina",
        "legacyName": "Peito",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 3, item 2",
          "status": "nominal_match",
          "name": "Peito"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "bovina-peito",
        "region": "região anterior",
        "internationalLabel": "Brisket",
        "sourceId": "FAO-CUTS",
        "locator": "Beef cutting, figs. 58, 71",
        "status": "candidate_only",
        "qualification": "Composição muscular e equivalência comercial não conferidas.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "bovina-coxao-mole",
      "groupId": "bovina",
      "legacyName": "Coxão mole",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "bovina-coxao-mole",
        "groupId": "bovina",
        "legacyName": "Coxão mole",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 3, item 2",
          "status": "nominal_match",
          "name": "Coxão mole"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "bovina-coxao-mole",
        "region": "quarto traseiro",
        "internationalLabel": null,
        "sourceId": "UFPR-MUSCLES",
        "locator": "p. 2, Coxão mole",
        "status": "muscles_documented",
        "qualification": "Sartório, grácil, pectíneo, adutor, semimembranoso.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "bovina-coxao-duro",
      "groupId": "bovina",
      "legacyName": "Coxão duro",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "bovina-coxao-duro",
        "groupId": "bovina",
        "legacyName": "Coxão duro",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 3, item 2",
          "status": "nominal_match",
          "name": "Coxão duro"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "bovina-coxao-duro",
        "region": "quarto traseiro",
        "internationalLabel": null,
        "sourceId": "UFPR-MUSCLES",
        "locator": "p. 1, Coxão duro",
        "status": "muscles_documented",
        "qualification": "Gluteobíceps conforme nomenclatura da fonte.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "bovina-patinho",
      "groupId": "bovina",
      "legacyName": "Patinho",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "bovina-patinho",
        "groupId": "bovina",
        "legacyName": "Patinho",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 3, item 2",
          "status": "nominal_match",
          "name": "Patinho"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "bovina-patinho",
        "region": "quarto traseiro",
        "internationalLabel": null,
        "sourceId": "UFPR-MUSCLES",
        "locator": "p. 2, Patinho",
        "status": "muscles_documented",
        "qualification": "Quadríceps femoral: reto femoral e vastos lateral, medial e intermédio; não contar grupo e componentes duas vezes.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "bovina-manta",
      "groupId": "bovina",
      "legacyName": "Manta",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "bovina-manta",
        "groupId": "bovina",
        "legacyName": "Manta",
        "kind": "presentation_pending_definition",
        "normativeMatch": null,
        "anatomicalIdentity": null,
        "qualification": "Não atribuir corte sem descrição da matéria-prima.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "bovina-manta",
        "region": null,
        "internationalLabel": null,
        "sourceId": null,
        "locator": null,
        "status": "identity_pending",
        "qualification": "Apresentação; exigir descrição anatômica do fornecedor.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "ovina-pernil",
      "groupId": "ovina",
      "legacyName": "Pernil",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "ovina-pernil",
        "groupId": "ovina",
        "legacyName": "Pernil",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 4, item 1, 2",
          "status": "nominal_match",
          "name": "Pernil"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "ovina-pernil",
        "region": "membro posterior",
        "internationalLabel": "Leg",
        "sourceId": "FAO-CUTS",
        "locator": "Lamb cutting, figs. 111–113",
        "status": "regional_correspondence",
        "qualification": "Conferir osso e aparagem.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "ovina-paleta",
      "groupId": "ovina",
      "legacyName": "Paleta",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "ovina-paleta",
        "groupId": "ovina",
        "legacyName": "Paleta",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 4, item 1, 2",
          "status": "nominal_match",
          "name": "Paleta"
        },
        "anatomicalIdentity": null,
        "qualification": "Correspondência nominal, não identidade anatômica detalhada.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "ovina-paleta",
        "region": "região anterior escapular",
        "internationalLabel": "Shoulder",
        "sourceId": "FAO-CUTS",
        "locator": "Lamb cutting, figs. 111, 118",
        "status": "regional_correspondence",
        "qualification": "Conferir osso e aparagem.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    },
    {
      "id": "aves-peito",
      "groupId": "aves",
      "legacyName": "Peito",
      "anatomicalIdentity": null,
      "status": "legacy_material_label_pending_review",
      "nomenclature": {
        "id": "aves-peito",
        "groupId": "aves",
        "legacyName": "Peito",
        "kind": "commercial_cut",
        "normativeMatch": {
          "sourceId": "MAPA744",
          "locator": "Anexo, Tabela 1, item 19",
          "status": "nominal_match",
          "name": "Peito"
        },
        "anatomicalIdentity": null,
        "qualification": "Indicar espécie e apresentação; não igualar peito a filé de peito.",
        "safetyValidation": false,
        "operationalUse": false
      },
      "anatomy": {
        "id": "aves-peito",
        "region": "região peitoral",
        "internationalLabel": "Breast",
        "sourceId": "CFIA-POULTRY",
        "locator": "2.4–2.4.4",
        "status": "regional_correspondence",
        "qualification": "Indicar espécie, osso, pele e apresentação; breast fillet na CFIA é músculo peitoral profundo, não sinônimo de peito inteiro.",
        "anatomicalEquivalenceConfirmed": false,
        "safetyValidation": false,
        "operationalUse": false
      }
    }
  ],
  "products": [
    {
      "id": "suina-bacon",
      "groupId": "suina",
      "legacyName": "Bacon",
      "legacyCutId": "suina-barriga",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho seco",
        "Açúcar mascavo"
      ],
      "legacyTechniqueIndices": [
        1,
        11,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [
        {
          "path": "data/research/merlo-design-11b.json",
          "id": "MERLODES11B-1",
          "note": "experimental matrix, not product definition"
        }
      ],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "full_reproduction_reviewed",
        "note": "Parede torácico-abdominal; nitritos/nitratos obrigatórios; alteração art. 8 não elimina art. 5.",
        "locator": "arts. 2, 4–6, 8",
        "sources": [
          {
            "id": "BR748",
            "url": "https://www.legisweb.com.br/legislacao/?id=480299",
            "scope": "consolidated secondary reproduction, arts 2–6, 8; official index corroborates amendment"
          },
          {
            "id": "BR1492",
            "url": "https://www.normasbrasil.com.br/norma/?id=487946",
            "scope": "secondary reproduction art 1"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "incompatible_with_br_identity",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-prosciutto-di-parma",
      "groupId": "suina",
      "legacyName": "Prosciutto di Parma",
      "legacyCutId": "suina-pernil",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        1,
        7,
        8,
        9,
        15,
        25
      ],
      "legacyReferenceKey": "parma",
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "DOP: pernil e sal marinho, origem restrita; presunto tipo Parma brasileiro: pernil íntegro e sal obrigatórios, nitrito/nitrato opcionais. Identidades distintas.",
        "locator": "C/2025/4525 §§3.2,3.3,3.6 pp.2,4,5; BR22 Anexo III pp.8–9",
        "sources": [
          {
            "id": "PARMA2025",
            "url": "https://eur-lex.europa.eu/eli/C/2025/4525/oj/eng",
            "scope": "pp. 2–5, sections 3.2–3.6",
            "attachment": "OJ_C_202504525_PT_TXT.pdf",
            "pageCount": 6,
            "access": "user_supplied_pdf_relevant_passages_read"
          },
          {
            "id": "BR22",
            "url": "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf",
            "scope": "pp. 1,3,5–6,8–9,12,16; relevant clauses read; snapshot 17/07/2025",
            "attachment": "Instrucao-Normativa-MAPA-no-22-de-31-de-julho-de-2000.pdf",
            "pageCount": 53,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "ingredient_basis_compatible_not_safety",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-pancetta",
      "groupId": "suina",
      "legacyName": "Pancetta",
      "legacyCutId": "suina-barriga",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Zimbro",
        "Louro",
        "Noz-moscada"
      ],
      "legacyTechniqueIndices": [
        1,
        26,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Pancetta listada no grupo salt-cured; variante protegida não revalidada.",
        "locator": "FSIS p.8; especificação protegida indexada previamente",
        "sources": [
          {
            "id": "PANCETTA2010",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=uriserv%3AOJ.C_.2010.064.01.0032.01.ENG",
            "scope": "indexed reference to protected variant"
          },
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-guanciale",
      "groupId": "suina",
      "legacyName": "Guanciale",
      "legacyCutId": "suina-papada",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alecrim"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "Bochecha suína; Wolf declara nitrato de potássio e Geca E252/E250. Ambas as variantes são incompatíveis com NaCl exclusivo; descrição regional indisponível nesta revisão. Não generalizar para toda papada ou Guanciale.",
        "locator": "Wolf Ingredients; Geca Description and Ingredients",
        "sources": [
          {
            "id": "GUANC-PARK",
            "url": "https://gransassolagapark.it/dettaglio_prodotto.php?id_prodotti=2485",
            "scope": "previous indexed description; reopening timed out"
          },
          {
            "id": "GUANC-WOLF",
            "url": "https://shop-en.wolfsauris.com/prodotto/chef-selection/guanciale-2/",
            "scope": "HTML Ingredients; potassium nitrate declared"
          },
          {
            "id": "GUANC-GECA",
            "url": "https://www.salumigeca.it/en/prodotti/tradizionale/guanciale-artigianale-calabrese/",
            "scope": "HTML Description and Ingredients; E252 and E250 declared"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-coppa",
      "groupId": "suina",
      "legacyName": "Coppa",
      "legacyCutId": "suina-sobrepaleta",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Erva-doce"
      ],
      "legacyTechniqueIndices": [
        1,
        22,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [
        {
          "path": "data/research/ingredient-dose-context-12a.json",
          "id": "DOSE12A-RED-FLAKES",
          "note": "related copa formulation only"
        },
        {
          "path": "data/references/audit.json",
          "id": "AFDO23-garlic",
          "note": "related documentary formulation; not definition or safety validation"
        },
        {
          "path": "data/references/audit.json",
          "id": "AFDO23-fennel",
          "note": "related documentary formulation; not definition or safety validation"
        },
        {
          "path": "data/references/audit.json",
          "id": "AFDO23-paprika",
          "note": "related documentary formulation; not definition or safety validation"
        }
      ],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Copa brasileira: nuca ou sobrepaleta íntegra, agentes de cura obrigatórios. Coppa Piacentina: músculos cervicais superiores, variante DOP; não equiparar limites dos cortes.",
        "locator": "BR22 Anexo I 2.1,4.1.1 pp.1,3; C/2026/2560 p.14 §4.2",
        "sources": [
          {
            "id": "BR22",
            "url": "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf",
            "scope": "pp. 1,3,5–6,8–9,12,16; relevant clauses read; snapshot 17/07/2025",
            "attachment": "Instrucao-Normativa-MAPA-no-22-de-31-de-julho-de-2000.pdf",
            "pageCount": 53,
            "access": "user_supplied_pdf_relevant_passages_read"
          },
          {
            "id": "COPPA2026",
            "url": "https://eur-lex.europa.eu/eli/C/2026/2560/oj/eng",
            "scope": "p. 14 section 4.2, cervical muscles; approved amendment notice",
            "attachment": "OJ_C_202602560_PT_TXT.pdf",
            "pageCount": 16,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "incompatible_with_br_identity",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-lonza",
      "groupId": "suina",
      "legacyName": "Lonza",
      "legacyCutId": "suina-lombo",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [
        {
          "path": "data/research/loin-challenge-10d.json",
          "id": "M0-0",
          "note": "related pork loin matrix; not equivalence"
        }
      ],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "FVG usa lombo desossado, sal e especiarias; Marche usa região cervical/torácica anterior. Manter associação lombo para variante FVG; não afirmar registro DOP Marche.",
        "locator": "FVG p.1; Marche art.3 p.1",
        "sources": [
          {
            "id": "LONZA-FVG",
            "url": "https://ppl.regione.fvg.it/public/Prodotti/files/SCHEDA%20LONZA-LOMBO.pdf",
            "scope": "p.1 text and screenshot examined"
          },
          {
            "id": "LONZA-MARCHE",
            "url": "https://static.regione.marche.it/Portals/0/Agricoltura/qualita/Disciplinare%20Produzione%20Lonza%20delle%20Marche.pdf",
            "scope": "art.3 text extracted; screenshot timed out; registration status not verified"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-lardo",
      "groupId": "suina",
      "legacyName": "Lardo",
      "legacyCutId": "suina-toucinho",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho fresco",
        "Alecrim"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "indexed_partial",
        "note": "Lardo di Colonnata IGP: tecido adiposo dorsal da região occipital até nádegas e lateralmente até barriga; sal marinho, pimenta-preta, alecrim fresco e alho; conservantes e aditivos excluídos na especificação de 2003. Compatibilidade de ingredientes restrita à variante, não ao lardo genérico.",
        "locator": "Reg. 1856/2004 Annex II §4.2; disciplinare 2003 art. 3.1; RINA Lardo di Colonnata",
        "sources": [
          {
            "id": "LARDO2004",
            "url": "https://eur-lex.europa.eu/eli/reg/2004/1856/oj/eng",
            "scope": "Annex II section 4.2 indexed passage; protected variant only"
          },
          {
            "id": "LARDO2003-SPEC",
            "url": "https://gazzettaufficiale.biz/atti/2003/20030279/03A12794.htm",
            "scope": "indexed art. 3.1 reproduction; ingredients and anatomical scope"
          },
          {
            "id": "LARDO-RINA",
            "url": "https://www.rina.org/it/agroqualita/prodotti-tipici/prodotti-tipici-igp",
            "scope": "indexed Lardo di Colonnata section; certification context"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-chourico",
      "groupId": "suina",
      "legacyName": "Chouriço",
      "legacyCutId": "suina-paleta",
      "legacyIngredientNames": [
        "Alho fresco",
        "Páprica doce"
      ],
      "legacyTechniqueIndices": [
        5,
        22,
        10,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [
        {
          "path": "data/research/chourico-patarata-10e.json",
          "id": "M0-0",
          "note": "experimental context only"
        },
        {
          "path": "data/references/audit.json",
          "id": "RGM2025-C-garlic",
          "note": "related documentary formulation; not definition or safety validation"
        },
        {
          "path": "data/references/audit.json",
          "id": "RGM2025-A-paprika",
          "note": "related documentary formulation; not definition or safety validation"
        }
      ],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Chourico listado no grupo fermentado; não generalizar a todas as variantes regionais.",
        "locator": "p.8",
        "sources": [
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-salame",
      "groupId": "suina",
      "legacyName": "Salame",
      "legacyCutId": "suina-paleta-e-gordura",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        22,
        16,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Carne suína, toucinho, sal e nitrito/nitrato obrigatórios no texto recebido; classificação fermentada FSIS.",
        "locator": "BR22 Anexo V 4.1.1 p.16; FSIS p.8",
        "sources": [
          {
            "id": "BR22",
            "url": "https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-animal/legislacao/IN222000RTsalamesalaminhocopaprescrupresparmalingcolpepperoni.pdf",
            "scope": "pp. 1,3,5–6,8–9,12,16; relevant clauses read; snapshot 17/07/2025",
            "attachment": "Instrucao-Normativa-MAPA-no-22-de-31-de-julho-de-2000.pdf",
            "pageCount": 53,
            "access": "user_supplied_pdf_relevant_passages_read"
          },
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "incompatible_with_br_identity",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "suina-speck",
      "groupId": "suina",
      "legacyName": "Speck",
      "legacyCutId": "suina-pernil",
      "legacyIngredientNames": [
        "Zimbro",
        "Louro"
      ],
      "legacyTechniqueIndices": [
        1,
        10,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "Speck Alto Adige IGP: alteração aprovada C/2026/2789 distingue defumação e maturação, apresentações do pernil suíno e categoria Riserva. Requisitos de perda de massa são de identidade, não validação sanitária. Compatibilidade NaCl e identidade genérica não estabelecidas.",
        "locator": "C/2026/2789 section 7, amendments 1–2, 5–14",
        "sources": [
          {
            "id": "SPECK2026",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52026XC02789",
            "scope": "official HTML approved amendment; relevant passages 1–2 and 5–14 reviewed"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-pastrami",
      "groupId": "bovina",
      "legacyName": "Pastrami",
      "legacyCutId": "bovina-peito",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Coentro",
        "Mostarda"
      ],
      "legacyTechniqueIndices": [
        3,
        23,
        11,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "USDA AMS IMPS 600 série, rascunho 2020, item 611: pastrami bovino usa porções musculares esqueléticas variadas, excluindo carne cutânea, canela e heel; exige cura, defumação ou aroma de fumaça e cocção completa. Peito é associação histórica, não exclusiva; plate não é equivalente anatômico brasileiro automático. Documento de compras em rascunho, não valida NaCl exclusivo.",
        "locator": "USDA AMS IMPS 600 Draft 2020, p. 19, item 611 (PDF p. 19/24)",
        "sources": [
          {
            "id": "USDA-IMPS600-DRAFT2020",
            "url": "https://www.ams.usda.gov/sites/default/files/media/IMPS600SeriesDraft2020.pdf",
            "scope": "rascunho institucional de 2020; p. 19 item 611, passagem primária revista; não é regulamento final nem validação sanitária"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": [
        "bovina-plate"
      ]
    },
    {
      "id": "bovina-bresaola",
      "groupId": "bovina",
      "legacyName": "Bresaola",
      "legacyCutId": "bovina-coxao-mole",
      "legacyIngredientNames": [
        "Zimbro",
        "Pimenta-do-reino"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Cinco massas musculares: fesa (grácil/adutor/semimembranoso), punta d'anca sem adutor, sottofesa bíceps femoral, magatello semitendinoso, sottosso quadríceps. Pedido de alteração menciona nitrito; obrigatoriedade não estabelecida. Watson et al. 2021 usa nitrito/nitrato.",
        "locator": "2010/C 321/10 pp.2–3 §§3.2,3.3; FSIS p.86 Table 10",
        "sources": [
          {
            "id": "BRESAOLA2010",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52010XC1126%2805%29",
            "scope": "pp. 2–4, proposed amendment and single document",
            "attachment": "CELEX_52010XC1126(05)_PT_TXT.pdf",
            "pageCount": 5,
            "access": "user_supplied_pdf_relevant_passages_read"
          },
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": [
        "bovina-lagarto"
      ]
    },
    {
      "id": "bovina-biltong",
      "groupId": "bovina",
      "legacyName": "Biltong",
      "legacyCutId": "bovina-coxao-duro",
      "legacyIngredientNames": [
        "Coentro",
        "Pimenta-do-reino"
      ],
      "legacyTechniqueIndices": [
        5,
        14
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [
        {
          "path": "data/references/audit.json",
          "id": "ERIC-BILT-VINEGAR",
          "note": "related documentary formulation; not definition or safety validation"
        }
      ],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Categoria dried; Apêndice 14 tabela 12 localizada; revisão linha a linha pendente.",
        "locator": "p.8 e sumário p.3",
        "sources": [
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-jerky",
      "groupId": "bovina",
      "legacyName": "Jerky",
      "legacyCutId": "bovina-patinho",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        5,
        18,
        14
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Carne fatiada ou moída/formada em tiras, letalidade e secagem distintas. Não confundir com Jerked Beef brasileiro.",
        "locator": "pp.4–11",
        "sources": [
          {
            "id": "FSIS2014",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/17046/mod_resource/content/2/Jerky%20Compliance%20Guidelines%20.pdf",
            "attachment": "Jerky Compliance Guidelines.pdf",
            "pageCount": 54,
            "scope": "pp. 4–11, guidance not regulatory standard",
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-charque",
      "groupId": "bovina",
      "legacyName": "Charque",
      "legacyCutId": "bovina-manta",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        3,
        1,
        8,
        9,
        13
      ],
      "legacyReferenceKey": "fao",
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "Identidade bovina com sal e dessecação; requisitos do produto acabado não constituem dosagem de formulação.",
        "locator": "IN92 art. 2 e § 3; RIISPOA art. 311 e parágrafo único",
        "sources": [
          {
            "id": "BR92",
            "url": "https://legislacao.regoola.io/instrucao-normativa-no-92-de-18-de-setembro-de-2020-sda-mapa",
            "scope": "art. 2 including paragraph 3"
          },
          {
            "id": "RIISPOA",
            "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9013.htm",
            "scope": "art. 311 including sole paragraph"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "ingredient_basis_compatible_not_safety",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-carne-de-sol",
      "groupId": "bovina",
      "legacyName": "Carne-de-sol",
      "legacyCutId": "bovina-coxao-mole",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        1,
        8,
        9,
        13
      ],
      "legacyReferenceKey": "fao",
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "Salga leve e desidratação parcial; múltiplos cortes, manta é apresentação. Produto perecível; dados históricos não são autorização de armazenamento.",
        "locator": "§2.1 e §4.1",
        "sources": [
          {
            "id": "FAO85-CHARQUE",
            "url": "https://www.fao.org/4/x6555e/X6555E02.htm",
            "scope": "sections 2.1–2.2 HTML read"
          },
          {
            "id": "FAO85-MATERIAL",
            "url": "https://www.fao.org/4/x6555e/X6555E04.htm",
            "scope": "section 4.1 HTML read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-basturma",
      "groupId": "bovina",
      "legacyName": "Basturma",
      "legacyCutId": "bovina-coxao-mole",
      "legacyIngredientNames": [
        "Feno-grego",
        "Alho seco",
        "Páprica doce"
      ],
      "legacyTechniqueIndices": [
        1,
        21,
        24,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Músculo inteiro bovino, prensado e recoberto de çemen. Ingham 2006: beef rounds, mistura proprietária com nitrito e ensaios não repetidos; eye round explicitado na linha Genigeorgis e Lindroth 1984, não atribuir a Ingham. Artigo pago não lido.",
        "locator": "pp.82–84 Table 8",
        "sources": [
          {
            "id": "FSIS2023",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/34201/mod_resource/content/1/FSIS%20Ready-to-Eat%20Fermented%2C%20Salt-Cured%2C%20and%20Dried%20Products%20Guideline%20.pdf",
            "scope": "pp. 4–12, 82–86; secondary summaries; no process validation",
            "attachment": "FSIS Ready-to-Eat Fermented, Salt-Cured, and Dried Products Guideline.pdf",
            "pageCount": 105,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": [
        "bovina-lagarto"
      ]
    },
    {
      "id": "bovina-cecina",
      "groupId": "bovina",
      "legacyName": "Cecina",
      "legacyCutId": "bovina-coxao-duro",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "indexed_partial",
        "note": "Cecina de León IGP: Regulamento de Execução (UE) 2024/569 aprovou alterações publicadas em 2023. Especificação relaciona cinco cortes bovinos do traseiro: tapa, contra, centro de contra, babilla e cadera. Redondo (semitendinoso) integra a contra, não é sexto corte independente. Foco em variante IGP; sem equivalência automática a cortes brasileiros ou validação NaCl.",
        "locator": "OJ C 322 de 12/09/2023, seção 5.1.1 e documento único §3.2; Regulamento (UE) 2024/569 art. 1",
        "sources": [
          {
            "id": "CECINA2024",
            "url": "https://eur-lex.europa.eu/eli/reg_impl/2024/569/oj/eng",
            "scope": "texto oficial de aprovação, art. 1 verificado; publicação 14/02/2024; não contém íntegra da especificação"
          },
          {
            "id": "CECINA2023-AMEND",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2023_322_R",
            "scope": "excerto textual oficial publicado em 2023: §5.1.1 e documento único §3.2; PDF sem exame visual completo nesta revisão"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "bovina-corned-beef",
      "groupId": "bovina",
      "legacyName": "Corned beef",
      "legacyCutId": "bovina-peito",
      "legacyIngredientNames": [
        "Mostarda",
        "Coentro",
        "Louro"
      ],
      "legacyTechniqueIndices": [
        3,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "9 CFR §319.100 admite briskets, navels, clods, middle ribs, rounds, rumps e cortes similares para Corned beef; não limita ao peito. A norma remete a ingredientes de cura permitidos conforme o enquadramento aplicável. Não implica compatibilidade, segurança ou autorização de formulação exclusivamente NaCl no Brasil.",
        "locator": "9 CFR §319.100, caput e requisitos de composição, consultado em 2026-12-01",
        "sources": [
          {
            "id": "US-CFR319100",
            "url": "https://www.ecfr.gov/current/title-9/chapter-III/subchapter-A/part-319/subpart-D/section-319.100",
            "scope": "texto normativo consultado via reprodução Cornell LII: definição, lista de cortes, remissão a agentes de cura; revisão jurídica brasileira não realizada"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "ovina-fenalar",
      "groupId": "ovina",
      "legacyName": "Fenalår",
      "legacyCutId": "ovina-pernil",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Perna de borrego ou carneiro, salgada, seca, curada, eventualmente fumada; origem norueguesa na variante IGP. Lista completa de ingredientes não estabelecida.",
        "locator": "2017/C 177/06 pp.1–2 §§3.2–3.4",
        "sources": [
          {
            "id": "FENALAR2017",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A52017XC0603%2803%29",
            "scope": "pp. 1–2 sections 3.2–3.4, application notice",
            "attachment": "CELEX_52017XC0603(03)_PT_TXT.pdf",
            "pageCount": 3,
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "ovina-presunto-ovino",
      "groupId": "ovina",
      "legacyName": "Presunto ovino",
      "legacyCutId": "ovina-pernil",
      "legacyIngredientNames": [
        "Alecrim",
        "Tomilho",
        "Zimbro"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Teixeira et al. (2017), Meat Science 134:163–169: 27 ovelhas adultas e 24 cabras, pernas com osso, salga seca com sal marinho grosso; lavagem; revestimento de azeite, alho e pasta de pimenta vermelha; secagem e maturação. Na variante descrita, nitrito e nitrato não foram declarados na formulação, sem prova analítica de ausência. Para ovinos, Tabela 1: aw final 0,87±0,01, NaCl final 4,7±0,24%, umidade 36,9±0,57%, pH 5,7±0,03 (média estimada±erro-padrão). Resultados finais não equivalem à dosagem inicial, letalidade ou processo seguro validado. Almeida et al. (2021) registram controle SLC somente com sal e variante SLS com especiarias: resumo de congresso, pesquisa de voláteis/fungos, não validação microbiológica. Tolentino et al. (2017) incluíram NaNO2/KNO3 e não se aplicam a NaCl exclusivo.",
        "locator": "Teixeira et al. (2017) PDF pp. 2–3 [Meat Science pp. 164–165] §2.1 e Tabela 1; Almeida et al. (2021) resumo SLACA p.1; Tolentino et al. (2017) seção Métodos",
        "sources": [
          {
            "id": "OVINE-TEIXEIRA2017",
            "url": "https://doi.org/10.1016/j.meatsci.2017.08.002",
            "scope": "PDF original recebido e conferido visualmente: pp. 2–3, §2.1, Tabela 1; características descritivas da variante experimental, sem validação NaCl exclusivo",
            "attachment": "content-1.pdf",
            "pageCount": 7,
            "access": "user_supplied_pdf_relevant_passages_read"
          },
          {
            "id": "OVINE-EMBRAPA2021",
            "url": "https://www.alice.cnptia.embrapa.br/alice/bitstream/doc/1138294/1/SLACA-2021-Sheep-dry-cured-legs-effect-of-spices-and-maturation.pdf",
            "scope": "resumo completo de 1 página recebido e examinado visualmente: controle SLC só sal e SLS condimentado; perfil de voláteis e fungos, sem letalidade ou processo completo",
            "attachment": "SLACA-2021-Sheep-dry-cured-legs-effect-of-spices-and-maturation.pdf",
            "pageCount": 1,
            "access": "user_supplied_abstract_pdf_reviewed"
          },
          {
            "id": "OVINE-HAM2017",
            "url": "https://www.scielo.br/j/bjft/a/Mh5gtkWGZSbTB6VzVvvk7MB/?lang=en",
            "scope": "texto integral HTML seção 2: nitrito de sódio e nitrato de potássio adicionados; não valida NaCl exclusivo"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "ovina-paleta-defumada",
      "groupId": "ovina",
      "legacyName": "Paleta defumada",
      "legacyCutId": "ovina-paleta",
      "legacyIngredientNames": [
        "Alecrim",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        5,
        11,
        18
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Teixeira et al. (2020, Foods 9:960), revisão PDF p. 3, §2.1: Hangikjöt islandês é paleta ou pernil ovino salgado e defumado; origem, tradição e ingredientes não extrapoláveis para paleta genérica. A revisão relata esterco ovino seco e bétula como combustíveis históricos; não são recomendação de defumação. A revisão p. 8 associa redução de sal sem nitrito a maior potencial de crescimento de Listeria em Fenalår. Não é estudo de validação sanitária, nem libera processo exclusivamente NaCl.",
        "locator": "Teixeira et al. (2020), Foods 9:960, PDF p. 3 §2.1 [Hangikjöt]; p. 8 §3.2 [Fenalår, Listeria]",
        "sources": [
          {
            "id": "OVINE-REVIEW2020",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7404805/",
            "scope": "PDF integral do artigo de revisão recebido e conferido, pp. 2–3 §2.1 e p. 8 §3.2; identidade Hangikjöt, não validação do processo",
            "attachment": "foods-09-00960.pdf",
            "pageCount": 21,
            "access": "user_supplied_review_pdf_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "ovina-charque-ovino",
      "groupId": "ovina",
      "legacyName": "Charque ovino",
      "legacyCutId": "ovina-pernil",
      "legacyIngredientNames": [],
      "legacyTechniqueIndices": [
        3,
        1,
        13
      ],
      "legacyReferenceKey": "fao",
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "html_relevant_passages_reviewed",
        "note": "Charque ovino admitido mediante declaração da espécie na denominação de venda; interpretação anterior de conflito superada. Não implica aprovação legal ou sanitária.",
        "locator": "IN92 art. 2 e § 3; RIISPOA art. 311 e parágrafo único",
        "sources": [
          {
            "id": "BR92",
            "url": "https://legislacao.regoola.io/instrucao-normativa-no-92-de-18-de-setembro-de-2020-sda-mapa",
            "scope": "art. 2 paragraph 3"
          },
          {
            "id": "RIISPOA",
            "url": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2017/decreto/d9013.htm",
            "scope": "art. 311 including sole paragraph"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "ingredient_basis_compatible_not_safety",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "ovina-biltong-ovino",
      "groupId": "ovina",
      "legacyName": "Biltong ovino",
      "legacyCutId": "ovina-pernil",
      "legacyIngredientNames": [
        "Coentro",
        "Pimenta-do-reino"
      ],
      "legacyTechniqueIndices": [
        5,
        14
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "related_source_only",
        "note": "FAO e Petit et al. (2014) documentam bovinos e antílopes; revisão de Jones et al. (2017) fornece contexto. Evidência específica ovina não recuperada; FAO também descreve nitrito/nitrato em variantes.",
        "locator": "FAO Biltong section; Petit et al. (2014) abstract; Jones et al. (2017) review excerpt",
        "sources": [
          {
            "id": "BILTONG-FAO",
            "url": "https://www.fao.org/4/x6932e/x6932e02.htm",
            "scope": "biltong section; beef/antelope; mentions nitrite/nitrate"
          },
          {
            "id": "BILTONG-PETIT2014",
            "url": "https://pubmed.ncbi.nlm.nih.gov/24334054/",
            "scope": "abstract; beef, kudu and springbok only"
          },
          {
            "id": "BILTONG-JONES2017",
            "url": "https://www.scielo.org.za/scielo.php?pid=S0375-15892017000600002&script=sci_arttext",
            "scope": "review excerpt; contextual evidence only"
          }
        ],
        "displayPolicy": "legacy_experimental_or_generic_with_gap",
        "ingredientCompatibility": "undetermined",
        "qualification": "No specific sheep biltong evidence recovered in this search; do not transfer bovine data.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "aves-magret-de-pato",
      "groupId": "aves",
      "legacyName": "Magret de pato",
      "legacyCutId": "aves-peito",
      "legacyIngredientNames": [
        "Tomilho",
        "Pimenta-do-reino"
      ],
      "legacyTechniqueIndices": [
        1,
        15
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Reg. Delegado (UE) 2026/343, art. 2(2)(n) e (3), define Magret/maigret como carne peitoral de pato ou ganso das aves descritas para foie gras, com pele e gordura subcutânea, sem peitoral profundo; denominação de corte, não valida produto curado. Publicado 17/02/2026, vigente desde 09/03/2026 (art. 18).",
        "locator": "OJ L 2026/343 PT, pp. 3–5, art. 2(2)(n), art. 2(3); p. 11, art. 18",
        "sources": [
          {
            "id": "MAGRET-EU2026",
            "url": "https://data.europa.eu/eli/reg_del/2026/343/oj",
            "scope": "PDF oficial em português, art. 2(2)(n), art. 2(3), arts. 17–18 e Anexo I; definição e vigência revistas"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "aves-peru-defumado",
      "groupId": "aves",
      "legacyName": "Peru defumado",
      "legacyCutId": "aves-peito",
      "legacyIngredientNames": [
        "Sálvia",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        3,
        11,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "USDA AMS (2025), Federal Purchase Program Specification Deli-Style Turkey Breast, itens 120 e 565–566: descreve peito de peru formado a partir de carne peitoral, defumado e completamente cozido, com possível fumaça líquida ou envoltório aromatizado. É uma variante comercial distinta do peru inteiro defumado. FSIS orienta ave inteira e peito de peru em contextos distintos. Formulação USDA admite outros ingredientes, portanto não fundamenta cura exclusiva com NaCl nem aprovação brasileira. Manter corte legado peito, sem transferir descrição de ave inteira e sem promover parâmetro térmico como receita.",
        "locator": "USDA AMS FPPS Deli-Style Turkey Breast (revisão fev. 2025), PDF pp. 1,10 itens 120,565–566; USDA FSIS Smoking Meat and Poultry PDF p. 1",
        "sources": [
          {
            "id": "USDA-FPPS-TURKEY2025",
            "url": "https://www.ams.usda.gov/sites/default/files/media/Final%20FPPS%20-%20Deli%20Style%20Turkey%20Breast%20-%20March%202025.pdf",
            "scope": "PDF de especificação de compras federal norte-americana, capa p. 1 e itens 120, 565–566 p. 10 conferidos visualmente; produto de peito reconstituído/coccionado, não demonstra NaCl exclusivo; legislação dos EUA não confere aprovação no Brasil"
          },
          {
            "id": "USDA-FSIS-SMOKING",
            "url": "https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo26768/pdf/GOVPUB-A110-PURL-gpo26768.pdf",
            "scope": "PDF original p.1 examinado visualmente; orientação genérica para aves defumadas, sem comprovar produto específico de peito de frango"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Distinguish whole bird from breast, cooking from smoking; no process authorization.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "aves-pastrami-de-peru",
      "groupId": "aves",
      "legacyName": "Pastrami de peru",
      "legacyCutId": "aves-peito",
      "legacyIngredientNames": [
        "Coentro",
        "Mostarda",
        "Pimenta-do-reino"
      ],
      "legacyTechniqueIndices": [
        3,
        23,
        11,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Çavuş et al. (2026) produziram pastırma experimental de peito de peru, com sal-gema, feno-grego e alho declarados, sem defumação ou tratamento térmico no fluxo; não equiparar ao pastrami bovino defumado/cozido. Nitrito/nitrato não declarados, mas ausência não verificada analiticamente. Tabela 1: sal final 9,62%, aw 0,76; texto conflita (aw 0,78) e reporta desconformidade de sal. Dados finais não constituem dosagem nem validação sanitária.",
        "locator": "Çavuş et al. 2026, Frontiers in Nutrition 13:1943445, PDF pp. 1–5 (seções 2.1–2.2, Figura 1, Tabela 1), pp. 6–8 (Tabelas 2–4)",
        "sources": [
          {
            "id": "TURKEY-PASTRAMI2026",
            "url": "https://doi.org/10.3389/fnut.2026.1943445",
            "scope": "PDF integral recebido: seção 2.1, Figura 1, Tabelas 1–4; inconsistências de aw, sal e texto vs. tabelas registradas"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "aves-frango-defumado",
      "groupId": "aves",
      "legacyName": "Frango defumado",
      "legacyCutId": "aves-peito",
      "legacyIngredientNames": [
        "Alho seco",
        "Páprica doce"
      ],
      "legacyTechniqueIndices": [
        5,
        11,
        18,
        28
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "related_source_only",
        "note": "USDA FSIS (Smoking Meat and Poultry) descreve defumação e cocção de aves e de cortes de carne de forma genérica; não especifica peito de frango como identidade particular de produto de charcutaria nem formulação exclusivamente NaCl. 9 CFR §381.117 distingue nomenclatura de ave inteira, cortes e produtos cozidos. A associação legada com aves-peito continua sem comprovação de variante específica; distinguir frango inteiro, peito e defumação a quente de defumação a frio. Sem aprovação brasileira ou segurança de processo.",
        "locator": "USDA FSIS Smoking Meat and Poultry, PDF p. 1 (abrangência de aves, defumação com cocção); 9 CFR §381.117(a–b) nomenclatura de espécie e parte",
        "sources": [
          {
            "id": "USDA-FSIS-SMOKING",
            "url": "https://www.govinfo.gov/content/pkg/GOVPUB-A110-PURL-gpo26768/pdf/GOVPUB-A110-PURL-gpo26768.pdf",
            "scope": "PDF original p.1 examinado visualmente; orientação genérica para aves defumadas, sem comprovar produto específico de peito de frango"
          },
          {
            "id": "US-CFR381117",
            "url": "https://www.govinfo.gov/content/pkg/CFR-2026-title9-vol2/xhtml/CFR-2026-title9-vol2-part381-subpartN.html",
            "scope": "reprodução oficial 9 CFR §381.117(a–b), nomenclatura ave/corte/produto cozido; não valida formulação nem regulamentação brasileira"
          }
        ],
        "displayPolicy": "legacy_experimental_or_generic_with_gap",
        "ingredientCompatibility": "undetermined",
        "qualification": "Distinguish whole bird from breast, cooking from smoking; no process authorization.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    },
    {
      "id": "aves-jerky-de-aves",
      "groupId": "aves",
      "legacyName": "Jerky de aves",
      "legacyCutId": "aves-peito",
      "legacyIngredientNames": [
        "Pimenta-do-reino",
        "Alho seco"
      ],
      "legacyTechniqueIndices": [
        5,
        18,
        14
      ],
      "legacyReferenceKey": null,
      "identityStatus": "legacy_association_pending_documentary_review",
      "researchLinks": [],
      "safetyValidation": false,
      "operationalUse": false,
      "documentary": {
        "reviewStatus": "pdf_relevant_passages_reviewed",
        "note": "Jerky de aves, letalidade e secagem distintas; espécie e apresentação a confirmar.",
        "locator": "pp.4–11",
        "sources": [
          {
            "id": "FSIS2014",
            "url": "https://fsistraining.fsis.usda.gov/pluginfile.php/17046/mod_resource/content/2/Jerky%20Compliance%20Guidelines%20.pdf",
            "attachment": "Jerky Compliance Guidelines.pdf",
            "pageCount": 54,
            "scope": "pp. 4–11, guidance not regulatory standard",
            "access": "user_supplied_pdf_relevant_passages_read"
          }
        ],
        "displayPolicy": "documentary_note_subject_to_scope",
        "ingredientCompatibility": "undetermined",
        "qualification": "Preserve historical association; no automatic substitution.",
        "legalApproval": false,
        "safetyValidation": false,
        "operationalUse": false
      },
      "alternativeMaterialCandidates": []
    }
  ],
  "additionalMaterialCandidates": [
    {
      "id": "bovina-lagarto",
      "groupId": "bovina",
      "name": "Lagarto",
      "muscle": "semitendinoso",
      "region": "quarto traseiro",
      "aliases": [
        "posta-branca",
        "tatu",
        "lagarto-redondo"
      ],
      "sourceId": "MAPA1988-CUTS",
      "locator": "PDF p.25",
      "status": "documentary_anatomy_verified",
      "safetyValidation": false,
      "operationalUse": false
    },
    {
      "id": "bovina-plate",
      "groupId": "bovina",
      "name": "Plate",
      "region": "região ventral das costelas do quarto dianteiro",
      "sourceId": "CFIA-BEEF",
      "locator": "4.3–4.5",
      "status": "foreign_cut_definition_no_br_equivalence",
      "safetyValidation": false,
      "operationalUse": false
    }
  ],
  "additionalProductCandidates": [
    {
      "name": "Manta ovina salgada",
      "sourceId": "LAMB-BLANKET",
      "locator": "Introduction; §2",
      "status": "scope_candidate_not_biltong_equivalent",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Pinnekjøtt",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF pp. 2–3 §2.1, costelas/lateral ovina",
      "status": "identity_candidate_not_selected; anatomia distinta de pernil; sem validação NaCl",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Kaddid ou Gueddid ovino",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF p. 3 §2.1, Magrebe",
      "status": "identity_candidate_not_selected; necessita confirmação de formulação específica",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Skerpikjøt",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF p. 3 §2.1, Ilhas Faroé",
      "status": "identity_candidate_not_selected; fermentação e secagem pelo vento; não presumir NaCl",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Ræstkjøt",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF p. 3 §2.1, Ilhas Faroé",
      "status": "identity_candidate_not_selected; carne ovina semisseca; requer distinção da variante",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Pastırma ovina",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF p. 3 §2.1, variantes de ovinos no Egito",
      "status": "identity_candidate_not_selected; revisão descreve nitrito/nitrato em pastrami tradicional",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Sucuk ovino",
      "sourceId": "OVINE-REVIEW2020",
      "locator": "Foods 2020, PDF p. 4 §2.2, embutidos fermentados",
      "status": "identity_candidate_not_selected; revisão descreve formulações com possível nitrito/nitrato",
      "safetyValidation": false,
      "operationalUse": false,
      "groupId": "ovina"
    },
    {
      "name": "Jamón Serrano ETG",
      "groupId": "suina",
      "sourceId": "MAPA-ES-SERRANO-ETG",
      "sourceUrl": "https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/etg/jamonserrano",
      "locator": "Ministerio de Agricultura de España, ETG Jamón Serrano: Método de elaboración, salazón y tratamiento con sales nitrificantes",
      "status": "identity_candidate_not_selected; ETG protegido; sal nitrificante declarado na especificação; incompatibilidade com NaCl como único agente de cura na variante documentada",
      "safetyValidation": false,
      "operationalUse": false,
      "sourceType": "official_spanish_specification_html",
      "documentaryQualification": "A especificação ETG exige sais nitrificantes; não afirmar que TODOS os presuntos serranos genéricos os contêm."
    },
    {
      "name": "Bündnerfleisch IGP",
      "groupId": "bovina",
      "sourceId": "CH-BLW-BUENDNERFLEISCH-SPEC2017",
      "sourceUrl": "https://www.blw.admin.ch/dam/de/sd-web/bQV8MdCpOgk8/B%C3%BCndnerfleisch%20Pflichtenheft.pdf",
      "locator": "BLW Suíça, Pflichtenheft Bündnerfleisch GGA (alterado 25/10/2017), PDF p. 2, arts. 7–8: Salz-Pökelstoff-Mischung habitual; frase 'bloss Salz und Gewürze' permite alternativa com condição de segurança; art. 8 sem fumaça",
      "status": "identity_candidate_not_selected; BLW art. 8 EXPRESSAMENTE permite apenas sal e especiarias se segurança e especificações finais forem demonstradas; NaCl compatível na identidade sob condição, mas segurança/tecnologia não validadas",
      "safetyValidation": false,
      "operationalUse": false,
      "sourceType": "official_protected_specification_pdf_visual_reviewed",
      "documentaryQualification": "INGREDIENT-ONLY COMPATIBLE CONDITIONAL; produção NaCl somente se segurança comprovada. Nenhum processo aprovado neste projeto."
    },
    {
      "name": "Magret de canard séché",
      "groupId": "aves",
      "sourceId": "LE-GAULOIS-MAGRET-SECHE",
      "sourceUrl": "https://www.legaulois.fr/produits/magret-de-canard-seche",
      "locator": "Le Gaulois, Fiche produit Magret de Canard Séché, seção ingrédients; nitrite de sodium e érythorbate de sodium",
      "status": "identity_candidate_not_selected; produto derivado distinto da matéria-prima Magret; variante comercial declara nitrito de sódio, fora do escopo NaCl exclusivo",
      "safetyValidation": false,
      "operationalUse": false,
      "sourceType": "manufacturer_ingredient_declaration",
      "documentaryQualification": "Le Gaulois declara nitrito para SUA formulação, mas Label Rouge francês LA19/02 art. PM38 lista sal e sal nitritado como ingredientes permitidos; não prova obrigatoriedade universal de nitrito.",
      "secondarySourceUrl": "https://info.agriculture.gouv.fr/gedei/site/bo-agri/document_administratif-24a8ca6e-d62c-42a2-aa0b-0fea5c51ffc2/telechargement",
      "secondaryLocator": "Label Rouge LA19/02 2019, PDF p. 18, PM38, PM41: permitidos sal/sel nitrité; aw produto não é validação de processo NaCl"
    },
    {
      "name": "Istarski pršut / Istrski pršut DOP",
      "groupId": "suina",
      "sourceId": "EU-ISTARSKI-PRST2015",
      "sourceUrl": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32015R1840",
      "secondarySourceUrl": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2015_186_R",
      "sourceType": "official_eu_registration_plus_published_specification_excerpt",
      "locator": "Regulamento de Execução (UE) 2015/1840 art. 1: registo DOP; publicação OJ C 186/2015 documento único §3.2, pernil suíno sem pele e gordura subcutânea, sal marinho e especiarias, secagem sem defumação",
      "status": "identity_candidate_not_selected; sal marinho e especiarias descritos na variante DOP; possível encaixe documental em NaCl, sem comprovação de segurança ou autorização brasileira",
      "documentaryQualification": "Não igualar a Parma, Serrano ou presunto suíno genérico; proteção geográfica da denominação; pesquisar texto integral da especificação",
      "safetyValidation": false,
      "operationalUse": false
    },
    {
      "name": "Drniški pršut IGP",
      "groupId": "suina",
      "sourceId": "EU-DRNISKI-PRSUT2015",
      "sourceUrl": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=oj%3AJOC_2015_241_R_0005",
      "sourceType": "official_eu_application_excerpt_not_full_spec",
      "locator": "OJ C 241 de 23/07/2015, publicação do pedido de IGP, §3.2: pernil suíno, salga marinha grossa, prensagem, defumação fria e secagem",
      "status": "identity_candidate_not_selected; variante com defumação distinta de Istarski; status atual, composição integral e eventual agentes de cura precisam de revisão antes de promoção",
      "documentaryQualification": "Não assumir que publicação do pedido, isoladamente, prova registro definitivo; não estabelecer equivalência entre métodos nem segurança",
      "safetyValidation": false,
      "operationalUse": false
    },
    {
      "name": "Presunto histórico de peito de ganso",
      "groupId": "aves",
      "sourceId": "UW-SEPHARDIC-GOOSE2014",
      "sourceUrl": "https://jewishstudies.washington.edu/converso-cookbook/jewish-ham-cured-duck-goose/",
      "sourceType": "university_culinary_history_not_safety_study",
      "locator": "Ana Gómez-Bravo, The Converso Cookbook (2014), histórico de presunto de pato ou ganso e cura de peito, artigo integral; não estudo microbiológico",
      "status": "identity_candidate_not_selected; gênero histórico com sal de cozinha documentado; sem validação sanitária, parâmetros de cura ou equivalência à identidade europeia Magret",
      "documentaryQualification": "Separar espécie ganso e pato, distinguir corte, sem receita automatizada; técnica histórica não aprova maturação doméstica",
      "safetyValidation": false,
      "operationalUse": false
    }
  ],
  "limitations": [
    "Migração de software, não aprovação de receitas ou segurança.",
    "Notas documentais herdadas; fontes externas não reconferidas nesta operação.",
    "Candidatos não selecionáveis automaticamente; preservar chaves e valores legados."
  ]
};

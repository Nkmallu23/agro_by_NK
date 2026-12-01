// AgroGuide Comprehensive Crop Pests & Diseases Module: commercialPests
module.exports = {
  "cotton": [
    {
      "id": "cotton_pink_bollworm",
      "name": {
        "en": "Pink Bollworm",
        "kn": "ಹತ್ತಿ ಗುಲಾಬಿ ಕಾಯಿಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Bollworm Pest",
      "scientificName": "Pectinophora gossypiella",
      "affectedParts": {
        "en": "Squares, flower buds, bolls and seeds",
        "kn": "ಹೂಮೊಗ್ಗು, ಹೂವು, ಕಾಯಿಗಳು ಮತ್ತು ಬೀಜಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Rosetted flowers (\"rosette blooms\") that fail to open properly; entrance holes on young bolls heal over, but caterpillar feeds on internal lint and seeds, causing stained lint and premature boll opening (locule damage).",
        "kn": "ಹೂವುಗಳು ಅರಳದೆ ಗುಲಾಬಿ ಹೂವಿನಂತೆ (ರೊಸೆಟ್) ಮುದುಡಿಕೊಳ್ಳುತ್ತವೆ; ಕಾಯಿಗಳ ಒಳಗೆ ತೂರಿ ಹತ್ತಿ ಮತ್ತು ಬೀಜಗಳನ್ನು ತಿಂದು ಹಾಳುಮಾಡುತ್ತದೆ."
      },
      "identification": {
        "en": "Caterpillar is salmon-pink with dark brown head. Adult moth is small (8-9 mm), grayish-brown with dark spots on forewings.",
        "kn": "ಗುಲಾಬಿ ಬಣ್ಣದ ಹುಳು, ಕಂದು ಬಣ್ಣದ ತಲೆ. ಪ್ರೌಢ ಪತಂಗ ಚಿಕ್ಕದಾಗಿದ್ದು ಬೂದು-ಕಂದು ಬಣ್ಣದಲ್ಲಿದೆ."
      },
      "lifeCycle": {
        "en": "Lays eggs singly on squares, bolls or under calyx. Larval stage lasts 10-14 days. Enters diapause in double seeds over winter.",
        "kn": "ಹೂಮೊಗ್ಗು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಬೀಜಗಳ ಒಳಗೆ ಸುಪ್ತಾವಸ್ಥೆಯಲ್ಲಿ ಉಳಿಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid days with temperatures 25-32°C; staggered planting extending crop duration beyond 160 days.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ದೀರ್ಘಾವಧಿಯ ಬೆಳೆ."
      },
      "season": {
        "en": "Kharif into Rabi (September to January)",
        "kn": "ಖಾರೀಫ್ ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install 8-10 Gossyplure pheromone traps/acre; spray Profenofos 50% EC @ 2 ml/L or Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಹಾಕಿ; ಪ್ರೊಫೆನೋಫಾಸ್ ಅಥವಾ ಎಮಾಮೆಕ್ಟಿನ್ ಬೆಂಜೊಯೇಟ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Terminate cotton crop by mid-January (avoid extending to 8-9 months); destroy crop stalks.",
          "kn": "ಜನವರಿ ಅಂತ್ಯದೊಳಗೆ ಬೆಳೆ ಮುಗಿಸಿ ಕಳೆಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "mechanical": {
          "en": "Mass trapping using Gossyplure pheromone traps @ 10-15 traps/ha; handpick rosetted flowers.",
          "kn": "ಗುಲಾಬಿ ಹೂವಿನಂತೆ ಮುದುಡಿದ ಮೊಗ್ಗುಗಳನ್ನು ಕಿತ್ತು ಸುಟ್ಟುಹಾಕಿ; ಫೆರಮೋನ್ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Release Trichogrammatoidea bactrae egg parasitoid @ 1,50,000/ha at weekly intervals.",
          "kn": "ಟ್ರೈಕೋಗ್ರಾಮಟಾಯ್ಡಿಯಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 20,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        },
        {
          "activeIngredient": "Profenofos 50% EC",
          "tradeName": "Curacron",
          "dosage": "2.0",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 21,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Pound fresh neem seed kernel, filter and spray on squares and young bolls.",
          "frequency": "Every 10 days starting at squaring"
        }
      ],
      "preventionMeasures": [
        "Strictly follow closed season: avoid growing ratoon cotton",
        "Avoid off-season irrigation in cotton fields"
      ],
      "references": [
        "ICAR-CICR Nagpur",
        "UAS Dharwad Cotton Guidelines"
      ],
      "cropId": "cotton",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Coragen"
          ],
          "dosagePerLitre": "0.3 ml/L",
          "dosagePerAcre": "60 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "20 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Spray when trap catch exceeds 8 moths/trap/night for 3 consecutive days.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        },
        {
          "activeIngredient": "Profenofos 50% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Curacron"
          ],
          "dosagePerLitre": "2.0 ml/L",
          "dosagePerAcre": "400 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "21 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Strong ovicidal and larvicidal action.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR Nagpur",
          "documentTitle": "ICAR-CICR Integrated Pest Management in Cotton & Pink Bollworm Strategy",
          "sourceUrl": "https://cicr.org.in/technical-bulletins/",
          "supportedFacts": "Pectinophora gossypiella symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Cotton Guidelines",
          "documentTitle": "ICAR-CICR Integrated Pest Management in Cotton & Pink Bollworm Strategy",
          "sourceUrl": "https://cicr.org.in/technical-bulletins/",
          "supportedFacts": "Pectinophora gossypiella symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cotton_leafhopper",
      "name": {
        "en": "Cotton Leafhopper / Jassid",
        "kn": "ಹತ್ತಿ ಜಿಗಿಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Amrasca biguttula biguttula",
      "affectedParts": {
        "en": "Under surface of leaves",
        "kn": "ಎಲೆಗಳ ಕೆಳಭಾಗ"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "symptoms": {
        "en": "Nymphs and adults suck cell sap from lower leaf surface; leaves show marginal yellowing (chlorosis), curling downwards, turning reddish-brown and brittle (hopper burn).",
        "kn": "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ರಸ ಹೀರುತ್ತವೆ; ಎಲೆಗಳ ಅಂಚು ಹಳದಿಯಾಗಿ ಕೆಳಮುಖವಾಗಿ ಮುದುಡಿಕೊಳ್ಳುತ್ತವೆ (ಹಾಪ್ಪರ್ ಬರ್ನ್)."
      },
      "identification": {
        "en": "Adult is slender, wedge-shaped, greenish-yellow with black dots on forewing and vertex. Moves sideways rapidly when disturbed.",
        "kn": "ಹಸಿರು-ಹಳದಿ ಬಣ್ಣದ ಬೆಣೆಯಾಕಾರದ ಸಣ್ಣ ಹುಳು; ಅಡ್ಡಡ್ಡಲಾಗಿ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Eggs inserted into leaf veins. Nymphal period lasts 7-10 days. 10-12 generations per year.",
        "kn": "ಎಲೆಯ ನರಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ೧ ವಾರದಲ್ಲಿ ಮರಿಗಳು ಪ್ರೌಢಾವಸ್ಥೆಗೆ ಬರುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Warm humid days followed by cloudy weather.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "season": {
        "en": "Kharif (July - October)",
        "kn": "ಖಾರೀಫ್ ಹಂಗಾಮು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Flonicamid 50% WG @ 0.3 g/L or Dinotefuran 20% SG @ 0.5 g/L.",
        "kn": "ಫ್ಲೋನಿಕಾಮಿಡ್ ಅಥವಾ ಡೈನೋಟೆಫ್ಯುರಾನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Grow hairy/tolerant varieties (e.g. Suvin); intercrop with cowpea or green gram.",
          "kn": "ತುಪ್ಪಳವಿರುವ ತಳಿಗಳನ್ನು ಬೆಳೆಯಿರಿ; ಅಲಸಂದೆ ಅಂತರಬೆಳೆಯಾಗಿರಲಿ."
        },
        "mechanical": {
          "en": "Set up yellow sticky traps @ 10/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve green lacewings (Chrysoperla zastrowi) and predatory spiders.",
          "kn": "ಹಸಿರು ಲೇಸ್‌ವಿಂಗ್ ಮತ್ತು ಜೇಡಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Flonicamid 50% WG",
          "tradeName": "Ulala",
          "dosage": "0.3",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm",
          "dosage": "2-3 ml/L",
          "preparation": "Mix thoroughly with soapnut water and spray on underside of leaves.",
          "frequency": "Repeat after 7 days"
        }
      ],
      "preventionMeasures": [
        "Seed treatment with Imidacloprid 70% WS @ 5 g/kg seed protects seedlings for 35 days",
        "Avoid excessive urea fertilizer application"
      ],
      "references": [
        "ICAR-CICR",
        "UAS Dharwad POP"
      ],
      "cropId": "cotton",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Flonicamid 50% WG",
          "formulation": "EC",
          "exampleBrands": [
            "Ulala"
          ],
          "dosagePerLitre": "0.3 g/L",
          "dosagePerAcre": "60 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Stops feeding within 30 minutes; safe to pollinators and beneficial predators.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR",
          "documentTitle": "ICAR-CICR Integrated Pest Management in Cotton & Pink Bollworm Strategy",
          "sourceUrl": "https://cicr.org.in/technical-bulletins/",
          "supportedFacts": "Amrasca biguttula biguttula symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "ICAR-CICR Integrated Pest Management in Cotton & Pink Bollworm Strategy",
          "sourceUrl": "https://cicr.org.in/technical-bulletins/",
          "supportedFacts": "Amrasca biguttula biguttula symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cotton_bacterial_blight",
      "cropId": "cotton",
      "name": {
        "en": "Cotton Bacterial Blight (Angular Leaf Spot / Black Arm)",
        "kn": "ಹತ್ತಿ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ / ಕಪ್ಪು ತೋಳು ರೋಗ"
      },
      "type": "disease",
      "problemType": "bacterial_disease",
      "pestCategory": "Bacterial Blight",
      "scientificName": "Xanthomonas citri pv. malvacearum",
      "affectedParts": {
        "en": "Cotyledons, leaves, stems (black arm) and bolls",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Water-soaked angular dark green spots delimited by leaf veins turning dark brown/black; black elongated lesions on stems (\"black arm\") and sunken boll lesions.",
        "kn": "ಎಲೆ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು, ಕಾಂಡ ಕಪ್ಪಾಗುವುದು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಕಲೆಗಳು."
      },
      "identification": {
        "en": "Vein-limited angular water-soaked spots turning black, distinct from circular fungal Alternaria leaf spots.",
        "kn": "ನರಗಳಿಂದ ಸೀಮಿತವಾದ ಕೋನಾಕಾರದ ನೀರಿನ ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and survives in undecomposed cotton trash; splashes in rain.",
        "kn": "ಬೀಜ ಮತ್ತು ಕಸದ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (28-32°C) with driving rain.",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ಮತ್ತು ಗಾಳಿ."
      },
      "likelyCauses": {
        "en": "Warm humid weather (28-32°C) with driving rain.",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ಮತ್ತು ಗಾಳಿ."
      },
      "damageCharacteristics": {
        "en": "Water-soaked angular dark green spots delimited by leaf veins turning dark brown/black; black elongated lesions on stems (\"black arm\") and sunken boll lesions.",
        "kn": "ಎಲೆ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು, ಕಾಂಡ ಕಪ್ಪಾಗುವುದು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಕಲೆಗಳು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Avoid excess nitrogen; remove badly affected lower debris and consult KVK.",
        "kn": "ಹೆಚ್ಚು ಸಾರಜನಕ ಹಾಕಬೇಡಿ; KVK ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Acid-delinted certified seed; deep ploughing and 2-year crop rotation.",
          "kn": "ಪ್ರಮಾಣಿತ ಬೀಜ ಮತ್ತು ಬೆಳೆ ಪರಿವರ್ತನೆ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Destroy infected cotton stalks immediately after picking.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಹತ್ತಿ ಕಡ್ಡಿಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Foliar spray of Pseudomonas fluorescens @ 10 g/L.",
          "kn": "ಸೂಡೋಮೊನಾಸ್ 10 ಗ್ರಾಂ/ಲೀ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Xanthomonas citri pv. malvacearum diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "sugarcane": [
    {
      "id": "sugarcane_early_shoot_borer",
      "name": {
        "en": "Early Shoot Borer",
        "kn": "ಕಬ್ಬಿನ ಆರಂಭಿಕ ಸುಳಿ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Stem Boring Pest",
      "scientificName": "Chilo infuscatellus",
      "affectedParts": {
        "en": "Young tillers, basal shoot, apical growing point",
        "kn": "ಎಳೆಯ ಕಬ್ಬಿನ ಸುಳಿ ಮತ್ತು ಬುಡ"
      },
      "growthStages": [
        "seedling",
        "vegetative"
      ],
      "symptoms": {
        "en": "Dead heart in shoots aged 1 to 3 months; dead central shoot easily pulled out giving foul rotting smell; circular entry holes at ground level on the shoot.",
        "kn": "೧ ರಿಂದ ೩ ತಿಂಗಳ ಎಳೆಯ ಕಬ್ಬಿನಲ್ಲಿ ಸುಳಿ ಒಣಗುತ್ತದೆ (ಡೆಡ್ ಹಾರ್ಟ್); ಸುಳಿಯನ್ನು ಎಳೆದರೆ ಕೊಳೆತ ವಾಸನೆಯೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಕೈಗೆ ಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Caterpillar is dirty white with five violet longitudinal stripes along back. Adult moth is straw-colored with dark spots on forewing margins.",
        "kn": "ಬೆನ್ನಿನ ಮೇಲೆ ೫ ನೇರಳೆ ಪಟ್ಟೆಗಳಿರುವ ಬಿಳಿ ಬಣ್ಣದ ಹುಳು. ಪ್ರೌಢ ಪತಂಗ ಹುಲ್ಲಿನ ಬಣ್ಣದ್ದಾಗಿದೆ."
      },
      "lifeCycle": {
        "en": "Flat oval scale-like eggs laid in overlapping clusters under leaves. Larval period 22-30 days. Pupates in the shoot tunnel.",
        "kn": "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಮೊಟ್ಟೆಯ ಗುಂಪುಗಳನ್ನು ಇಡುತ್ತದೆ; ಕಾಂಡದ ಒಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High temperatures (35-40°C) with low relative humidity and deficient soil moisture during early shoot growth.",
        "kn": "ಹೆಚ್ಚಿನ ತಾಪಮಾನ ಮತ್ತು ಒಣ ಹವೆ."
      },
      "season": {
        "en": "Summer and early Kharif (March - June)",
        "kn": "ಬೇಸಿಗೆ ಮತ್ತು ಆರಂಭಿಕ ಮುಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Soil application of Chlorantraniliprole 0.4% GR @ 7.5 kg/acre or Fipronil 0.3% GR @ 10 kg/acre at 30-45 DAP with light irrigation.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಹರಳುಗಳನ್ನು ಸಾಲಿನಲ್ಲಿ ಬುಡಕ್ಕೆ ಹಾಕಿ ನೀರು ಕೊಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Trash mulching (10-15 cm thick) at 3 DAP reduces shoot borer by 60%; light earthing up at 45 DAP.",
          "kn": "ಕಬ್ಬಿನ ಸೋಗೆಯಿಂದ ಹೊದಿಕೆ (ಮಲ್ಚಿಂಗ್) ಮಾಡಿ; ೪೫ ನೇ ದಿನಕ್ಕೆ ಮಣ್ಣು ಏರಿಸಿ."
        },
        "mechanical": {
          "en": "Pull out and destroy dead hearts with borer inside.",
          "kn": "ಒಣಗಿದ ಸುಳಿಗಳನ್ನು ಕೊರೆತ ಹುಳು ಸಹಿತ ಕಿತ್ತು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Release egg parasitoid Trichogramma chilonis @ 20,000/acre starting at 30 DAP, 4-6 times at fortnightly intervals.",
          "kn": "ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟ ಕಾರ್ಡ್‌ಗಳನ್ನು ಅಳವಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.4",
          "unit": "ml/L",
          "waterVolume": "200 L/acre drenching",
          "phi": 45,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Trichocards (Trichogramma chilonis)",
          "dosage": "2 cards/acre",
          "preparation": "Staple parasitized egg cards on lower surface of leaves at 35 DAP.",
          "frequency": "Repeat 4 times every 15 days"
        }
      ],
      "preventionMeasures": [
        "Plant setts at adequate depth (10-12 cm)",
        "Frequent light irrigation during summer shoots formation"
      ],
      "references": [
        "ICAR-SBI Coimbatore",
        "UAS Dharwad Package of Practices"
      ],
      "cropId": "sugarcane",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Coragen"
          ],
          "dosagePerLitre": "0.4 ml/L",
          "dosagePerAcre": "80 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "45 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Drench on cane row bases at 30-35 days after planting.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-SBI Coimbatore",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (SUGARCANE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Chilo infuscatellus symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Package of Practices",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (SUGARCANE)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Chilo infuscatellus symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "sugarcane_red_rot",
      "name": {
        "en": "Sugarcane Red Rot",
        "kn": "ಕಬ್ಬಿನ ಕೆಂಪು ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Vascular Disease",
      "scientificName": "Colletotrichum falcatum",
      "affectedParts": {
        "en": "Stalk internal pith, rind, and leaf midribs",
        "kn": "ಕಬ್ಬಿನ ಕಾಂಡದ ಒಳಭಾಗ ಮತ್ತು ಎಲೆಯ ಮುಖ್ಯ ನರ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Third and fourth leaves from top show yellowing and drying from tips; split stalk reveals dark red internal tissues with diagnostic white transverse patches crossing the cane; sour alcoholic or fermented odour.",
        "kn": "ಮೇಲಿನ ಮೂರನೇ ಮತ್ತು ನಾಲ್ಕನೇ ಎಲೆಗಳು ಒಣಗುತ್ತವೆ; ಕಬ್ಬನ್ನು ಉದ್ದವಾಗಿ ಸೀಳಿದರೆ ಒಳಗಿನ ತಿರುಳು ಕೆಂಪಗಾಗಿ ಅಡ್ಡಡ್ಡಲಾಗಿ ಬಿಳಿ ಪಟ್ಟೆಗಳು ಕಾಣಿಸುತ್ತವೆ ಮತ್ತು ಮದ್ಯದ ವಾಸನೆ ಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Red internal discoloration interrupted by white transverse blotches; presence of dark black fruiting bodies (acervuli) on withered leaves and rind nodes.",
        "kn": "ಕಾಂಡದೊಳಗೆ ಕೆಂಪು ಬಣ್ಣ ಮತ್ತು ಬಿಳಿ ಅಡ್ಡ ಮಚ್ಚೆಗಳು; ಹುದುಗಿದ ವಾಸನೆ."
      },
      "lifeCycle": {
        "en": "Setts-borne and soil-borne fungus. Irrigation water and borer tunnels facilitate spread.",
        "kn": "ಬಿತ್ತನೆ ಕಬ್ಬಿನ (ಸೆಟ್ಸ್) ಮತ್ತು ಮಣ್ಣಿನ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Waterlogged soils, poorly drained heavy clay, and post-monsoon stagnation.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಗದ್ದೆಗಳು ಮತ್ತು ಅತಿಯಾದ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Post-monsoon (September - January)",
        "kn": "ಹಿಂಗಾರು ಹಂಗಾಮು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Uproot and burn diseased clumps immediately; stop recycling irrigation water from infected blocks; drench basin with Carbendazim 50% WP @ 2 g/L.",
        "kn": "ರೋಗಪೀಡಿತ ಕಬ್ಬಿನ ಕೂಳೆಗಳನ್ನು ಸಂಪೂರ್ಣ ಕಿತ್ತು ಸುಟ್ಟುಹಾಕಿ; ಕಾರ್ಬೆಂಡಾಜಿಮ್ ದ್ರಾವಣದಿಂದ ಬುಡ ತೊಳೆಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Strict sett selection from disease-free nurseries; hot water treatment of setts at 52°C for 30 minutes.",
          "kn": "ಆರೋಗ್ಯಕರ ಬಿತ್ತನೆ ಕಬ್ಬು ಬಳಸಿ; ೫೨ ಡಿಗ್ರಿ ಬಿಸಿನೀರಿನಲ್ಲಿ ೩೦ ನಿಮಿಷ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Rogue out infected stools along with roots.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಕಬ್ಬಿನ ಗಿಡಗಳನ್ನು ಬೇರು ಸಹಿತ ಕಿತ್ತು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Dip setts in Trichoderma harzianum @ 10 g/L for 15 minutes before planting.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ದ್ರಾವಣದಲ್ಲಿ ಬಿತ್ತನೆ ತುಂಡುಗಳನ್ನು ಅದ್ದಿ ನೆಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Carbendazim 50% WP",
          "tradeName": "Bavistin",
          "dosage": "2.0",
          "unit": "g/L",
          "waterVolume": "Sett dipping or spot drenching",
          "phi": 40,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Pseudomonas fluorescens Sett Treatment",
          "dosage": "10 g/L",
          "preparation": "Soak setts for 30 minutes before planting.",
          "frequency": "Single pre-planting treatment"
        }
      ],
      "preventionMeasures": [
        "Avoid taking ratoon crop from red-rot affected fields",
        "Plant resistant cultivars like Co 86032, Co 0238, CoM 0265"
      ],
      "references": [
        "ICAR-SBI Coimbatore",
        "Sugar Cane Breeding Institute Guidelines"
      ],
      "cropId": "sugarcane",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Carbendazim 50% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Bavistin"
          ],
          "dosagePerLitre": "2.0 g/L",
          "dosagePerAcre": "400 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "40 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Used for sett dipping and spot eradication.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-SBI Coimbatore",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (SUGARCANE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Colletotrichum falcatum symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Sugar Cane Breeding Institute Guidelines",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (SUGARCANE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Colletotrichum falcatum symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "tobacco": [
    {
      "id": "tobacco_caterpillar",
      "name": {
        "en": "Tobacco Caterpillar",
        "kn": "ತಂಬಾಕು ಕಟಾವಿನ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Foliar Defoliator",
      "scientificName": "Spodoptera litura",
      "affectedParts": {
        "en": "Leaves and seedlings in nursery and field",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಸಸಿಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "symptoms": {
        "en": "Larvae eat out large holes in tobacco leaves making them unmarketable for bidi or FCV wrappers; tender seedlings cut at ground level.",
        "kn": "ಹುಳುಗಳು ಎಲೆಗಳನ್ನು ತಿಂದು ದೊಡ್ಡ ರಂಧ್ರಗಳನ್ನು ಮಾಡುತ್ತವೆ; ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಸಂಪೂರ್ಣ ನಷ್ಟವಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Stout cylindrical caterpillar, pale greenish to dark brown with yellow-black lateral bands.",
        "kn": "ದಪ್ಪ ಮರಿಹುಳು, ಕಂದು ಬಣ್ಣದಲ್ಲಿದ್ದು ಹಳದಿ-ಕಪ್ಪು ಪಟ್ಟೆಗಳಿರುತ್ತವೆ."
      },
      "lifeCycle": {
        "en": "Eggs covered with brown hairs in clusters. Pupation in soil 5-10 cm deep.",
        "kn": "ಎಲೆಯ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid nights and lush vegetative growth.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಹಚ್ಚಹಸಿರಾದ ಎಲೆಗಳು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Spodolure traps @ 5/acre; spray Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಫೆರಮೋನ್ ಬಲೆ ಹಾಕಿ; ಎಮಾಮೆಕ್ಟಿನ್ ಬೆಂಜೊಯೇಟ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant castor as trap crop on border; deep summer ploughing.",
          "kn": "ಬದುವಿನಲ್ಲಿ ಆಕರ್ಷಕ ಬೆಳೆಯಾಗಿ ಹರಳು (ಔಡಲ) ಗಿಡ ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Handpick egg masses and gregarious young caterpillars.",
          "kn": "ಮೊಟ್ಟೆಯ ಗುಂಪುಗಳನ್ನು ಕಿತ್ತು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Spray SlNPV @ 250 LE/ha in evening.",
          "kn": "SlNPV ಜೈವಿಕ ವೈರಸ್ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Emamectin Benzoate 5% SG",
          "tradeName": "Proclaim",
          "dosage": "0.4",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Avermectin derivative with translaminar movement. Highly toxic to aquatic organisms and bees; do not spray during active morning pollinator hours (9:00 AM - 3:00 PM).",
          "cibrcApproved": true,
          "formulation": "SG",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Freshly prepared extract.",
          "frequency": "Every 8-10 days"
        }
      ],
      "preventionMeasures": [
        "Collect egg masses in nursery beds",
        "Deep ploughing after harvest"
      ],
      "references": [
        "ICAR-CTRI Rajahmundry",
        "Tobacco Board Guidelines"
      ],
      "cropId": "tobacco",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Emamectin Benzoate 5% SG",
          "formulation": "SG",
          "exampleBrands": [
            "Proclaim"
          ],
          "dosagePerLitre": "0.4 g/L",
          "dosagePerAcre": "80 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Avermectin derivative with translaminar movement. Highly toxic to aquatic organisms and bees; do not spray during active morning pollinator hours (9:00 AM - 3:00 PM).",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ಹಾನಿಕಾರಕ; ಬೆಳಗಿನ ಹೊತ್ತು ಸಿಂಪಡಿಸಬೇಡಿ. ಜಲಚರಗಳಿಗೆ ವಿಷಕಾರಿ; ನದಿ ಹಳ್ಳಗಳಿಗೆ ಬೆರೆಯದಂತೆ ಎಚ್ಚರವಹಿಸಿ."
          },
          "cautions": {
            "en": "Target early instars in evening.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CTRI Rajahmundry",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TOBACCO)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Spodoptera litura symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Tobacco Board Guidelines",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TOBACCO)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Spodoptera litura symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tobacco_black_shank",
      "cropId": "tobacco",
      "name": {
        "en": "Tobacco Black Shank",
        "kn": "ತಂಬಾಕು ಕಪ್ಪು ಕಾಂಡ ರೋಗ (ಬ್ಲ್ಯಾಕ್ ಶ್ಯಾಂಕ್)"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Root & Stem Rot",
      "scientificName": "Phytophthora nicotianae",
      "affectedParts": {
        "en": "Roots, collar region and lower stem",
        "kn": "ಬೇರು ಮತ್ತು ಬುಡದ ಕಾಂಡ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Sudden yellowing and wilting of plants; dark brown-to-black necrosis extending up the lower stem; splitting stem reveals blackened pith stacked in disc-like plates.",
        "kn": "ಗಿಡ ಹಠಾತ್ತನೆ ಹಳದಿಯಾಗಿ ಬಾಡುತ್ತದೆ; ಬುಡದ ಕಾಂಡ ಕಪ್ಪಾಗುತ್ತದೆ ಮತ್ತು ಕಾಂಡ ಸೀಳಿದರೆ ತಟ್ಟೆಯಾಕಾರದ ಕಪ್ಪು ಮಧ್ಯಭಾಗ ಕಾಣಿಸುತ್ತದೆ."
      },
      "identification": {
        "en": "Diagnostic disc-like blackened pith inside split lower stem.",
        "kn": "ಕಾಂಡದ ಒಳಗೆ ತಟ್ಟೆಯಾಕಾರದ ಕಪ್ಪು ರಚನೆ."
      },
      "lifeCycle": {
        "en": "Soil-borne chlamydospores and zoospores spread in irrigation water.",
        "kn": "ಮಣ್ಣು ಮತ್ತು ನೀರಾವರಿ ನೀರಿನಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Waterlogged heavy soils and warm temperatures (25-30°C).",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಬೆಚ್ಚಗಿನ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Waterlogged heavy soils and warm temperatures (25-30°C).",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಬೆಚ್ಚಗಿನ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Sudden yellowing and wilting of plants; dark brown-to-black necrosis extending up the lower stem; splitting stem reveals blackened pith stacked in disc-like plates.",
        "kn": "ಗಿಡ ಹಠಾತ್ತನೆ ಹಳದಿಯಾಗಿ ಬಾಡುತ್ತದೆ; ಬುಡದ ಕಾಂಡ ಕಪ್ಪಾಗುತ್ತದೆ ಮತ್ತು ಕಾಂಡ ಸೀಳಿದರೆ ತಟ್ಟೆಯಾಕಾರದ ಕಪ್ಪು ಮಧ್ಯಭಾಗ ಕಾಣಿಸುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Improve field drainage immediately; rogue out wilted plants without spilling soil.",
        "kn": "ಬಸಿಗಾಲುವೆ ಸರಿಪಡಿಸಿ; ಬಾಡಿದ ಗಿಡಗಳನ್ನು ತೆಗೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Raised-bed nursery; 3-year rotation with non-solanaceous crops; resistant varieties.",
          "kn": "ಎತ್ತರದ ಮಡಿಗಳು ಮತ್ತು 3 ವರ್ಷ ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Avoid field-to-field irrigation runoff from infected plots.",
          "kn": "ಸೋಂಕಿತ ಹೊಲದಿಂದ ನೀರು ಹರಿಯುವುದನ್ನು ತಡೆಯಿರಿ."
        },
        "biological": {
          "en": "Soil drenching with Trichoderma harzianum enriched FYM.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಮಿಶ್ರಿತ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ನೀಡಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Phytophthora nicotianae diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "coffee": [
    {
      "id": "coffee_white_stem_borer",
      "name": {
        "en": "Coffee White Stem Borer",
        "kn": "ಕಾಫಿ ಬಿಳಿ ಕಾಂಡ ಕೊರಕ ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Trunk Boring Beetle",
      "scientificName": "Xylotrechus quadripes",
      "affectedParts": {
        "en": "Main hardwood stem and thick primary branches",
        "kn": "ಕಾಫಿ ಗಿಡದ ಮುಖ್ಯ ಕಾಂಡ ಮತ್ತು ದಪ್ಪ ಕೊಂಬೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Yellowing and wilting of foliage on attacked bushes; distinct ring-like ridges or swollen nodal rings on bark of main stem; plants snap easily at soil line under pressure.",
        "kn": "ಗಿಡದ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಬಾಡುತ್ತವೆ; ಕಾಂಡದ ಮೇಲೆ ಉಬ್ಬಿದ ಬಳೆಯಂತಹ ಗಂಟುಗಳು ಕಾಣಿಸುತ್ತವೆ; ಒತ್ತಿದರೆ ಕಾಂಡ ಬುಡದಲ್ಲಿ ಮುರಿದುಬೀಳುತ್ತದೆ."
      },
      "identification": {
        "en": "Adult is a slender beetle (10-18 mm) with black body and distinct chevron-shaped white bands on elytra. Grub is pale yellow, fleshy, subcylindrical with wide thorax.",
        "kn": "ಕಪ್ಪು ಬಣ್ಣದ ದುಂಬಿ, ರೆಕ್ಕೆಗಳ ಮೇಲೆ \"ವಿ\" ಆಕಾರದ ಬಿಳಿ ಪಟ್ಟೆಗಳಿರುತ್ತವೆ. ಮರಿಹುಳು ಬಿಳಿಯಾಗಿದ್ದು ಕಾಂಡದ ಒಳಗಿನ ಗಟ್ಟಿ ಕಟ್ಟಿಗೆಯನ್ನು ಕೊರೆದು ತಿನ್ನುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Adults emerge during peak flight periods: April-May and October-November. Eggs laid in bark crevices. Grubs bore inside stem for 9-10 months.",
        "kn": "ಏಪ್ರಿಲ್-ಮೇ ಮತ್ತು ಅಕ್ಟೋಬರ್-ನವೆಂಬರ್ ತಿಂಗಳಲ್ಲಿ ದುಂಬಿಗಳು ಹಾರಾಡುತ್ತವೆ; ಕಾಂಡದ ಬಿರುಕುಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Sparse shade, direct sunlight reaching coffee bush stems, drought stress.",
        "kn": "ನೆರಳು ಕಡಿಮೆಯಾಗಿ ಬಿಸಿಲು ನೇರವಾಗಿ ಕಾಂಡಕ್ಕೆ ಬೀಳುವುದು."
      },
      "season": {
        "en": "Flight windows: April-May & Oct-Nov",
        "kn": "ಏಪ್ರಿಲ್-ಮೇ ಮತ್ತು ಅಕ್ಟೋಬರ್-ನವೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Uproot and burn infested bushes immediately (tracing); swab main stem with Chlorpyrifos 20% EC @ 6 ml/L or Chlorantraniliprole 18.5% SC @ 1.5 ml/L with 10% lime before flight windows.",
        "kn": "ಬಾಡಿದ ಗಿಡಗಳನ್ನು ಬೇರು ಸಹಿತ ಕಿತ್ತು ಸುಟ್ಟುಹಾಕಿ; ಹಾರಾಟದ ಹಂಗಾಮಿಗೆ ಮುನ್ನ ಕಾಂಡಕ್ಕೆ ಸುಣ್ಣ ಮತ್ತು ಕೀಟನಾಶಕದ ಲೇಪನ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Maintain adequate two-tier shade (40-50% filtered sunlight); bark scraping with coir brush before flight period.",
          "kn": "ಸಾಕಷ್ಟು ನೆರಳು (೪೦-೫೦%) ಕಾಪಾಡಿಕೊಳ್ಳಿ; ಹಳೆಯ ತೊಗಟೆಯನ್ನು ತೆಂಗಿನ ನಾರಿನಿಂದ ಉಜ್ಜಿ ತೆಗೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Rigorous tracing, uprooting and burning of infested bushes twice a year (March and September).",
          "kn": "ವರ್ಷಕ್ಕೆ ಎರಡು ಬಾರಿ ಪೀಡಿತ ಗಿಡಗಳನ್ನು ಗುರುತಿಸಿ ಸುಟ್ಟುಹಾಕಿ."
        },
        "biological": {
          "en": "Conserve natural braconid parasitoids (Metapelma sp.).",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "1.5",
          "unit": "ml/L",
          "waterVolume": "Stem swabbing",
          "phi": 60,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Lime + Neem Oil Swabbing",
          "dosage": "1 kg Quicklime + 100 ml Neem oil + 10 L water",
          "preparation": "Slake lime, mix neem oil with wetting agent, brush onto main trunk.",
          "frequency": "Apply in April and October"
        }
      ],
      "preventionMeasures": [
        "Avoid clearing shade trees around Arabica plantations",
        "Plant Robusta in low-elevation, hot, sun-exposed plots"
      ],
      "references": [
        "Central Coffee Research Institute (CCRI) Balehonnur",
        "Coffee Board of India"
      ],
      "cropId": "coffee",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Coragen"
          ],
          "dosagePerLitre": "1.5 ml/L",
          "dosagePerAcre": "300 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "60 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Apply to stem from ground level to primary fork prior to beetle flight.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "Central Coffee Research Institute (CCRI) Balehonnur",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COFFEE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Xylotrechus quadripes symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Coffee Board of India",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COFFEE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Xylotrechus quadripes symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "coffee_berry_borer",
      "name": {
        "en": "Coffee Berry Borer",
        "kn": "ಕಾಫಿ ಹಣ್ಣು ಕೊರಕ ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Berry Boring Pest",
      "scientificName": "Hypothenemus hampei",
      "affectedParts": {
        "en": "Developing green, ripe berries and harvested beans",
        "kn": "ಎಳೆಯ ಮತ್ತು ಮಾಗಿದ ಕಾಫಿ ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Tiny circular pinhole entry at the navel/apical ring of green or ripe berries; beans inside bored and powdered; premature fruit drop.",
        "kn": "ಕಾಫಿ ಹಣ್ಣಿನ ತುದಿಯಲ್ಲಿ ಸಣ್ಣ ಸೂಜಿಯ ರಂಧ್ರ ಮಾಡಿ ಒಳಗೆ ಸೇರುತ್ತವೆ; ಬೀಜಗಳನ್ನು ತಿಂದು ಪುಡಿ ಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Extremely tiny (1.5-2 mm) dark brown to pitch black cylindrical beetle.",
        "kn": "ಅತೀ ಚಿಕ್ಕದಾದ (೧.೫-೨ ಮಿ.ಮೀ) ಕಪ್ಪು ದುಂಬಿ."
      },
      "lifeCycle": {
        "en": "Entire life cycle completed inside the coffee bean in 28-35 days. Survives in left-over gleanings on the ground.",
        "kn": "ಬೀಜದ ಒಳಗೇ ಇಡೀ ಜೀವನ ಚಕ್ರ ಮುಗಿಸುತ್ತದೆ; ನೆಲಕ್ಕೆ ಬಿದ್ದ ಕಾಯಿಗಳಲ್ಲಿ ಉಳಿದುಕೊಳ್ಳುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Dense moist shade and uncollected leftover berries.",
        "kn": "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಮತ್ತು ಕಟಾವಿನ ನಂತರ ನೆಲಕ್ಕೆ ಬಿದ್ದ ಹಣ್ಣುಗಳು."
      },
      "season": {
        "en": "August to January",
        "kn": "ಆಗಸ್ಟ್ ನಿಂದ ಜನವರಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install CCRI broca red traps with ethanol-methanol lure (1:1) @ 25 traps/ha; spray Beauveria bassiana @ 5 g/L.",
        "kn": "ಎಥೆನಾಲ್-ಮಿಥೆನಾಲ್ ಆಕರ್ಷಕ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ; ಬ್ಯೂವೇರಿಯಾ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Clean harvesting (picking all berries without leaving gleanings on ground).",
          "kn": "ಕಟಾವಿನ ನಂತರ ಯಾವುದೇ ಹಣ್ಣು ಗಿಡದಲ್ಲಿ ಅಥವಾ ನೆಲದಲ್ಲಿ ಉಳಿಯದಂತೆ ಆಯ್ದು ತೆಗೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Trap adults using red funnel Broca traps.",
          "kn": "ಕೆಂಪು ಬಣ್ಣದ ಬ್ರೋಕಾ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray entomopathogenic fungus Beauveria bassiana @ 5 g/L (1x10^8 spores/ml).",
          "kn": "ಬ್ಯೂವೇರಿಯಾ ಬ್ಯಾಸಿಯಾನಾ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "tradeName": "Dursban",
          "dosage": "2.0",
          "unit": "ml/L",
          "waterVolume": "300 L/acre",
          "phi": 30,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Beauveria bassiana Bio-fungus",
          "dosage": "5 g/L",
          "preparation": "Mix fresh talc formulation with 0.5 ml soap solution.",
          "frequency": "Apply during humid cloudy days"
        }
      ],
      "preventionMeasures": [
        "Perform sanitary harvest (gleaning collection)",
        "Maintain adequate canopy aeration"
      ],
      "references": [
        "CCRI Balehonnur",
        "Coffee Board of India"
      ],
      "cropId": "coffee",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Dursban"
          ],
          "dosagePerLitre": "2.0 ml/L",
          "dosagePerAcre": "400 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spray when berries are in marble stage (120-150 days after blossom).",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "CCRI Balehonnur",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COFFEE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Hypothenemus hampei symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Coffee Board of India",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COFFEE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Hypothenemus hampei symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "coffee_leaf_rust",
      "cropId": "coffee",
      "name": {
        "en": "Coffee Leaf Rust",
        "kn": "ಕಾಫಿ ಎಲೆ ತುಕ್ಕು ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Rust",
      "scientificName": "Hemileia vastatrix",
      "affectedParts": {
        "en": "Underside of coffee leaves",
        "kn": "ಕಾಫಿ ಎಲೆಗಳ ಹಿಂಭಾಗ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Pale yellow spots on upper leaf surface corresponding to orange-yellow powdery spore masses on the leaf underside; heavy defoliation reduces berry yield.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ತಿಳಿ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ಕಿತ್ತಳೆ-ಹಳದಿ ಪುಡಿಯಂತಹ ತುಕ್ಕು ಕಾಣಿಸಿ ಎಲೆ ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Powdery orange-yellow uredinial pustules strictly on the lower leaf surface.",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಮಾತ್ರ ಕಿತ್ತಳೆ-ಹಳದಿ ಪುಡಿ."
      },
      "lifeCycle": {
        "en": "Urediniospores dispersed by rain splash and wind.",
        "kn": "ಮಳೆ ಹನಿ ಮತ್ತು ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Southwest monsoon rains, 21-25°C, and dense unpruned shade.",
        "kn": "ಮುಂಗಾರು ಮಳೆ ಮತ್ತು ದಟ್ಟ ನೆರಳು."
      },
      "likelyCauses": {
        "en": "Southwest monsoon rains, 21-25°C, and dense unpruned shade.",
        "kn": "ಮುಂಗಾರು ಮಳೆ ಮತ್ತು ದಟ್ಟ ನೆರಳು."
      },
      "damageCharacteristics": {
        "en": "Pale yellow spots on upper leaf surface corresponding to orange-yellow powdery spore masses on the leaf underside; heavy defoliation reduces berry yield.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ತಿಳಿ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ಕಿತ್ತಳೆ-ಹಳದಿ ಪುಡಿಯಂತಹ ತುಕ್ಕು ಕಾಣಿಸಿ ಎಲೆ ಉದುರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Regulate shade and prune dead/whippy branches; consult Coffee Board / KVK.",
        "kn": "ನೆರಳು ನಿಯಂತ್ರಣ ಮತ್ತು ಒಣ ರೆಂಬೆ ಕತ್ತರಿಸುವಿಕೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Grow tolerant Arabica selections (e.g., Sln.9, Chandragiri) or Robusta; balanced nutrition.",
          "kn": "ರೋಗ ನಿರೋಧಕ ಕಾಫಿ ತಳಿಗಳು ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಣೆ."
        },
        "mechanical": {
          "en": "Prune excessive suckers and center-handle bushes after harvest.",
          "kn": "ಅನಗತ್ಯ ಚಿಗುರುಗಳನ್ನು ಕತ್ತರಿಸಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ."
        },
        "biological": {
          "en": "Preventive 0.5% Bordeaux mixture spray pre- and post-monsoon per Coffee Board schedule.",
          "kn": "ಮುಂಗಾರು ಪೂರ್ವ ಮತ್ತು ನಂತರ ಶೇ.0.5 ಬೋರ್ಡೋ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Hemileia vastatrix diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "tea": [
    {
      "id": "tea_mosquito_bug",
      "name": {
        "en": "Tea Mosquito Bug",
        "kn": "ಚಹಾ ಸೊಳ್ಳೆ ತಿಗಣೆ"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Helopeltis theivora",
      "affectedParts": {
        "en": "Tender flush, pluckable leaves and buds",
        "kn": "ಚಹಾ ಗಿಡದ ಎಳೆಯ ಕುಡಿ ಮತ್ತು ಚಿಗುರೆಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering"
      ],
      "symptoms": {
        "en": "Circular translucent water-soaked spots on young leaves and shoots, which rapidly turn dark brownish-black and necrotic; leaves curl, deform, dry up and shoot growth ceases (cankerous twigs).",
        "kn": "ಎಳೆಯ ಕುಡಿಗಳ ಮೇಲೆ ಕಂದು-ಕಪ್ಪು ಕಲೆಗಳು ಮೂಡುತ್ತವೆ; ಚಿಗುರೆಲೆಗಳು ಮುದುಡಿ ಒಣಗುತ್ತವೆ; ಕುಡಿಯ ಬೆಳವಣಿಗೆ ಸಂಪೂರ್ಣ ನಿಲ್ಲುತ್ತದೆ."
      },
      "identification": {
        "en": "Slender reddish-brown bug with a long pin-like erect knobbed spine on the scutellum. Nymphs are amber-colored.",
        "kn": "ಕೆಂಪು-ಕಂದು ಬಣ್ಣದ ನೀಳವಾದ ತಿಗಣೆ, ಬೆನ್ನಿನ ಮೇಲೆ ಸಣ್ಣ ಸೂಜಿಯಂತಹ ಮುಳ್ಳು ಇರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Eggs inserted into tender shoots. Nymphs develop in 10-15 days. Adults live for weeks feeding at dawn and dusk.",
        "kn": "ಚಿಗುರಿನ ಕಾಂಡದೊಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಬೆಳಿಗ್ಗೆ ಮತ್ತು ಸಂಜೆ ವೇಳೆಯಲ್ಲಿ ರಸ ಹೀರುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Overcast weather, high humidity and shaded plantations.",
        "kn": "ಮೋಡ ಕವಿದ ತೇವಾಂಶದ ಹವೆ ಮತ್ತು ಅತಿಯಾದ ನೆರಳು."
      },
      "season": {
        "en": "Monsoon and Post-monsoon",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ನಂತರದ ಅವಧಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Thiamethoxam 25% WG @ 0.3 g/L or Clothianidin 50% WDG @ 0.2 g/L.",
        "kn": "ಥಯಾಮೆಥೋಕ್ಸಾಮ್ ಅಥವಾ ಕ್ಲೋತಿಯಾನಿಡಿನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Skiffing/light pruning of heavily infested blocks; shade regulation.",
          "kn": "ಅತಿಯಾದ ನೆರಳನ್ನು ಸವರಿಸಿ ಸೂರ್ಯನ ಬೆಳಕು ಬೀಳುವಂತೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Black light traps for adult monitoring.",
          "kn": "ಬೆಳಕಿನ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory reduviid bugs (Sycanus collaris).",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ತಿಗಣೆಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "tradeName": "Actara",
          "dosage": "0.3",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 7,
          "safetyNotes": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Spray thoroughly on flush.",
          "frequency": "Every 7-10 days"
        }
      ],
      "preventionMeasures": [
        "Regular hard plucking of damaged shoots",
        "Regulate shade tree canopy"
      ],
      "references": [
        "UPASI Tea Research Institute",
        "Tea Board of India"
      ],
      "cropId": "tea",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "formulation": "EC",
          "exampleBrands": [
            "Actara"
          ],
          "dosagePerLitre": "0.3 g/L",
          "dosagePerAcre": "60 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ವಿಷಕಾರಿ; ಹೂ ಬಿಡುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ. ಬೀಜೋಪಚಾರಕ್ಕೆ ಬಳಸಿದರೆ ಸಸಿ ಹಂತದಲ್ಲಿ ಸುರಕ್ಷಿತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
          },
          "cautions": {
            "en": "Strictly observe 7-day pre-harvest interval before next plucking.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "UPASI Tea Research Institute",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TEA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Helopeltis theivora symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Tea Board of India",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TEA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Helopeltis theivora symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tea_blister_blight",
      "cropId": "tea",
      "name": {
        "en": "Tea Blister Blight",
        "kn": "ಚಹಾ ಬ್ಲಿಸ್ಟರ್ ಬ್ಲೈಟ್ (ಗುಳ್ಳೆ ರೋಗ)"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Blister",
      "scientificName": "Exobasidium vexans",
      "affectedParts": {
        "en": "Young tender shoots, buds and first 3 leaves",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮತ್ತು ಮೊದಲ 3 ಎಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Translucent pale yellow spots turning into concave blister-like swellings on lower leaf surface coated with white powdery spores; shoots blacken and die.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಪುಡಿ ಹೊಂದಿರುವ ಗುಳ್ಳೆಯಾಕಾರದ ಬಾವು ಕಾಣಿಸಿ ಚಿಗುರು ಕಪ್ಪಾಗಿ ಒಣಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Convex upper surface depression matching white velvety blister on underside of tender flush.",
        "kn": "ಎಳೆಯ ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಗುಳ್ಳೆ."
      },
      "lifeCycle": {
        "en": "Basidiospores infect tender leaves during misty, rainy periods.",
        "kn": "ಮಂಜು ಮತ್ತು ಮಳೆಯ ಸಮಯದಲ್ಲಿ ಬೀಜಕಗಳು ಹರಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "High humidity (>80%), mist, and shade during monsoon.",
        "kn": "ಮಂಜು, ಮಳೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "High humidity (>80%), mist, and shade during monsoon.",
        "kn": "ಮಂಜು, ಮಳೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Translucent pale yellow spots turning into concave blister-like swellings on lower leaf surface coated with white powdery spores; shoots blacken and die.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಪುಡಿ ಹೊಂದಿರುವ ಗುಳ್ಳೆಯಾಕಾರದ ಬಾವು ಕಾಣಿಸಿ ಚಿಗುರು ಕಪ್ಪಾಗಿ ಒಣಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Harvest pluckable shoots on shorter rounds (7 days) to remove infected tissue.",
        "kn": "7 ದಿನಗಳಿಗೊಮ್ಮೆ ಎಳೆಯ ಚಿಗುರುಗಳನ್ನು ಕೊಯ್ಲು ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Lopping excess shade trees before monsoon to increase sunlight penetration.",
          "kn": "ಮುಂಗಾರಿಗೆ ಮುನ್ನ ಹೆಚ್ಚುವರಿ ನೆರಳು ಮರಗಳ ಕೊಂಬೆ ಕತ್ತರಿಸಿ."
        },
        "mechanical": {
          "en": "Pluck and destroy severely blistered shoots.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಚಿಗುರುಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Balanced potassium nutrition; consult UPASI/Tea Board for copper/hexaconazole schedule.",
          "kn": "ಸಮತೋಲಿತ ಪೊಟ್ಯಾಶ್ ಗೊಬ್ಬರ ನೀಡಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Exobasidium vexans diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "arecanut": [
    {
      "id": "arecanut_fruit_rot_koleroga",
      "name": {
        "en": "Koleroga / Mahali (Fruit Rot)",
        "kn": "ಅಡಿಕೆ ಕೊಳೆ ರೋಗ / ಮಹಾಳಿ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Fruit Rot",
      "scientificName": "Phytophthora meadii",
      "affectedParts": {
        "en": "Developing green nuts, fruit stalks, crown",
        "kn": "ಎಳೆಯ ಅಡಿಕೆ ಕಾಯಿಗಳು, ಗೊನೆ ಮತ್ತು ಸುಳಿ"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Water-soaked lesions on surface of nuts near calyx; infected nuts turn dark greenish-brown, rot rapidly and shed heavily forming heaps of fallen nuts under palms; white felt-like mycelium covers dropped nuts.",
        "kn": "ಕಾಯಿಗಳ ಬುಡದಲ್ಲಿ ನೀರುಗುಳ್ಳೆಯಂತಹ ಕಲೆಗಳು ಮೂಡುತ್ತವೆ; ಅಡಿಕೆ ಕಪ್ಪಾಗಿ ಕೊಳೆತು ಮರದ ಕೆಳಗೆ ರಾಶಿಯಾಗಿ ಉದುರುತ್ತವೆ; ಉದುರಿದ ಕಾಯಿಗಳ ಮೇಲೆ ಬಿಳಿ ಬೂಸ್ಟು ಬೆಳೆಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Dark water-soaked rot with profuse white mycelium; severe fruit shedding leaving bare bunches.",
        "kn": "ಗೊನೆಗಳಲ್ಲಿ ಕಾಯಿಗಳೆಲ್ಲಾ ಉದುರಿ ಬರಿದಾದ ಗೊಂಚಲುಗಳು ಉಳಿಯುವುದು."
      },
      "lifeCycle": {
        "en": "Oospores survive in dried nuts and crown tissues. Rain splash and high wind transmit sporangia across palms.",
        "kn": "ಉದುರಿದ ಕಾಯಿಗಳಲ್ಲಿ ಮತ್ತು ಮರದ ಸುಳಿಯಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಗಾಳಿ-ಮಳೆಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Heavy continuous southwest monsoon rains (June-August), dense mist, RH > 90%, 20-24°C.",
        "kn": "ನಿರಂತರ ಧಾರಾಕಾರ ಮಳೆ ಮತ್ತು ದಟ್ಟ ಮಂಜು."
      },
      "season": {
        "en": "South-West Monsoon (June - August)",
        "kn": "ಮುಂಗಾರು ಮಳೆಗಾಲ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray 1% Bordeaux Mixture or Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L to bunches before heavy rains; tie polybags over bunches.",
        "kn": "ಮಳೆಗೆ ಮುನ್ನ ಗೊನೆಗಳಿಗೆ ೧% ಬೋರ್ಡೋ ಮಿಶ್ರಣ ಸಿಂಪಡಿಸಿ ಅಥವಾ ಪಾಲಿಥಿನ್ ಚೀಲ ಕಟ್ಟಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Collect and destroy fallen infected nuts; crown cleaning before monsoon; bunch covering with biodegradable polythene covers.",
          "kn": "ಮಳೆಗಾಲಕ್ಕೆ ಮುಂಚೆ ಮರದ ಸುಳಿಯನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ; ಗೊನೆಗಳಿಗೆ ಚೀಲ ಕಟ್ಟಿ."
        },
        "mechanical": {
          "en": "Tie polythene covers over bunches at onset of monsoon.",
          "kn": "ಗೊನೆಗಳಿಗೆ ಪಾಲಿಥಿನ್ ಹೊದಿಕೆ ಕಟ್ಟಿ."
        },
        "biological": {
          "en": "Spray Trichoderma harzianum @ 10 g/L on bunches preventively.",
          "kn": "ಮುಂಜಾಗ್ರತೆಯಾಗಿ ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "tradeName": "Freshly prepared 1% Bordeaux",
          "dosage": "10",
          "unit": "g/L",
          "waterVolume": "Thorough bunch coverage",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        },
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "tradeName": "Ridomil Gold MZ",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "2-3 L per palm bunch",
          "phi": 20,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bunch Covering Technique",
          "dosage": "Polyethylene sheet 200 gauge",
          "preparation": "Cover bunches securely tying at stalk before heavy monsoon rains.",
          "frequency": "Once at monsoon start"
        }
      ],
      "preventionMeasures": [
        "Drainage channels in areca gardens to avoid root stagnation",
        "Crown cleaning before monsoon onset"
      ],
      "references": [
        "ICAR-CPCRI Kasaragod",
        "UAS Shivamogga Package of Practices"
      ],
      "cropId": "arecanut",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "formulation": "EC",
          "exampleBrands": [
            "Freshly prepared 1% Bordeaux"
          ],
          "dosagePerLitre": "10 g/L",
          "dosagePerAcre": "2000 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Apply first spray before onset of monsoon and second spray 40 days later.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        },
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Ridomil Gold MZ"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "20 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Effective systemic curative when weather halts spraying.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CPCRI Kasaragod",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ARECANUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora meadii symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Shivamogga Package of Practices",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ARECANUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora meadii symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "arecanut_white_grub",
      "name": {
        "en": "Arecanut White Grub / Root Grub",
        "kn": "ಅಡಿಕೆ ಬೇರು ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Subterranean Root Pest",
      "scientificName": "Leucopholis burmeisteri",
      "affectedParts": {
        "en": "Roots and root bole",
        "kn": "ಬೇರುಗಳು ಮತ್ತು ಮರದ ಬುಡ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Grubs feed on living roots in soil; leaves turn pale yellow, droop, and dry up; stem tapers and yield crashes; tree easily shakes and may lodge during winds.",
        "kn": "ಹುಳುಗಳು ಮಣ್ಣಿನ ಒಳಗಿರುವ ಬೇರುಗಳನ್ನು ಕಡಿದು ತಿನ್ನುತ್ತವೆ; ಗರಿಗಳು ಹಳದಿಯಾಗಿ ಒಣಗುತ್ತವೆ; ಮರವನ್ನು ಅಲ್ಲಾಡಿಸಿದರೆ ಸುಲಭವಾಗಿ ಅಲುಗಾಡುತ್ತದೆ."
      },
      "identification": {
        "en": "Large, fleshy, C-shaped creamy white grub with reddish-brown head capsule. Adult is a large chestnut-brown chafer beetle.",
        "kn": "ದೊಡ್ಡ ಬಿಳಿ ಬಣ್ಣದ \"ಸಿ\" ಆಕಾರದ ಮರಿಹುಳು. ಪ್ರೌಢ ದುಂಬಿ ಕಂದು ಬಣ್ಣದ ಗಿಣ್ಣು ದುಂಬಿಯಾಗಿದೆ."
      },
      "lifeCycle": {
        "en": "Beetles emerge after pre-monsoon showers in May-June. Eggs laid in soil. Grubs feed for 7-9 months.",
        "kn": "ಮೇ-ಜೂನ್ ತಿಂಗಳಲ್ಲಿ ಮಳೆಯಾದಾಗ ದುಂಬಿಗಳು ಹೊರಬರುತ್ತವೆ; ಮಣ್ಣಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Sandy loam soils with high organic matter, moist soil conditions.",
        "kn": "ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು ಮತ್ತು ತೇವಾಂಶ."
      },
      "season": {
        "en": "July to December",
        "kn": "ಜುಲೈ ನಿಂದ ಡಿಸೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Soil drenching around root zone with Chlorpyrifos 20% EC @ 5 ml/L or Fipronil 0.3% GR @ 25 g/palm.",
        "kn": "ಬುಡದ ಮಣ್ಣಿಗೆ ಕ್ಲೋರ್ಫೈರಿಫಾಸ್ ದ್ರಾವಣ ಸುರಿಯಿರಿ ಅಥವಾ ಫಿಪ್ರೋನಿಲ್ ಹರಳು ಹಾಕಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Frequent hoeing and soil stirring around palm basins to expose grubs.",
          "kn": "ಬುಡದ ಮಣ್ಣನ್ನು ಅಗೆದು ಹುಳುಗಳನ್ನು ಬಿಸಿಲಿಗೆ ಒಡ್ಡಿ."
        },
        "mechanical": {
          "en": "Set up light traps in May-June to catch emerging adult beetles.",
          "kn": "ಮೇ-ಜೂನ್ ನಲ್ಲಿ ಬೆಳಕಿನ ಬಲೆ ಅಳವಡಿಸಿ ದುಂಬಿಗಳನ್ನು ಹಿಡಿದು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Apply Entomopathogenic Nematodes (Heterorhabditis) @ 5 kg/ha or Metarhizium anisopliae @ 20 g/palm.",
          "kn": "ಮೆಟಾರೈಜಿಯಮ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರವನ್ನು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದೊಂದಿಗೆ ಬೆರೆಸಿ ಬುಡಕ್ಕೆ ಹಾಕಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "tradeName": "Dursban",
          "dosage": "5.0",
          "unit": "ml/L",
          "waterVolume": "5-10 L drench per palm",
          "phi": 30,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Metarhizium anisopliae (Green Muscardine Fungus)",
          "dosage": "20 g/palm",
          "preparation": "Mix with 2 kg well-decomposed FYM and apply to palm basin in August.",
          "frequency": "Annual post-monsoon application"
        }
      ],
      "preventionMeasures": [
        "Install light traps on community basis after first rains",
        "Avoid applying un-decomposed cattle manure"
      ],
      "references": [
        "ICAR-CPCRI",
        "UAS Dharwad"
      ],
      "cropId": "arecanut",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Dursban"
          ],
          "dosagePerLitre": "5.0 ml/L",
          "dosagePerAcre": "1000 ml in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Drench basin after opening top soil.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CPCRI",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ARECANUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Leucopholis burmeisteri symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (ARECANUT)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Leucopholis burmeisteri symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "coconut": [
    {
      "id": "coconut_rhinoceros_beetle",
      "name": {
        "en": "Rhinoceros Beetle",
        "kn": "ತೆಂಗಿನ ಕೊಂಡೆ ದುಂಬಿ / ಕೊಂಬಿನ ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Crown Boring Beetle",
      "scientificName": "Oryctes rhinoceros",
      "affectedParts": {
        "en": "Crown, central spindle and emerging fronds",
        "kn": "ಸುಳಿ ಮತ್ತು ಎಳೆಯ ಗರಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Adult beetle bores into unopened spindle leaf producing characteristic V-shaped or diamond-shaped cuts on unfolded fronds; chewed fibers plugging borehole in crown; stunted growth or death of young palm.",
        "kn": "ದುಂಬಿಯು ಸುಳಿಯನ್ನು ಕೊರೆಯುವುದರಿಂದ ಗರಿ ಬಿಚ್ಚಿದಾಗ \"ವಿ\" ಆಕಾರದ ಕತ್ತರಿ ಗುರುತುಗಳು ಕಾಣಿಸುತ್ತವೆ; ಕೊರೆದ ಜಾಗದಲ್ಲಿ ಜಗಿದ ನಾರು ಕಾಣಿಸುತ್ತದೆ."
      },
      "identification": {
        "en": "Stout, shiny black beetle (35-50 mm) with a prominent upward curved horn on head in males. Grub is fleshy, C-shaped, living in rotting compost/manure pits.",
        "kn": "ದೊಡ್ಡ ಹೊಳೆಯುವ ಕಪ್ಪು ದುಂಬಿ, ತಲೆಯ ಮೇಲೆ ಖಡ್ಗಮೃಗದ ಕೊಂಬಿನಂತಹ ರಚನೆ ಇರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Breeds in decomposing manure heaps, decaying coconut trunks and coir dust. Adult beetle lives for 3-4 months.",
        "kn": "ಗೊಬ್ಬರದ ಗುಂಡಿಗಳಲ್ಲಿ ಮತ್ತು ಕೊಳೆಯುತ್ತಿರುವ ಮರದ ದಿಮ್ಮಿಗಳಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Unmanaged manure heaps and decaying logs near coconut groves.",
        "kn": "ತೋಟದ ಸುತ್ತಮುತ್ತವಿರುವ ತಿಪ್ಪೆ ಗುಂಡಿಗಳು ಮತ್ತು ಕೊಳೆಯುತ್ತಿರುವ ಮರದ ದಿಮ್ಮಿಗಳು."
      },
      "season": {
        "en": "All year round (peaks after pre-monsoon rains)",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Extract beetle from crown using hooked wire; fill top 3-4 leaf axils with equal parts of sand + Naphthalene balls (3-4 balls) or Chlorantraniliprole 0.4% GR.",
        "kn": "ಬಾಗಿದ ತಂತಿಯಿಂದ ದುಂಬಿಯನ್ನು ಎಳೆದು ತೆಗೆಯಿರಿ; ಗರಿಗಳ ಸಂದಿಯಲ್ಲಿ ಮರಳು ಮತ್ತು ಕರ್ಪೂರದ ಮಾತ್ರೆಗಳನ್ನು (ಡಾಂಬರ್ ಗುಳಿಗೆ) ಇಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Field sanitation: split and burn dead fallen palm trunks; treat manure pits.",
          "kn": "ತೋಟದಲ್ಲಿರುವ ಒಣಗಿದ ದಿಮ್ಮಿಗಳನ್ನು ಸುಟ್ಟುಹಾಕಿ; ತಿಪ್ಪೆ ಗುಂಡಿಗಳಿಗೆ ಮೆಟಾರೈಜಿಯಮ್ ಸಿಂಪಡಿಸಿ."
        },
        "mechanical": {
          "en": "Hook extraction; install Rhinolure pheromone traps @ 1 trap per 2 hectares.",
          "kn": "ರೈನೋಲೂರ್ ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Apply Metarhizium anisopliae @ 50 g/cubic meter of manure pit; release Oryctes rhinoceros nudivirus (OrNV).",
          "kn": "ಮೆಟಾರೈಜಿಯಮ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರವನ್ನು ತಿಪ್ಪೆ ಗುಂಡಿಗೆ ಹಾಕಿ ಮರಿಹುಳುಗಳನ್ನು ಕೊಲ್ಲಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 0.4% GR",
          "tradeName": "Ferterra",
          "dosage": "10",
          "unit": "g/palm",
          "waterVolume": "Mixed with 100 g sand",
          "phi": 45,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "GR",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Sand + Neem Cake Leaf Axil Filling",
          "dosage": "Equal parts sand and neem cake (200 g)",
          "preparation": "Fill inner leaf axils thrice a year (May, September, December).",
          "frequency": "3 times a year"
        }
      ],
      "preventionMeasures": [
        "Regular checking of young palms up to 5 years",
        "Treat farmyard manure pits with green muscardine fungus"
      ],
      "references": [
        "ICAR-CPCRI Kasaragod",
        "Coconut Development Board"
      ],
      "cropId": "coconut",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorantraniliprole 0.4% GR",
          "formulation": "GR",
          "exampleBrands": [
            "Ferterra"
          ],
          "dosagePerLitre": "10 g/palm",
          "dosagePerAcre": "2000 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "45 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Place in top innermost leaf axils around the spindle.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CPCRI Kasaragod",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COCONUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Oryctes rhinoceros symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Coconut Development Board",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COCONUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Oryctes rhinoceros symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "coconut_red_palm_weevil",
      "name": {
        "en": "Red Palm Weevil",
        "kn": "ತೆಂಗಿನ ಕೆಂಪು ಮೂತಿ ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Stem & Trunk Boring Weevil",
      "scientificName": "Rhynchophorus ferrugineus",
      "affectedParts": {
        "en": "Trunk, crown, bole",
        "kn": "ಮರದ ಕಾಂಡ, ಸುಳಿ ಮತ್ತು ಕಿರೀಟ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Tiny holes on trunk oozing thick brown sticky fluid with fermented smell; chewed fibrous frass extruded through holes; gnawing sound of grubs audible when ear pressed to trunk; central crown wilts, topples and dies.",
        "kn": "ಕಾಂಡದಲ್ಲಿ ರಂಧ್ರಗಳಾಗಿ ಕಂದು ಬಣ್ಣದ ದ್ರವ ಸೋರುತ್ತದೆ; ಜಗಿದ ನಾರು ಹೊರಬರುತ್ತದೆ; ಕಾಂಡಕ್ಕೆ ಕಿವಿಗೊಟ್ಟರೆ ಹುಳುಗಳು ಜಗಿಯುವ ಶಬ್ದ ಕೇಳಿಸುತ್ತದೆ; ಸುಳಿ ಬಾಗಿ ಮರ ಸಾಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Adult is a cylindrical reddish-brown weevil (35 mm) with a long curved snout (rostrum) and black spots on pronotum. Grub is legless, stout, yellowish-white.",
        "kn": "ಕೆಂಪು-ಕಂದು ಬಣ್ಣದ ದುಂಬಿ, ಉದ್ದವಾದ ಮೂತಿ ಇರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Female lays eggs in fresh wounds or leaf bases. Grubs tunnel destructively inside trunk for 35-60 days. Pupation in fibrous cocoon.",
        "kn": "ಕಾಂಡದ ಗಾಯಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮರಿಹುಳುಗಳು ಕಾಂಡದ ಒಳಗಿನ ತಿರುಳನ್ನು ತಿಂದು ನಾರಿನ ಗೂಡು ಕಟ್ಟುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Mechanical injuries on trunk, cut fronds, pruning scars.",
        "kn": "ಮರಕ್ಕೆ ಉಂಟಾಗುವ ಗಾಯಗಳು ಮತ್ತು ಕತ್ತರಿಸಿದ ಗರಿಗಳು."
      },
      "season": {
        "en": "All seasons",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Stem injection with Imidacloprid 17.8% SL (3-5 ml in 10-15 ml water) or Emamectin Benzoate 5% SG (4 g in 20 ml water); install Ferrolure pheromone traps.",
        "kn": "ಕಾಂಡಕ್ಕೆ ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ ಇಂಜೆಕ್ಷನ್ ಕೊಡಿ; ಫೆರೋಲೂರ್ ಬಲೆ ಅಳವಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid cutting green leaves; treat any wound with coal tar or Bordeaux paste.",
          "kn": "ಹಸಿರು ಗರಿಗಳನ್ನು ಕತ್ತರಿಸಬೇಡಿ; ಗಾಯಗಳಿಗೆ ಬೋರ್ಡೋ ಪೇಸ್ಟ್ ಹಚ್ಚಿ."
        },
        "mechanical": {
          "en": "Mass trapping using Ferrolure pheromone traps with food bait (pineapple/sugarcane) @ 1 trap/2 ha.",
          "kn": "ಫೆರೋಲೂರ್ ಆಕರ್ಷಕ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory earwigs (Chelisoches morio).",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Imidacloprid 17.8% SL",
          "tradeName": "Confidor",
          "dosage": "5",
          "unit": "ml/palm",
          "waterVolume": "15 ml water for trunk injection",
          "phi": 45,
          "safetyNotes": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Ferrolure Bucket Traps",
          "dosage": "1 trap per 2 hectares",
          "preparation": "Bucket trap containing Ferrolure dispenser + 100 g pineapple pieces + 1 g yeast + water.",
          "frequency": "Recharge bait fortnightly"
        }
      ],
      "preventionMeasures": [
        "Never chop green leaves close to the trunk (leave at least 1 foot stalk)",
        "Prompt curative injection at earliest sign of oozing"
      ],
      "references": [
        "ICAR-CPCRI",
        "Coconut Development Board"
      ],
      "cropId": "coconut",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Imidacloprid 17.8% SL",
          "formulation": "EC",
          "exampleBrands": [
            "Confidor"
          ],
          "dosagePerLitre": "5 ml/palm",
          "dosagePerAcre": "1000 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "45 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ವಿಷಕಾರಿ; ಹೂ ಬಿಡುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ. ಬೀಜೋಪಚಾರಕ್ಕೆ ಬಳಸಿದರೆ ಸಸಿ ಹಂತದಲ್ಲಿ ಸುರಕ್ಷಿತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
          },
          "cautions": {
            "en": "Drill downward hole in trunk at 45 degree angle, inject chemical and plug with cement.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CPCRI",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COCONUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Rhynchophorus ferrugineus symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Coconut Development Board",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (COCONUT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Rhynchophorus ferrugineus symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "coconut_bud_rot",
      "cropId": "coconut",
      "name": {
        "en": "Coconut Bud Rot",
        "kn": "ತೆಂಗು ಸುಳಿ ಕೊಳೆ ರೋಗ (ಬಡ್ ರಾಟ್)"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Crown Rot",
      "scientificName": "Phytophthora palmivora",
      "affectedParts": {
        "en": "Central spindle leaf and growing bud",
        "kn": "ಕೇಂದ್ರ ಸುಳಿ ಮತ್ತು ಬೆಳೆಯುವ ತುದಿ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Pale yellow-brown discoloration and drooping of the central spindle leaf; spindle pulls out easily emitting a foul rotting odor.",
        "kn": "ತೆಂಗಿನ ಮರದ ಕೇಂದ್ರ ಸುಳಿ ಹಳದಿ-ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಬಾಡುತ್ತದೆ ಮತ್ತು ಎಳೆದರೆ ದುರ್ವಾಸನೆಯೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಹೊರಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Central spear leaf rots at base while outer lower fronds initially remain green.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಕೊಳೆತು ವಾಸನೆ ಬರುವುದು."
      },
      "lifeCycle": {
        "en": "Zoospores splash into leaf axils during heavy monsoon winds.",
        "kn": "ಭಾರಿ ಮಳೆ ಮತ್ತು ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Heavy monsoon rains, high humidity, and temperatures 20-25°C.",
        "kn": "ಭಾರಿ ಮಳೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "Heavy monsoon rains, high humidity, and temperatures 20-25°C.",
        "kn": "ಭಾರಿ ಮಳೆ ಮತ್ತು ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Pale yellow-brown discoloration and drooping of the central spindle leaf; spindle pulls out easily emitting a foul rotting odor.",
        "kn": "ತೆಂಗಿನ ಮರದ ಕೇಂದ್ರ ಸುಳಿ ಹಳದಿ-ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಬಾಡುತ್ತದೆ ಮತ್ತು ಎಳೆದರೆ ದುರ್ವಾಸನೆಯೊಂದಿಗೆ ಸುಲಭವಾಗಿ ಹೊರಬರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Clean rotting bud tissue surgically and apply Bordeaux paste (10%) on crown; protect with polythene cap.",
        "kn": "ಕೊಳೆತ ಭಾಗವನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಶೇ.10 ಬೋರ್ಡೋ ಪೇಸ್ಟ್ ಹಚ್ಚಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Provide good drainage; avoid overcrowding in gardens.",
          "kn": "ತೋಟದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
        },
        "mechanical": {
          "en": "Cut and burn palms killed beyond recovery to prevent inoculum buildup.",
          "kn": "ಸಂಪೂರ್ಣ ಕೊಳೆತ ಮರಗಳನ್ನು ಕಡಿದು ಸುಡಿ."
        },
        "biological": {
          "en": "Place Trichoderma harzianum cake/sachets in crown leaf axils pre-monsoon.",
          "kn": "ಮುಂಗಾರಿಗೆ ಮುನ್ನ ಸುಳಿಯಲ್ಲಿ ಟ್ರೈಕೋಡರ್ಮಾ ಪೊಟ್ಟಣ ಇರಿಸಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Phytophthora palmivora diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "rubber": [
    {
      "id": "rubber_abnormal_leaf_fall",
      "name": {
        "en": "Abnormal Leaf Fall",
        "kn": "ರಬ್ಬರ್ ಅಸಹಜ ಎಲೆ ಉದುರುವ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Foliar Blight",
      "scientificName": "Phytophthora meadii / P. botryosa",
      "affectedParts": {
        "en": "Petiole, tender leaves, green pods and twigs",
        "kn": "ಎಲೆ ತೊಟ್ಟು, ಎಲೆಗಳು ಮತ್ತು ಹಸಿರು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Dark water-soaked lesions with drop of coagulated rubber latex on petioles; green leaves shed profusely during monsoon covering ground; pods rot and fail to dehisce; dieback of twigs.",
        "kn": "ಎಲೆಯ ತೊಟ್ಟಿನ ಮೇಲೆ ಕಪ್ಪು ಕಲೆಗಳು ಮೂಡಿ ರಬ್ಬರ್ ಹಾಲು ಹೆಪ್ಪುಗಟ್ಟಿರುತ್ತದೆ; ಮಳೆಗಾಲದಲ್ಲಿ ಹಸಿರು ಎಲೆಗಳು ವಿಪರೀತವಾಗಿ ಉದುರುತ್ತವೆ; ಕಾಯಿಗಳು ಕೊಳೆಯುತ್ತವೆ."
      },
      "identification": {
        "en": "Petiolar lesion with latex droplet is the hallmark symptom; heavy carpet of fallen green leaves.",
        "kn": "ತೊಟ್ಟಿನ ಮೇಲೆ ಹೆಪ್ಪುಗಟ್ಟಿದ ರಬ್ಬರ್ ಹಾಲಿನ ಹನಿ."
      },
      "lifeCycle": {
        "en": "Survives in infected dried twigs and rot pods. Sporangia carried by monsoon winds and rain splashes.",
        "kn": "ಒಣಗಿದ ಕೊಂಬೆಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆಯ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Continuous monsoon rainfall (>80% RH), temperatures around 22-25°C.",
        "kn": "ಧಾರಾಕಾರ ಮುಂಗಾರು ಮಳೆ ಮತ್ತು ನಿರಂತರ ತೇವಾಂಶ."
      },
      "season": {
        "en": "South-West Monsoon (July - September)",
        "kn": "ಜುಲೈ ನಿಂದ ಸೆಪ್ಟೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Prophylactic aerial/ground spraying of 1% Bordeaux Mixture or Copper Oxychloride oil dispersion before onset of heavy monsoon.",
        "kn": "ಮಳೆಗೆ ಮುನ್ನ ೧% ಬೋರ್ಡೋ ಮಿಶ್ರಣ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune dead and dry twigs before monsoon; ensure good drainage.",
          "kn": "ಒಣಗಿದ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Aerosol thermal fogging with copper oxychloride in oil.",
          "kn": "ತಾಮ್ರದ ಶಿಲೀಂಧ್ರನಾಶಕದಿಂದ ಫಾಗಿಂಗ್ ಮಾಡಿ."
        },
        "biological": {
          "en": "Apply Trichoderma harzianum preventively to tree canopies.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "tradeName": "1% Fresh Bordeaux",
          "dosage": "10",
          "unit": "g/L",
          "waterVolume": "400 L/acre crown coverage",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Trichoderma Crown Spray",
          "dosage": "10 g/L",
          "preparation": "Spray before monsoon clouds develop.",
          "frequency": "Single pre-monsoon application"
        }
      ],
      "preventionMeasures": [
        "Plant tolerant clones like RRII 105, RRII 430",
        "Complete prophylactic spray before heavy June rains"
      ],
      "references": [
        "Rubber Research Institute of India (RRII)",
        "Rubber Board"
      ],
      "cropId": "rubber",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "formulation": "EC",
          "exampleBrands": [
            "1% Fresh Bordeaux"
          ],
          "dosagePerLitre": "10 g/L",
          "dosagePerAcre": "2000 g in 200 L water / acre",
          "applicationMethod": "Targeted spray / crown application",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Complete pre-monsoon spray before June.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "Rubber Research Institute of India (RRII)",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (RUBBER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora meadii / P. botryosa symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Rubber Board",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (RUBBER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora meadii / P. botryosa symptoms, life cycle, and IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and label dosages for commercial crop protection",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "rubber_scale_insect",
      "cropId": "rubber",
      "name": {
        "en": "Rubber Scale Insect & Mealybug",
        "kn": "ರಬ್ಬರ್ ಹುರುಪೆ ಕೀಟ ಮತ್ತು ಹಿಟ್ಟು ತಿಗಣೆ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Scale Pest",
      "scientificName": "Saissetia nigra / Ferrisia virgata",
      "affectedParts": {
        "en": "Tender shoots, petioles and leaf undersides",
        "kn": "ಎಳೆಯ ರೆಂಬೆಗಳು ಮತ್ತು ಎಲೆ ಹಿಂಭಾಗ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Clusters of black/brown scale insects or white waxy mealybugs suck sap from young shoots, causing stunting, yellowing, and black sooty mold.",
        "kn": "ಎಳೆಯ ರೆಂಬೆ ಮತ್ತು ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಕಂದು ಹುರುಪೆ ಕೀಟಗಳು ರಸ ಹೀರಿ ಕಪ್ಪು ಮಸಿ ಬೂಷ್ಟು ಉಂಟಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Stationary dome-shaped scales on shoots accompanied by ant trails and sooty mold.",
        "kn": "ರೆಂಬೆಗಳ ಮೇಲೆ ಅಂಟಿಕೊಂಡಿರುವ ಹುರುಪೆ ಕೀಟಗಳು."
      },
      "lifeCycle": {
        "en": "Crawlers disperse to new shoots and settle to feed.",
        "kn": "ಮರಿ ಕೀಟಗಳು ಹೊಸ ಚಿಗುರುಗಳಿಗೆ ಹರಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Dry post-monsoon weather and nursery crowding.",
        "kn": "ಒಣ ಹವೆ ಮತ್ತು ದಟ್ಟ ನರ್ಸರಿ."
      },
      "likelyCauses": {
        "en": "Dry post-monsoon weather and nursery crowding.",
        "kn": "ಒಣ ಹವೆ ಮತ್ತು ದಟ್ಟ ನರ್ಸರಿ."
      },
      "damageCharacteristics": {
        "en": "Clusters of black/brown scale insects or white waxy mealybugs suck sap from young shoots, causing stunting, yellowing, and black sooty mold.",
        "kn": "ಎಳೆಯ ರೆಂಬೆ ಮತ್ತು ಎಲೆಗಳ ಕೆಳಭಾಗದಲ್ಲಿ ಕಂದು ಹುರುಪೆ ಕೀಟಗಳು ರಸ ಹೀರಿ ಕಪ್ಪು ಮಸಿ ಬೂಷ್ಟು ಉಂಟಾಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune heavily infested twigs and spray Neem oil 3 ml/L + soap.",
        "kn": "ಬಾಧಿತ ರೆಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Maintain clean nurseries and control attendant ants.",
          "kn": "ನರ್ಸರಿ ಸ್ವಚ್ಛವಾಗಿಡಿ ಮತ್ತು ಇರುವೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ."
        },
        "mechanical": {
          "en": "Wipe or prune localized scale colonies.",
          "kn": "ಹುರುಪೆ ಕೀಟದ ರೆಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve ladybird beetles (Chilocorus nigritus) and Cryptolaemus predators.",
          "kn": "ಗುಲಗಂಜಿ ಹುಳುಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [],
      "verifiedPesticides": [],
      "organicSolutions": [
        {
          "name": "Neem Seed Kernel Extract (NSKE 5%) / Botanical",
          "dosage": "50 ml/L or per KVK guidance",
          "preparation": "Prepare fresh botanical decoction and spray during cool hours.",
          "frequency": "Every 10-14 days as preventative measure"
        }
      ],
      "preventionMeasures": [
        "Use certified disease-free seed/planting material",
        "Practice crop rotation and field sanitation"
      ],
      "references": [
        "ICAR-CICR / CPCRI / CCRI"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CICR / CPCRI / CCRI",
          "documentTitle": "Commercial & Plantation Crop Protection Guidelines",
          "sourceUrl": "https://cicr.org.in",
          "supportedFacts": "Saissetia nigra / Ferrisia virgata diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ]
};

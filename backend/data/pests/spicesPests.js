// AgroGuide Comprehensive Crop Pests & Diseases Module: spicesPests
module.exports = {
  "turmeric": [
    {
      "id": "turmeric_shoot_borer",
      "name": {
        "en": "Turmeric Shoot Borer",
        "kn": "ಅರಿಶಿನ ಚಿಗುರು ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Pseudostem Borer",
      "scientificName": "Conogethes punctiferalis",
      "affectedParts": {
        "en": "Pseudostem trunk, central shoot, rhizomes",
        "kn": "ಅರಿಶಿನದ ದಿಂಡು, ಸುಳಿ ಮತ್ತು ಕೊಂಬುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "maturity"
      ],
      "symptoms": {
        "en": "Larvae bore into pseudostem feeding on internal tissues; bored hole plugged with brownish frass pellets; central whorl of leaves withers and dries up producing \"dead heart\"; stunted clumps.",
        "kn": "ಹುಳುಗಳು ದಿಂಡಿನೊಳಗೆ ಕೊರೆದು ತಿರುಳನ್ನು ತಿನ್ನುತ್ತವೆ; ಕೊರೆದ ರಂಧ್ರದ ಬಳಿ ಹಿಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತವೆ; ಸುಳಿ ಒಣಗಿ \"ಡೆಡ್ ಹಾರ್ಟ್\" ಉಂಟಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Pinkish caterpillar with dark pinacula spots. Adult moth is bright orange-yellow with numerous black spots on wings.",
        "kn": "ಗುಲಾಬಿ ಬಣ್ಣದ ಕಪ್ಪು ಚುಕ್ಕೆಗಳುಳ್ಳ ಹುಳು; ಮೈತುಂಬಾ ಕಪ್ಪು ಚುಕ್ಕೆಗಳಿರುವ ಕಿತ್ತಳೆ-ಹಳದಿ ಪತಂಗ."
      },
      "lifeCycle": {
        "en": "Lays pinkish-yellow eggs on leaf sheaths. Larvae feed for 20-25 days inside pseudostem. Pupates inside stem tunnel.",
        "kn": "ಎಲೆಯ ಕವಲುಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ದಿಂಡಿನ ಒಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (July - October) in monsoon season.",
        "kn": "ಮಳೆಗಾಲದ ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "July to October",
        "kn": "ಜುಲೈ ನಿಂದ ಅಕ್ಟೋಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Flubendiamide 39.35% SC @ 0.3 ml/L or Quinalphos 25% EC @ 2 ml/L.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಫ್ಲೂಬೆಂಡಿಯಾಮೈಡ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune and destroy yellowing withered pseudostems with larvae inside.",
          "kn": "ಒಣಗಿದ ಸುಳಿಗಳನ್ನು ಕೊರೆತ ಹುಳು ಸಹಿತ ಕತ್ತರಿಸಿ ನಾಶಮಾಡಿ."
        },
        "mechanical": {
          "en": "Light traps @ 1/acre to monitor adult moth activity.",
          "kn": "ಬೆಳಕಿನ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis @ 2 g/L or 5% NSKE at 21-day intervals from July to October.",
          "kn": "ಬಿಟಿ ಅಥವಾ ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 30,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Spray at first sign of pinhole boring in pseudostem.",
          "frequency": "Monthly from July to October"
        }
      ],
      "preventionMeasures": [
        "Regular tracing of dead hearts",
        "Crop rotation with non-host crops"
      ],
      "references": [
        "ICAR-IISR Kozhikode",
        "UAS Dharwad Package of Practices"
      ],
      "cropId": "turmeric",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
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
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target whorls and leaf axils thoroughly.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TURMERIC)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Conogethes punctiferalis epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Package of Practices",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (TURMERIC)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Conogethes punctiferalis epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "turmeric_rhizome_rot",
      "name": {
        "en": "Turmeric Rhizome Rot / Soft Rot",
        "kn": "ಅರಿಶಿನ ಗೆಡ್ಡೆ ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Soil-borne Oomycete Rot",
      "scientificName": "Pythium aphanidermatum",
      "affectedParts": {
        "en": "Collar region, underground seed rhizomes and fingers",
        "kn": "ಬುಡ ಮತ್ತು ಅರಿಶಿನದ ಕೊಂಬುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "maturity"
      ],
      "symptoms": {
        "en": "Collar region becomes soft and water-soaked; leaves turn yellow starting from lower leaves upwards, droop and dry along margins; pseudostem easily pulls out from rhizome; rhizomes decay into a soft rotten watery mass with foul odour.",
        "kn": "ಬುಡದ ಭಾಗ ಮೆತ್ತಗಾಗಿ ಕೊಳೆಯುತ್ತದೆ; ಎಲೆಗಳು ಕೆಳಗಿನಿಂದ ಹಳದಿಯಾಗಿ ಒಣಗುತ್ತವೆ; ಗಿಡವನ್ನು ಎಳೆದರೆ ಸುಲಭವಾಗಿ ಕಿತ್ತುಬರುತ್ತದೆ; ಒಳಗಿನ ಅರಿಶಿನ ಕೊಂಬುಗಳು ನೀರಾಗಿ ಕೊಳೆತು ದುರ್ವಾಸನೆ ಬೀರುತ್ತವೆ."
      },
      "identification": {
        "en": "Decayed water-soaked rhizomes emitting foul smell; pseudostem detaches effortlessly.",
        "kn": "ಕೊಂಬುಗಳು ಕೊಳೆತು ವಾಸನೆ ಬರುವುದು ಮತ್ತು ದಿಂಡು ಸುಲಭವಾಗಿ ಕಿತ್ತುಬರುವುದು."
      },
      "lifeCycle": {
        "en": "Survives as oospores in seed rhizomes and soil. Spread through irrigation water and rain splash.",
        "kn": "ಬೀಜದ ಕೊಂಬುಗಳಲ್ಲಿ ಮತ್ತು ಮಣ್ಣಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಹರಿಯುವ ನೀರಿನಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Waterlogged heavy soil, continuous heavy rain, poor drainage, 25-30°C.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ನಿರಂತರ ಧಾರಾಕಾರ ಮಳೆ."
      },
      "season": {
        "en": "July to September",
        "kn": "ಜುಲೈ ನಿಂದ ಸೆಪ್ಟೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Drench affected clumps and surrounding healthy beds with Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L or Copper Oxychloride @ 3 g/L; provide drainage.",
        "kn": "ಮೆಟಲಾಕ್ಸಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ದ್ರಾವಣದಿಂದ ಮಣ್ಣನ್ನು ನೆನೆಸಿ ಬುಡ ತೊಳೆಸಿ; ನೀರು ಬಸಿದುಹೋಗುವಂತೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Strict seed rhizome selection; provide deep drainage channels between raised beds; crop rotation.",
          "kn": "ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಬೀಜದ ಕೊಂಬುಗಳನ್ನು ಬಳಸಿ; ಎತ್ತರಿಸಿದ ಮಡಿಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ ಬಸಿಗಾಲುವೆಗಳನ್ನು ನಿರ್ಮಿಸಿ."
        },
        "mechanical": {
          "en": "Uproot and burn diseased clumps immediately with surrounding soil.",
          "kn": "ರೋಗಪೀಡಿತ ಗಿಡಗಳನ್ನು ಮಣ್ಣು ಸಹಿತ ಕಿತ್ತು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Treat seed rhizomes with Trichoderma harzianum @ 10 g/kg; apply Trichoderma enriched FYM (1 kg/100 kg FYM) to beds.",
          "kn": "ನಾಟಿಗೆ ಮುನ್ನ ಟ್ರೈಕೋಡರ್ಮಾದಿಂದ ಬೀಜೋಪಚಾರ ಮಾಡಿ ಮತ್ತು ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರದ ಜೊತೆ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "tradeName": "Ridomil Gold MZ",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "Drench 2-3 L per square meter bed",
          "phi": 40,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Trichoderma harzianum Bed Drenching",
          "dosage": "10 g/L",
          "preparation": "Mix fresh bio-agent in water and drench raised beds.",
          "frequency": "At planting and at 45 & 90 DAP"
        }
      ],
      "preventionMeasures": [
        "Seed rhizome treatment before storage and before planting with Metalaxyl @ 3 g/L for 30 minutes",
        "Never cultivate in waterlogging flat lands without raised beds"
      ],
      "references": [
        "ICAR-IISR Kozhikode",
        "UAS Dharwad POP"
      ],
      "cropId": "turmeric",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Ridomil Gold MZ"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "40 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Drench at first appearance of yellowing and repeat after 20 days.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (TURMERIC)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Pythium aphanidermatum epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (TURMERIC)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Pythium aphanidermatum epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "ginger": [
    {
      "id": "ginger_rhizome_rot",
      "name": {
        "en": "Ginger Soft Rot / Rhizome Rot",
        "kn": "ಶುಂಠಿ ಗೆಡ್ಡೆ ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Soil-borne Oomycete Rot",
      "scientificName": "Pythium myriotylum / P. aphanidermatum",
      "affectedParts": {
        "en": "Basal pseudostem, rhizome seed bits and daughter rhizomes",
        "kn": "ಶುಂಠಿಯ ಬುಡ ಮತ್ತು ಗೆಡ್ಡೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "maturity"
      ],
      "symptoms": {
        "en": "Translucent water-soaking at collar of pseudostem; progressive yellowing of leaves from margins inward; pseudostem easily pulls away from rhizome; underground rhizomes become soft, water-soaked pulpy mass with foul smell.",
        "kn": "ಬುಡದ ಕಾಂಡ ನೀರಿನಂತಾಗಿ ಕೊಳೆಯುತ್ತದೆ; ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಒಣಗುತ್ತವೆ; ಗಿಡ ಸುಲಭವಾಗಿ ಕೈಗೆ ಬರುತ್ತದೆ; ಒಳಗಿನ ಶುಂಠಿ ಗೆಡ್ಡೆ ಕೊಳೆತು ನೀರಾಗಿ ದುರ್ವಾಸನೆ ಬೀರುತ್ತದೆ."
      },
      "identification": {
        "en": "Collar rot with foul-smelling putrefied rhizomes.",
        "kn": "ಬುಡ ಕೊಳೆತು ದುರ್ವಾಸನೆ ಬೀರುವ ಶುಂಠಿ ಗೆಡ್ಡೆ."
      },
      "lifeCycle": {
        "en": "Soil-borne and seed-borne oospores survive years in soil.",
        "kn": "ಮಣ್ಣಿನಲ್ಲಿ ಮತ್ತು ಬೀಜದ ಗೆಡ್ಡೆಯಲ್ಲಿ ಹಲವು ವರ್ಷ ಉಳಿಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Continuous monsoon rainfall and poorly drained beds.",
        "kn": "ಮಳೆಗಾಲದ ನಿರಂತರ ತೇವಾಂಶ ಮತ್ತು ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು."
      },
      "season": {
        "en": "June to August",
        "kn": "ಜೂನ್ ನಿಂದ ಆಗಸ್ಟ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Drench beds with Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L or Bordeaux Mixture 1%; improve drainage immediately.",
        "kn": "ಮೆಟಲಾಕ್ಸಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಬೋರ್ಡೋ ಮಿಶ್ರಣದಿಂದ ಬುಡ ನೆನೆಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant on 30 cm raised beds with drainage trenches; select healthy seed rhizomes.",
          "kn": "೩೦ ಸೆಂ.ಮೀ ಎತ್ತರಿಸಿದ ಮಡಿಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Rogue out affected clumps and treat spot with lime.",
          "kn": "ರೋಗಪೀಡಿತ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ಆ ಜಾಗಕ್ಕೆ ಸುಣ್ಣ ಹಾಕಿ."
        },
        "biological": {
          "en": "Treat seed with Trichoderma harzianum @ 10 g/kg and apply enriched compost.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ದ್ರಾವಣದಲ್ಲಿ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "tradeName": "Ridomil Gold MZ",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "Drenching 3 L/m2",
          "phi": 40,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Trichoderma enriched FYM",
          "dosage": "500 g/m2 bed",
          "preparation": "Incorporate into raised beds at planting.",
          "frequency": "At planting & 60 DAP"
        }
      ],
      "preventionMeasures": [
        "Seed treatment with Metalaxyl @ 3 g/L for 30 min",
        "Plant on raised beds only"
      ],
      "references": [
        "ICAR-IISR Kozhikode",
        "UAS Bengaluru"
      ],
      "cropId": "ginger",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Metalaxyl 8% + Mancozeb 64% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Ridomil Gold MZ"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "40 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Apply preventively at monsoon onset.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (GINGER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Pythium myriotylum / P. aphanidermatum epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (GINGER)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Pythium myriotylum / P. aphanidermatum epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "ginger_shoot_borer",
      "cropId": "ginger",
      "name": {
        "en": "Ginger Shoot Borer",
        "kn": "ಶುಂಠಿ ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Lepidopteran Shoot Borer",
      "scientificName": "Conogethes punctiferalis",
      "affectedParts": {
        "en": "Pseudostems (shoots)",
        "kn": "ಶುಂಠಿ ಕಾಂಡ (ಸುಳಿ)"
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
        "en": "Yellowing and drying of central shoot (\"dead heart\"); borehole on pseudostem oozing wet frass.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಹಳದಿಯಾಗಿ ಒಣಗುತ್ತದೆ; ಕಾಂಡದ ಮೇಲಿರುವ ರಂಧ್ರದಿಂದ ಹುಳು ಹಿಕ್ಕೆ ಹೊರಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Borehole with extruded frass on ginger pseudostem + dead heart.",
        "kn": "ಕಾಂಡದ ರಂಧ್ರದಿಂದ ಹಿಕ್ಕೆ ಹೊರಬರುವುದು."
      },
      "lifeCycle": {
        "en": "Moth lays eggs on leaves; pinkish-brown spotted caterpillar bores into stem.",
        "kn": "ಗುಲಾಬಿ-ಕಂದು ಹುಳು ಕಾಂಡ ಕೊರೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "July-October rainy period.",
        "kn": "ಜುಲೈ-ಅಕ್ಟೋಬರ್ ಮಳೆಗಾಲ."
      },
      "likelyCauses": {
        "en": "July-October rainy period.",
        "kn": "ಜುಲೈ-ಅಕ್ಟೋಬರ್ ಮಳೆಗಾಲ."
      },
      "damageCharacteristics": {
        "en": "Yellowing and drying of central shoot (\"dead heart\"); borehole on pseudostem oozing wet frass.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಹಳದಿಯಾಗಿ ಒಣಗುತ್ತದೆ; ಕಾಂಡದ ಮೇಲಿರುವ ರಂಧ್ರದಿಂದ ಹುಳು ಹಿಕ್ಕೆ ಹೊರಬರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Cut and burn dead-heart shoots along with larvae inside.",
        "kn": "ಸುಳಿ ಒಣಗಿದ ಕಾಂಡವನ್ನು ಹುಳುವಿನ ಸಮೇತ ಕತ್ತರಿಸಿ ಸುಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Mulching and balanced nutrition; avoid water stress.",
          "kn": "ಮಲ್ಚಿಂಗ್ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಣೆ."
        },
        "mechanical": {
          "en": "Install light traps @ 1/acre for adult moths.",
          "kn": "ಎಕರೆಗೆ 1 ಬೆಳಕಿನ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE or Neem oil 3 ml/L at 21-day intervals during peak season.",
          "kn": "ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Conogethes punctiferalis diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "black_pepper": [
    {
      "id": "black_pepper_quick_wilt",
      "name": {
        "en": "Quick Wilt / Foot Rot of Black Pepper",
        "kn": "ಕಾಳುಮೆಣಸಿನ ಶೀಘ್ರ ಸೊರಗು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Vascular Rot",
      "scientificName": "Phytophthora capsici",
      "affectedParts": {
        "en": "Leaves, tender branches, spikes, collar region, roots",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ, ಸರಗಳು, ಬುಡ ಮತ್ತು ಬೇರುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Dark purplish-black spots with fimbriate (feathered) margins on leaves; sudden wilting and dropping of entire foliage within 10-14 days leaving bare vines; collar region turns dark brown with rotting bark; vines collapse rapidly (quick wilt).",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಬಣ್ಣದ ಗರಿಗಳಂತಹ ಅಂಚುಳ್ಳ ಚುಕ್ಕೆಗಳು; ಕೇವಲ ೧೦-೧೫ ದಿನಗಳಲ್ಲಿ ಇಡೀ ಬಳ್ಳಿಯ ಎಲೆಗಳು ಉದುರಿ ಬರಿಯ ಕಡ್ಡಿಗಳು ಉಳಿಯುತ್ತವೆ; ಬುಡವು ಕೊಳೆತು ಬಳ್ಳಿ ಹಠಾತ್ತನೆ ಒಣಗಿ ಸಾಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Fimbriate leaf lesions; dark sunken collar canker; sudden catastrophic defoliation.",
        "kn": "ಗರಿಗಳಂತಹ ಅಂಚಿನ ಕಪ್ಪು ಎಲೆ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಠಾತ್ ಎಲೆ ಉದುರುವಿಕೆ."
      },
      "lifeCycle": {
        "en": "Survives as oospores in root debris and soil. Splashing rain transmits zoospores rapidly up support standards.",
        "kn": "ಮಣ್ಣಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆಯ ಹನಿಗಳಿಂದ ಬಳ್ಳಿಗೆ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Heavy continuous southwest monsoon rains (July - August), soil saturation, 22-26°C.",
        "kn": "ಧಾರಾಕಾರ ಮಳೆ ಮತ್ತು ಮಣ್ಣಿನಲ್ಲಿ ಅತಿಯಾದ ತೇವಾಂಶ."
      },
      "season": {
        "en": "South-West Monsoon (June - September)",
        "kn": "ಮುಂಗಾರು ಮಳೆಗಾಲ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray 1% Bordeaux Mixture on vine canopy and drench vine basin with Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L (5-10 L per vine) or Potassium Phosphonate 40% @ 3 ml/L.",
        "kn": "ಬಳ್ಳಿಗೆ ೧% ಬೋರ್ಡೋ ಮಿಶ್ರಣ ಸಿಂಪಡಿಸಿ ಮತ್ತು ಬುಡಕ್ಕೆ ಮೆಟಲಾಕ್ಸಿಲ್ ಅಥವಾ ಪೊಟ್ಯಾಸಿಯಮ್ ಫಾಸ್ಫೋನೇಟ್ ದ್ರಾವಣ ಸುರಿಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Ensure clean drainage in plantation; prune lower branches touching ground up to 50 cm; tie up runners.",
          "kn": "ನೆಲಕ್ಕೆ ತಾಗುವ ಕೆಳಗಿನ ಬಳ್ಳಿಗಳನ್ನು ೫೦ ಸೆಂ.ಮೀ ಎತ್ತರಕ್ಕೆ ಕತ್ತರಿಸಿ; ಬಸಿಗಾಲುವೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Uproot and burn dead wilted vines with root mass.",
          "kn": "ಸತ್ತ ಬಳ್ಳಿಗಳನ್ನು ಬೇರು ಸಹಿತ ಕಿತ್ತು ಸುಟ್ಟುಹಾಕಿ."
        },
        "biological": {
          "en": "Apply Trichoderma harzianum @ 50 g/vine mixed with 5 kg neem-enriched compost in May-June.",
          "kn": "ಮೇ-ಜೂನ್ ನಲ್ಲಿ ಟ್ರೈಕೋಡರ್ಮಾ ಮಿಶ್ರಿತ ಬೇವಿನ ಗೊಬ್ಬರವನ್ನು ಬುಡಕ್ಕೆ ಹಾಕಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Potassium Phosphonate (Akomin)",
          "tradeName": "Akomin 40%",
          "dosage": "3.0",
          "unit": "ml/L",
          "waterVolume": "5 L drench + foliar spray per vine",
          "phi": 30,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        },
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "tradeName": "Fresh 1% Bordeaux",
          "dosage": "10",
          "unit": "g/L",
          "waterVolume": "Canopy spray",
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
          "name": "Trichoderma harzianum + Neem Cake Application",
          "dosage": "50 g Trichoderma + 1 kg Neem cake per vine",
          "preparation": "Apply to basin soil before monsoon showers.",
          "frequency": "Twice a year (May and September)"
        }
      ],
      "preventionMeasures": [
        "Two mandatory preventive rounds: pre-monsoon (May/June) and mid-monsoon (August)",
        "Clear runners hanging within 50 cm of ground level"
      ],
      "references": [
        "ICAR-IISR Kozhikode Black Pepper Package",
        "UAS Shivamogga"
      ],
      "cropId": "black_pepper",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Potassium Phosphonate (Akomin)",
          "formulation": "EC",
          "exampleBrands": [
            "Akomin 40%"
          ],
          "dosagePerLitre": "3.0 ml/L",
          "dosagePerAcre": "600 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Apply twice: pre-monsoon (May-June) and post-monsoon (August-September).",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        },
        {
          "activeIngredient": "Bordeaux Mixture 1%",
          "formulation": "EC",
          "exampleBrands": [
            "Fresh 1% Bordeaux"
          ],
          "dosagePerLitre": "10 g/L",
          "dosagePerAcre": "2000 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Protective foliage coating.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode Black Pepper Package",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (BLACK_PEPPER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora capsici epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Shivamogga",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (BLACK_PEPPER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora capsici epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "black_pepper_pollu_beetle",
      "cropId": "black_pepper",
      "name": {
        "en": "Black Pepper Pollu Beetle",
        "kn": "ಕಾಳುಮೆಣಸು ಪೊಲ್ಲು ಜೀರುಂಡೆ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Coleopteran Berry Borer",
      "scientificName": "Lanka ramakrishnai (Longitarsus nigripennis)",
      "affectedParts": {
        "en": "Spikes, tender berries and leaves",
        "kn": "ಮೆಣಸಿನ ಕಾಯಿ ಮತ್ತು ಎಲೆಗಳು"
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
        "en": "Grubs bore into developing berries making them hollow (\"pollu\" = empty), turning black and crumbling; adults scrape tender leaves.",
        "kn": "ಮರಿಹುಳುಗಳು ಮೆಣಸಿನ ಕಾಯಿಯನ್ನು ಕೊರೆದು ಒಳಗಿನ ತಿರುಳನ್ನು ತಿನ್ನುತ್ತವೆ; ಕಾಯಿ ಟೊಳ್ಳಾಗಿ (ಪೊಲ್ಲು) ಕಪ್ಪಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Hollow blackened berries with circular exit holes on pepper spikes.",
        "kn": "ರಂಧ್ರವಿರುವ ಟೊಳ್ಳಾದ ಕಪ್ಪು ಮೆಣಸಿನ ಕಾಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs laid in tender berries; grubs feed inside and pupate in soil.",
        "kn": "ಎಳೆಯ ಕಾಯಿಯಲ್ಲಿ ಮೊಟ್ಟೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ."
      },
      "favourableConditions": {
        "en": "Shaded humid gardens during July-November berry development.",
        "kn": "ನೆರಳು ಮತ್ತು ಆರ್ದ್ರ ತೋಟ."
      },
      "likelyCauses": {
        "en": "Shaded humid gardens during July-November berry development.",
        "kn": "ನೆರಳು ಮತ್ತು ಆರ್ದ್ರ ತೋಟ."
      },
      "damageCharacteristics": {
        "en": "Grubs bore into developing berries making them hollow (\"pollu\" = empty), turning black and crumbling; adults scrape tender leaves.",
        "kn": "ಮರಿಹುಳುಗಳು ಮೆಣಸಿನ ಕಾಯಿಯನ್ನು ಕೊರೆದು ಒಳಗಿನ ತಿರುಳನ್ನು ತಿನ್ನುತ್ತವೆ; ಕಾಯಿ ಟೊಳ್ಳಾಗಿ (ಪೊಲ್ಲು) ಕಪ್ಪಾಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Regulate excessive shade on standards and rake soil around vine bases.",
        "kn": "ಹೆಚ್ಚುವರಿ ನೆರಳು ಕತ್ತರಿಸಿ ಬುಡದ ಮಣ್ಣನ್ನು ಕೆದಕಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Shade regulation (50% light) reduces beetle density significantly.",
          "kn": "ಶೇ.50 ಬೆಳಕು ಬೀಳುವಂತೆ ನೆರಳು ನಿಯಂತ್ರಿಸಿ."
        },
        "mechanical": {
          "en": "Collect and destroy hollow fallen berries.",
          "kn": "ಉದುರಿದ ಟೊಳ್ಳು ಕಾಳುಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE or NeemGold @ 5 ml/L during berry setting (July & September).",
          "kn": "ಜುಲೈ-ಸೆಪ್ಟೆಂಬರ್‌ನಲ್ಲಿ ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Lanka ramakrishnai (Longitarsus nigripennis) diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cardamom": [
    {
      "id": "cardamom_thrips",
      "name": {
        "en": "Cardamom Thrips",
        "kn": "ಏಲಕ್ಕಿ ನುಸಿ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking & Capsule Scab Pest",
      "scientificName": "Sciothrips cardamomi",
      "affectedParts": {
        "en": "Panicles, flowers, vegetative shoots and capsules",
        "kn": "ಸರಗಳು, ಹೂವು ಮತ್ತು ಏಲಕ್ಕಿ ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Lacerates tissues on panicles and young capsules; flower shedding; infested capsules show circular or longitudinal corky encrustations/scabs (scabby capsules) that reduce aroma, appearance and market value.",
        "kn": "ಸರಗಳು ಮತ್ತು ಎಳೆಯ ಕಾಯಿಗಳಿಂದ ರಸ ಹೀರುತ್ತದೆ; ಕಾಯಿಗಳ ಮೇಲೆ ಒರಟಾದ ಕಾರ್ಕಿನಂತಹ ಕಜ್ಜಿ ಮೂಡುತ್ತದೆ; ಮಾರುಕಟ್ಟೆ ಮೌಲ್ಯ ಸಂಪೂರ್ಣ ಕುಸಿಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Minute (1.2-1.5 mm) greyish-brown to dark brown slender insects hiding inside leaf sheaths and floral bracts.",
        "kn": "ಎಲೆ ಮತ್ತು ಹೂವಿನ ಕವಲುಗಳಲ್ಲಿ ಅಡಗಿರುವ ಸಣ್ಣ ಕಂದು ಬಣ್ಣದ ನುಸಿ ಕೀಟಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs inserted into floral tissues and leaf sheaths. Nymphal stages 20-25 days. Pupates in soil/debris.",
        "kn": "ಹೂವಿನ ಕವಲುಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Dry warm weather and summer months (February to May).",
        "kn": "ಬೇಸಿಗೆಯ ಒಣ ಹವೆ."
      },
      "season": {
        "en": "February to May (peaks in summer)",
        "kn": "ಫೆಬ್ರವರಿಯಿಂದ ಮೇ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Spinetoram 11.7% SC @ 0.8 ml/L or Fipronil 5% SC @ 1.5 ml/L or Quinalphos 25% EC @ 2 ml/L into leaf sheaths and panicles.",
        "kn": "ಸ್ಪಿನೆಟೋರಮ್ ಅಥವಾ ಫಿಪ್ರೋನಿಲ್ ಕೀಟನಾಶಕವನ್ನು ಸರಗಳು ಮತ್ತು ಎಲೆಯ ಕವಲುಗಳಿಗೆ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Trashing (removal of dried leaves and pseudostems) in January-February destroys thrips sheltering in sheaths.",
          "kn": "ಜನವರಿ-ಫೆಬ್ರವರಿಯಲ್ಲಿ ಒಣಗಿದ ಎಲೆ ಮತ್ತು ಕಸವನ್ನು ತೆಗೆದು ಸ್ವಚ್ಛಗೊಳಿಸಿ."
        },
        "mechanical": {
          "en": "Panicle cleaning to remove dried bracts.",
          "kn": "ಸರಗಳಲ್ಲಿರುವ ಒಣ ಹೂವಿನ ಸಿಪ್ಪೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Verticillium lecanii @ 5 g/L during humid evenings.",
          "kn": "ವರ್ಟಿಸಿಲಿಯಮ್ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Spinetoram 11.7% SC",
          "tradeName": "Delegate",
          "dosage": "0.8",
          "unit": "ml/L",
          "waterVolume": "Panicle and clump spray (1-2 L per clump)",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Direct spray at panicles at 30-day intervals in summer.",
          "frequency": "Monthly in dry season"
        }
      ],
      "preventionMeasures": [
        "Regular trashing in January-February reduces thrips by 50%",
        "Maintain adequate overhead shade"
      ],
      "references": [
        "ICAR-IISR Cardamom Research Centre Appangala",
        "Spices Board"
      ],
      "cropId": "cardamom",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Spinetoram 11.7% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Delegate"
          ],
          "dosagePerLitre": "0.8 ml/L",
          "dosagePerAcre": "160 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Target lower panicles at ground level.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Cardamom Research Centre Appangala",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CARDAMOM)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Sciothrips cardamomi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Spices Board",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CARDAMOM)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Sciothrips cardamomi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cardamom_azhukal_rot",
      "cropId": "cardamom",
      "name": {
        "en": "Cardamom Azhukal (Capsule & Clump Rot)",
        "kn": "ಏಲಕ್ಕಿ ಅಜುಕಲ್ (ಕಾಯಿ ಮತ್ತು ಬುಡ ಕೊಳೆ ರೋಗ)"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Capsule Rot",
      "scientificName": "Phytophthora meadii",
      "affectedParts": {
        "en": "Capsules, panicles, leaves and rhizomes",
        "kn": "ಕಾಯಿಗಳು, ಗೊಂಚಲು ಮತ್ತು ಗೆಡ್ಡೆ"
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
        "en": "Water-soaked lesions on young capsules and leaves covered with white mycelial growth; rotting capsules emit foul smell and drop.",
        "kn": "ಎಳೆಯ ಏಲಕ್ಕಿ ಕಾಯಿಗಳ ಮೇಲೆ ನೀರಿನ ಕಲೆಗಳು ಮತ್ತು ಬಿಳಿ ಬೂಷ್ಟು ಕಾಣಿಸಿ ಕೊಳೆತು ಉದುರುತ್ತವೆ."
      },
      "identification": {
        "en": "Foul-smelling wet rot of capsules/leaves during heavy monsoon.",
        "kn": "ಮಳೆಯಲ್ಲಿ ದುರ್ವಾಸನೆಯೊಂದಿಗೆ ಕಾಯಿ ಕೊಳೆತ."
      },
      "lifeCycle": {
        "en": "Soil-borne chlamydospores splash onto panicles in heavy rain.",
        "kn": "ಮಣ್ಣಿನಿಂದ ಮಳೆ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Heavy continuous southwest monsoon and dense shade.",
        "kn": "ಭಾರಿ ಮುಂಗಾರು ಮಳೆ ಮತ್ತು ದಟ್ಟ ನೆರಳು."
      },
      "likelyCauses": {
        "en": "Heavy continuous southwest monsoon and dense shade.",
        "kn": "ಭಾರಿ ಮುಂಗಾರು ಮಳೆ ಮತ್ತು ದಟ್ಟ ನೆರಳು."
      },
      "damageCharacteristics": {
        "en": "Water-soaked lesions on young capsules and leaves covered with white mycelial growth; rotting capsules emit foul smell and drop.",
        "kn": "ಎಳೆಯ ಏಲಕ್ಕಿ ಕಾಯಿಗಳ ಮೇಲೆ ನೀರಿನ ಕಲೆಗಳು ಮತ್ತು ಬಿಳಿ ಬೂಷ್ಟು ಕಾಣಿಸಿ ಕೊಳೆತು ಉದುರುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove rotting capsules/panicles and improve garden drainage.",
        "kn": "ಕೊಳೆತ ಕಾಯಿಗಳನ್ನು ತೆಗೆದು ನೀರು ಬಸಿದುಹೋಗುವಂತೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Regulate shade (40-50% filtered light) before monsoon; trash mulching.",
          "kn": "ಮುಂಗಾರಿಗೆ ಮುನ್ನ ನೆರಳು ನಿಯಂತ್ರಣ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Clean trashing and removal of dead pseudostems.",
          "kn": "ಒಣಗಿದ ಕಸ ಮತ್ತು ಕಾಂಡಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Apply Trichoderma harzianum @ 1 kg mixed with 100 kg compost around clumps.",
          "kn": "ಬುಡದ ಸುತ್ತ ಟ್ರೈಕೋಡರ್ಮಾ ಮಿಶ್ರಿತ ಗೊಬ್ಬರ ನೀಡಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Phytophthora meadii diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "coriander": [
    {
      "id": "coriander_powdery_mildew",
      "name": {
        "en": "Coriander Powdery Mildew",
        "kn": "ಕೊತ್ತಂಬರಿ ಬೂದಿ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Mildew",
      "scientificName": "Erysiphe polygoni",
      "affectedParts": {
        "en": "Leaves, stems, umbels, developing seeds",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ, ಹೂಗೊಂಚಲು ಮತ್ತು ಬೀಜಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "White powdery patches appear on tender leaves and stems; rapidly spreads covering entire foliage and umbels; umbels dry up, flowers fail to set seeds or seeds remain small, shriveled and blackened.",
        "kn": "ಎಲೆ ಮತ್ತು ಕಾಂಡದ ಮೇಲೆ ಬಿಳಿ ಬೂದಿಯಂತಹ ಪುಡಿ ಮೂಡುತ್ತದೆ; ಇಡೀ ಗಿಡವನ್ನು ಆವರಿಸಿ ಹೂವುಗಳು ಒಣಗುತ್ತವೆ; ಕಾಳುಗಳು ಜಳ್ಳಾಗಿ ಕಪ್ಪಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Fluffy white powdery coating over all green parts.",
        "kn": "ಗಿಡದ ಮೇಲೆ ಬಿಳಿ ಬೂದಿಯ ಲೇಪನ."
      },
      "lifeCycle": {
        "en": "Airborne conidia infect in dry warm days with cool nights. Cleistothecia survive in seed debris.",
        "kn": "ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ; ಒಣ ಹವೆಯಲ್ಲಿ ತೀವ್ರಗೊಳ್ಳುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool nights and warm dry days (December - February).",
        "kn": "ಚಳಿಗಾಲದ ತಂಪು ರಾತ್ರಿ ಮತ್ತು ಒಣ ಹಗಲು."
      },
      "season": {
        "en": "Rabi season",
        "kn": "ಹಿಂಗಾರು ಹಂಗಾಮು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Wettable Sulfur 80% WP @ 2.5 g/L or Hexaconazole 5% EC @ 1 ml/L or Propiconazole 25% EC @ 1 ml/L.",
        "kn": "ಕರಗುವ ಗಂಧಕ (ಸಲ್ಫರ್) ಅಥವಾ ಹೆಕ್ಸಾಕೊನಜೋಲ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Early sowing in October escapes peak mildew infection; avoid excessive nitrogen.",
          "kn": "ಅಕ್ಟೋಬರ್ ನಲ್ಲಿ ಮುಂಚಿತವಾಗಿ ಬಿತ್ತನೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Destroy heavily infected early patches.",
          "kn": "ರೋಗಪೀಡಿತ ಆರಂಭಿಕ ಗಿಡಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Ampelomyces quisqualis or Trichoderma viride @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Wettable Sulfur 80% WP",
          "tradeName": "Sulfex",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Sour Buttermilk Spray",
          "dosage": "50 ml/L",
          "preparation": "Ferment sour buttermilk and spray on foliage.",
          "frequency": "Every 8-10 days"
        }
      ],
      "preventionMeasures": [
        "Early October sowing",
        "Seed treatment with Trichoderma viride @ 10 g/kg"
      ],
      "references": [
        "ICAR-NRCSS Ajmer",
        "UAS Dharwad POP"
      ],
      "cropId": "coriander",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Wettable Sulfur 80% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Sulfex"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Economical contact protective spray.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRCSS Ajmer",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CORIANDER)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Erysiphe polygoni epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (CORIANDER)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Erysiphe polygoni epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "coriander_aphid",
      "cropId": "coriander",
      "name": {
        "en": "Coriander Aphid",
        "kn": "ಕೊತ್ತಂಬರಿ ಹೇನು"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Aphid",
      "scientificName": "Hyadaphis coriandri",
      "affectedParts": {
        "en": "Umbels (flower heads), tender shoots and leaves",
        "kn": "ಹೂಗೊಂಚಲು ಮತ್ತು ಎಳೆಯ ಎಲೆಗಳು"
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
        "en": "Dense colonies of green-yellow aphids suck sap from flower umbels and leaves, causing curling, honeydew secretion, sooty mold, and poor seed set.",
        "kn": "ಹೂಗೊಂಚಲು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ಹಸಿರು-ಹಳದಿ ಹೇನುಗಳು ರಸ ಹೀರಿ ಕಾಳು ಕಟ್ಟುವುದನ್ನು ತಡೆಯುತ್ತವೆ."
      },
      "identification": {
        "en": "Soft-bodied aphid colonies clustered on coriander umbels.",
        "kn": "ಹೂಗೊಂಚಲಿನ ಮೇಲೆ ಹೇನು ಗುಂಪುಗಳು."
      },
      "lifeCycle": {
        "en": "Rapid multiplication during cool dry Rabi mornings.",
        "kn": "ತಂಪಾದ ಹಿಂಗಾರು ಹವೆಯಲ್ಲಿ ವೇಗವಾಗಿ ವೃದ್ಧಿಯಾಗುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cloudy cool weather (15-22°C) during flowering.",
        "kn": "ಹೂವಾಡುವಾಗ ಮೋಡ ಕವಿದ ತಂಪು ಹವೆ."
      },
      "likelyCauses": {
        "en": "Cloudy cool weather (15-22°C) during flowering.",
        "kn": "ಹೂವಾಡುವಾಗ ಮೋಡ ಕವಿದ ತಂಪು ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Dense colonies of green-yellow aphids suck sap from flower umbels and leaves, causing curling, honeydew secretion, sooty mold, and poor seed set.",
        "kn": "ಹೂಗೊಂಚಲು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ಹಸಿರು-ಹಳದಿ ಹೇನುಗಳು ರಸ ಹೀರಿ ಕಾಳು ಕಟ್ಟುವುದನ್ನು ತಡೆಯುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Install yellow sticky traps and spray Neem oil 3 ml/L.",
        "kn": "ಹಳದಿ ಅಂಟು ಬಲೆ ಹಾಕಿ ಮತ್ತು ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Timely sowing (October-November) escapes peak aphid pressure.",
          "kn": "ಸಕಾಲಿಕ ಬಿತ್ತನೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Use yellow sticky traps @ 8/acre.",
          "kn": "ಎಕರೆಗೆ 8 ಹಳದಿ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve Coccinella ladybird beetles and syrphid flies; spray Verticillium lecanii @ 5 g/L.",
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Hyadaphis coriandri diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cumin": [
    {
      "id": "cumin_blight",
      "name": {
        "en": "Cumin Blight",
        "kn": "ಜೀರಿಗೆ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Blight",
      "scientificName": "Alternaria burnsi",
      "affectedParts": {
        "en": "Leaves, stems, flowering umbels, seeds",
        "kn": "ಎಲೆ, ಕಾಂಡ, ಹೂಗೊಂಚಲು ಮತ್ತು ಕಾಳುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Minute dark brown necrotic spots on leaves and stems; spots coalesce rapidly causing whole plant to turn purplish-brown and dry up; umbels turn brown without setting seed or producing shriveled dark seeds.",
        "kn": "ಎಲೆ ಮತ್ತು ಕಾಂಡದ ಮೇಲೆ ಕಂದು ಚುಕ್ಕೆಗಳು ಮೂಡಿ ಗಿಡ ಒಣಗುತ್ತದೆ; ಹೂಗೊಂಚಲು ಕಪ್ಪಾಗಿ ಕಾಳು ಕಟ್ಟುವುದಿಲ್ಲ."
      },
      "identification": {
        "en": "Purplish-brown blighted umbels and stems.",
        "kn": "ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಒಣಗಿದ ಗಿಡ."
      },
      "lifeCycle": {
        "en": "Seed-borne and debris-borne pathogen spread by wind.",
        "kn": "ಬೀಜ ಮತ್ತು ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cloudy, overcast weather with high humidity in January-February.",
        "kn": "ಮೋಡ ಕವಿದ ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "Rabi (January - February)",
        "kn": "ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin 23% SC @ 1 ml/L.",
        "kn": "ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಅಜೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Crop rotation; use disease-free certified seeds.",
          "kn": "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಆರೋಗ್ಯಕರ ಬೀಜ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Deep ploughing after harvest.",
          "kn": "ಬೇಸಿಗೆ ಉಳುಮೆ ಮಾಡಿ."
        },
        "biological": {
          "en": "Seed treatment with Trichoderma viride @ 10 g/kg.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾದಿಂದ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Mancozeb 75% WP",
          "tradeName": "Dithane M-45",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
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
          "name": "Pseudomonas fluorescens 1% WP",
          "dosage": "5 g/L",
          "preparation": "Foliar spray.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Preventive spray before cloudy spells",
        "Seed treatment"
      ],
      "references": [
        "ICAR-NRCSS Ajmer",
        "UAS Dharwad"
      ],
      "cropId": "cumin",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Mancozeb 75% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Dithane M-45"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "20 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Apply preventively at first cloudiness.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRCSS Ajmer",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CUMIN)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Alternaria burnsi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (CUMIN)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Alternaria burnsi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cumin_aphid",
      "cropId": "cumin",
      "name": {
        "en": "Cumin Aphid",
        "kn": "ಜೀರಿಗೆ ಹೇನು"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Aphid",
      "scientificName": "Myzus persicae / Aphis gossypii",
      "affectedParts": {
        "en": "Tender shoots and flower umbels",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮತ್ತು ಹೂಗೊಂಚಲು"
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
        "en": "Aphids colonize tender shoots and umbels, sucking sap and causing yellowing, distortion, and sticky honeydew.",
        "kn": "ಜೀರಿಗೆ ಚಿಗುರು ಮತ್ತು ಹೂಗೊಂಚಲಿನ ಮೇಲೆ ಹೇನುಗಳು ರಸ ಹೀರಿ ಗಿಡ ಹಳದಿಯಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Clusters of green/yellowish aphids on fine feathery cumin umbels.",
        "kn": "ಜೀರಿಗೆ ಹೂಗೊಂಚಲಿನ ಮೇಲೆ ಹೇನುಗಳು."
      },
      "lifeCycle": {
        "en": "Parthenogenetic reproduction in cool Rabi weather.",
        "kn": "ತಂಪು ಹವೆಯಲ್ಲಿ ವೇಗವಾಗಿ ವೃದ್ಧಿ."
      },
      "favourableConditions": {
        "en": "Cool cloudy days.",
        "kn": "ತಂಪಾದ ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Cool cloudy days.",
        "kn": "ತಂಪಾದ ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Aphids colonize tender shoots and umbels, sucking sap and causing yellowing, distortion, and sticky honeydew.",
        "kn": "ಜೀರಿಗೆ ಚಿಗುರು ಮತ್ತು ಹೂಗೊಂಚಲಿನ ಮೇಲೆ ಹೇನುಗಳು ರಸ ಹೀರಿ ಗಿಡ ಹಳದಿಯಾಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Spray 5% NSKE or Neem oil 3 ml/L.",
        "kn": "ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid excessive nitrogen fertilizer.",
          "kn": "ಹೆಚ್ಚು ಯೂರಿಯಾ ಬಳಸಬೇಡಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 8/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಇರಿಸಿ."
        },
        "biological": {
          "en": "Conserve ladybird beetles and lacewings.",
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Myzus persicae / Aphis gossypii diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "fenugreek": [
    {
      "id": "fenugreek_powdery_mildew",
      "name": {
        "en": "Fenugreek Powdery Mildew",
        "kn": "ಮೆಂತ್ಯ ಬೂದಿ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Mildew",
      "scientificName": "Erysiphe polygoni",
      "affectedParts": {
        "en": "Leaves, stems and pods",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "White powdery patches on both leaf surfaces; leaves turn yellow and drop; pods covered with white coating producing shriveled seeds.",
        "kn": "ಎಲೆಯ ಎರಡೂ ಬದಿಯಲ್ಲಿ ಬಿಳಿ ಬೂದಿ ಮೂಡುತ್ತದೆ; ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಉದುರುತ್ತವೆ; ಕಾಯಿಗಳಲ್ಲಿ ಕಾಳು ಸರಿಯಾಗಿ ತುಂಬುವುದಿಲ್ಲ."
      },
      "identification": {
        "en": "White talcum-like coating on foliage.",
        "kn": "ಬಿಳಿ ಪುಡಿಯ ಲೇಪನ."
      },
      "lifeCycle": {
        "en": "Airborne conidia in dry conditions.",
        "kn": "ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry days and cool humid nights.",
        "kn": "ಚಳಿಗಾಲದ ಒಣ ಹವೆ."
      },
      "season": {
        "en": "Rabi",
        "kn": "ಹಿಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Wettable Sulfur 80% WP @ 2.5 g/L or Hexaconazole 5% EC @ 1 ml/L.",
        "kn": "ಕರಗುವ ಗಂಧಕ ಅಥವಾ ಹೆಕ್ಸಾಕೊನಜೋಲ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid late sowing; clean weeding.",
          "kn": "ಸಕಾಲದಲ್ಲಿ ಬಿತ್ತನೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Prune affected parts in small greens plots.",
          "kn": "ರೋಗಪೀಡಿತ ಸೊಪ್ಪನ್ನು ಕತ್ತರಿಸಿ."
        },
        "biological": {
          "en": "Spray Trichoderma viride @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Wettable Sulfur 80% WP",
          "tradeName": "Sulfex",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Sour Buttermilk",
          "dosage": "50 ml/L",
          "preparation": "Spray on leaves.",
          "frequency": "Every 8 days"
        }
      ],
      "preventionMeasures": [
        "Early sowing",
        "Balanced fertilization"
      ],
      "references": [
        "ICAR-NRCSS Ajmer",
        "UAS Dharwad"
      ],
      "cropId": "fenugreek",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Wettable Sulfur 80% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Sulfex"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Do not use sulfur on tender leafy greens meant for immediate harvest.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRCSS Ajmer",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (FENUGREEK)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Erysiphe polygoni epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (FENUGREEK)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Erysiphe polygoni epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "fenugreek_aphid",
      "cropId": "fenugreek",
      "name": {
        "en": "Fenugreek (Methi) Aphid",
        "kn": "ಮೆಂತ್ಯೆ ಹೇನು"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Aphid",
      "scientificName": "Aphis craccivora / Acyrthosiphon pisum",
      "affectedParts": {
        "en": "Tender shoots, leaves and pods",
        "kn": "ಎಳೆಯ ಎಲೆ, ಚಿಗುರು ಮತ್ತು ಕಾಯಿಗಳು"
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
        "en": "Black or green aphid colonies cluster on growing tips and young pods, causing leaf curling and stunted growth.",
        "kn": "ಮೆಂತ್ಯೆ ಚಿಗುರು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು/ಹಸಿರು ಹೇನುಗಳು ಕುಳಿತು ಎಲೆ ಮುದುಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Shiny black/green aphid colonies on growing tips.",
        "kn": "ಚಿಗುರಿನ ಮೇಲೆ ಹೊಳೆಯುವ ಹೇನುಗಳು."
      },
      "lifeCycle": {
        "en": "Rapid reproduction on succulent foliage.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ವೇಗವಾಗಿ ಬೆಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool humid weather.",
        "kn": "ತಂಪಾದ ಆರ್ದ್ರ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Cool humid weather.",
        "kn": "ತಂಪಾದ ಆರ್ದ್ರ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Black or green aphid colonies cluster on growing tips and young pods, causing leaf curling and stunted growth.",
        "kn": "ಮೆಂತ್ಯೆ ಚಿಗುರು ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು/ಹಸಿರು ಹೇನುಗಳು ಕುಳಿತು ಎಲೆ ಮುದುಡುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Spray mild soap-water or Neem oil 3 ml/L (respecting harvesting interval for leafy methi).",
        "kn": "ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ (ಸೊಪ್ಪು ಕೊಯ್ಲು ಅಂತರ ಪಾಲಿಸಿ)."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid dense sowing and excess nitrogen.",
          "kn": "ದಟ್ಟ ಬಿತ್ತನೆ ತಪ್ಪಿಸಿ."
        },
        "mechanical": {
          "en": "Wash off aphids with water spray on small plots.",
          "kn": "ನೀರಿನ ಸಿಂಪಡಣೆಯಿಂದ ಹೇನು ತೊಳೆಯಿರಿ."
        },
        "biological": {
          "en": "Conserve ladybird predators.",
          "kn": "ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Aphis craccivora / Acyrthosiphon pisum diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "clove": [
    {
      "id": "clove_stem_borer",
      "name": {
        "en": "Clove Stem Borer",
        "kn": "ಲವಂಗದ ಕಾಂಡ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Trunk Boring Caterpillar",
      "scientificName": "Sahyadrassus malabaricus",
      "affectedParts": {
        "en": "Main trunk, collar, thick branches",
        "kn": "ಮುಖ್ಯ ಕಾಂಡ ಮತ್ತು ಬುಡ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Larva bores a cylindrical downward tunnel into trunk; entrance hole covered by a broad protective mat of silk, wood chips and frass; tree wilts, shoots dry up, and trunk may snap.",
        "kn": "ಕಾಂಡದೊಳಗೆ ಆಳವಾಗಿ ಸುರಂಗ ಮಾಡಿ ತಿನ್ನುತ್ತದೆ; ರಂಧ್ರದ ಹೊರಭಾಗದಲ್ಲಿ ಮರದ ಪುಡಿ ಮತ್ತು ರೇಷ್ಮೆ ನಾರಿನಿಂದ ಮುಚ್ಚಿರುತ್ತದೆ; ಮರವು ಬಾಡಿ ಒಣಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Large, stout, pale yellow caterpillar with dark brown head. Silk-frass webbing over bore entrance.",
        "kn": "ದೊಡ್ಡ ಬಿಳಿ-ಹಳದಿ ಬಣ್ಣದ ಹುಳು; ರಂಧ್ರದ ಮೇಲೆ ಮರದ ಪುಡಿಯ ಗೂಡು."
      },
      "lifeCycle": {
        "en": "Larval period lasts 9-10 months inside trunk. Pupates in tunnel.",
        "kn": "ಕಾಂಡದೊಳಗೇ ಸುಮಾರು ೧೦ ತಿಂಗಳು ಜೀವಿಸುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High rainfall regions of Western Ghats.",
        "kn": "ಮಲೆನಾಡಿನ ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "May to October",
        "kn": "ಮೇ ನಿಂದ ಅಕ್ಟೋಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Scrape off webbed frass covering hole; inject 5-10 ml of Dichlorvos 76% EC (2 ml/L) or Chlorpyrifos 20% EC into borehole and plug with clay/cotton.",
        "kn": "ರಂಧ್ರದ ಮೇಲಿನ ಗೂಡನ್ನು ಕೆರೆದು ತೆಗೆದು ರಂಧ್ರದೊಳಗೆ ಕೀಟನಾಶಕವನ್ನು ಸಿರಿಂಜ್ ನಿಂದ ಹಾಕಿ ಜೇಡಿಮಣ್ಣಿನಿಂದ ಮುಚ್ಚಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Regular trunk inspection for early frass mats.",
          "kn": "ಮರದ ಕಾಂಡವನ್ನು ನಿಯಮಿತವಾಗಿ ಪರೀಕ್ಷಿಸಿ."
        },
        "mechanical": {
          "en": "Insert flexible wire into tunnel to kill borer larva mechanically.",
          "kn": "ತಂತಿಯನ್ನು ರಂಧ್ರದೊಳಗೆ ತೂರಿಸಿ ಹುಳುವನ್ನು ಕೊಲ್ಲಿ."
        },
        "biological": {
          "en": "Swab boreholes with Beauveria bassiana @ 10 g/L.",
          "kn": "ಬ್ಯೂವೇರಿಯಾ ಜೈವಿಕ ಶಿಲೀಂಧ್ರವನ್ನು ರಂಧ್ರಕ್ಕೆ ಹಾಕಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "tradeName": "Dursban",
          "dosage": "5.0",
          "unit": "ml/L",
          "waterVolume": "Inject 10 ml into each hole",
          "phi": 45,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Kerosene / Neem Oil Injection",
          "dosage": "10 ml pure neem oil + kerosene (1:1)",
          "preparation": "Inject into borehole and seal.",
          "frequency": "Single application per borehole"
        }
      ],
      "preventionMeasures": [
        "Regular checking of tree trunks in Western Ghat plantations",
        "Kill early larvae with wire hook"
      ],
      "references": [
        "ICAR-IISR Kozhikode",
        "Spices Board Clove Guide"
      ],
      "cropId": "clove",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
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
          "dosagePerLitre": "5.0 ml/L",
          "dosagePerAcre": "1000 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "45 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Plug hole with moist clay or cement after injection.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CLOVE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Sahyadrassus malabaricus epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Spices Board Clove Guide",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CLOVE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Sahyadrassus malabaricus epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "clove_leaf_blight",
      "cropId": "clove",
      "name": {
        "en": "Clove Leaf Blight (Cylindrocladium)",
        "kn": "ಲವಂಗ ಎಲೆ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Spot",
      "scientificName": "Cylindrocladium quinqueseptatum",
      "affectedParts": {
        "en": "Leaves and tender shoots",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಎಳೆಯ ಚಿಗುರು"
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
        "en": "Dark brown necrotic spots starting at leaf tips/margins, coalescing to blight entire leaves and causing defoliation in seedlings/trees.",
        "kn": "ಎಲೆ ತುದಿಯಿಂದ ಕಪ್ಪು-ಕಂದು ಕಲೆಗಳು ಆರಂಭವಾಗಿ ಪೂರ್ಣ ಎಲೆ ಒಣಗಿ ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Dark necrotic leaf tip blight with faint white spore mass under humid conditions.",
        "kn": "ಎಲೆ ತುದಿಯಿಂದ ಒಣಗುವ ಕಂದು ಕಲೆ."
      },
      "lifeCycle": {
        "en": "Conidia spread in humid monsoon winds.",
        "kn": "ಮಳೆಗಾಲದ ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High rainfall, heavy shade, and nursery crowding.",
        "kn": "ಹೆಚ್ಚು ಮಳೆ ಮತ್ತು ನರ್ಸರಿ ದಟ್ಟಣೆ."
      },
      "likelyCauses": {
        "en": "High rainfall, heavy shade, and nursery crowding.",
        "kn": "ಹೆಚ್ಚು ಮಳೆ ಮತ್ತು ನರ್ಸರಿ ದಟ್ಟಣೆ."
      },
      "damageCharacteristics": {
        "en": "Dark brown necrotic spots starting at leaf tips/margins, coalescing to blight entire leaves and causing defoliation in seedlings/trees.",
        "kn": "ಎಲೆ ತುದಿಯಿಂದ ಕಪ್ಪು-ಕಂದು ಕಲೆಗಳು ಆರಂಭವಾಗಿ ಪೂರ್ಣ ಎಲೆ ಒಣಗಿ ಉದುರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove blighted leaves and improve ventilation.",
        "kn": "ಒಣಗಿದ ಎಲೆಗಳನ್ನು ತೆಗೆದು ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid overhead watering in nurseries; proper shade regulation.",
          "kn": "ನರ್ಸರಿಯಲ್ಲಿ ಸರಿಯಾದ ನೆರಳು ಮತ್ತು ನೀರಾವರಿ."
        },
        "mechanical": {
          "en": "Collect and destroy fallen blighted leaves.",
          "kn": "ಬಿದ್ದ ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Preventive spray of Pseudomonas fluorescens @ 5 g/L.",
          "kn": "ಸೂಡೋಮೊನಾಸ್ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Cylindrocladium quinqueseptatum diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cinnamon": [
    {
      "id": "cinnamon_leaf_gall_mite",
      "name": {
        "en": "Cinnamon Leaf Gall Mite / Psyllid",
        "kn": "ದಾಲ್ಚಿನ್ನಿ ಎಲೆ ಗಂಟು ರೋಗ / ನುಸಿ"
      },
      "type": "pest",
      "pestCategory": "Gall Forming Pest",
      "scientificName": "Trioza cinnamomi / Eriophyes boisi",
      "affectedParts": {
        "en": "Tender expanding leaves and shoots",
        "kn": "ಚಿಗುರೆಲೆಗಳು ಮತ್ತು ಎಲೆಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "symptoms": {
        "en": "Numerous cone-shaped or circular raised galls on upper surface of leaves; lower surface shows concave depressions housing mites/nymphs; heavily galled leaves curl, dry, turn brittle and drop prematurely.",
        "kn": "ಎಲೆಗಳ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಮೊನಚಾದ ಗುಳ್ಳೆಗಳು (ಗಂಟುಗಳು) ಮೂಡುತ್ತವೆ; ಎಲೆಗಳು ವಿಕಾರಗೊಂಡು ಒಣಗಿ ಉದುರುತ್ತವೆ; ಮರದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Conical pustule-like galls on upper leaf surface.",
        "kn": "ಎಲೆಗಳ ಮೇಲಿನ ಮೊನಚಾದ ಗಂಟುಗಳು."
      },
      "lifeCycle": {
        "en": "Nymphs feed within leaf galls. Multiple overlapping generations.",
        "kn": "ಗಂಟುಗಳ ಒಳಗೇ ಮರಿಗಳು ಬೆಳೆಯುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Flushing flushes in humid warm climates.",
        "kn": "ಹೊಸ ಚಿಗುರು ಮೂಡುವ ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "Monsoon and Post-monsoon",
        "kn": "ಮುಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Prune heavily galled shoots; spray Dimethoate 30% EC @ 1.7 ml/L or Wettable Sulfur 80% WP @ 2.5 g/L.",
        "kn": "ಗಂಟುಗಳಿರುವ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ; ಡೈಮೆಥೋಯೇಟ್ ಅಥವಾ ಕರಗುವ ಗಂಧಕ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune and burn infested shoots during regular coppicing/harvesting.",
          "kn": "ಕಟಾವಿನ ಸಮಯದಲ್ಲಿ ಗಂಟುಳ್ಳ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Hand collection of galled leaves in young plantations.",
          "kn": "ಕೈಯಿಂದ ಗಂಟುಳ್ಳ ಎಲೆಗಳನ್ನು ಕಿತ್ತು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Conserve predatory mites and anthocorid bugs.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ನುಸಿಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Dimethoate 30% EC",
          "tradeName": "Rogor",
          "dosage": "1.7",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 30,
          "safetyNotes": "Cholinesterase-inhibiting organophosphate. Highly toxic by inhalation and skin absorption. Mandatory 48-hour REI. Wear chemical-resistant apron, nitrile gloves, full face shield and gumboots.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Wettable Sulfur 80% WP",
          "dosage": "2.5 g/L",
          "preparation": "Spray at new leaf flush.",
          "frequency": "Twice at 15-day intervals"
        }
      ],
      "preventionMeasures": [
        "Sanitary pruning of galled leaves",
        "Protect new flushes"
      ],
      "references": [
        "ICAR-IISR Kozhikode",
        "Spices Board Cinnamon Guidelines"
      ],
      "cropId": "cinnamon",
      "problemType": "mite",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Dimethoate 30% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Rogor"
          ],
          "dosagePerLitre": "1.7 ml/L",
          "dosagePerAcre": "340 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray or soil drench around root zone",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Cholinesterase-inhibiting organophosphate. Highly toxic by inhalation and skin absorption. Mandatory 48-hour REI. Wear chemical-resistant apron, nitrile gloves, full face shield and gumboots.",
            "kn": "ತೀವ್ರ ವಿಷಕಾರಿ ಆರ್ಗ್ಯಾನೋಫಾಸ್ಫೇಟ್ ಕೀಟನಾಶಕ. ಕಡ್ಡಾಯವಾಗಿ 48 ಗಂಟೆಗಳ ಕಾಲ ಹೊಲ ಪ್ರವೇಶಿಸಬೇಡಿ. ಪೂರ್ಣ ರಕ್ಷಣಾ ಕವಚ ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target new flushing leaves.",
            "kn": "ಶಿಫಾರಸು ಮಾಡಿದ ಪ್ರಮಾಣವನ್ನು ಮೀರಿಸಬೇಡಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CINNAMON)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Trioza cinnamomi / Eriophyes boisi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Spices Board Cinnamon Guidelines",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CINNAMON)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Trioza cinnamomi / Eriophyes boisi epidemiology, symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and safety guidelines in spices and condiments",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cinnamon_leaf_spot",
      "cropId": "cinnamon",
      "name": {
        "en": "Cinnamon Leaf Spot & Die-back",
        "kn": "ದಾಲ್ಚಿನ್ನಿ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Spot",
      "scientificName": "Colletotrichum gloeosporioides",
      "affectedParts": {
        "en": "Young leaves and tender twigs",
        "kn": "ಎಳೆಯ ಎಲೆಗಳು ಮತ್ತು ರೆಂಬೆಗಳು"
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
        "en": "Small dark brown spots on young flush leaves coalescing into large necrotic patches; twigs may die back from tips.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಚುಕ್ಕೆಗಳು ಸೇರಿ ದೊಡ್ಡ ಒಣ ಕಲೆಗಳಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Dark brown necrotic spots on tender cinnamon leaves.",
        "kn": "ಎಳೆಯ ಎಲೆಯಲ್ಲಿ ಕಂದು ಚುಕ್ಕೆ."
      },
      "lifeCycle": {
        "en": "Conidia splashed by rain.",
        "kn": "ಮಳೆಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Monsoon humidity.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "Monsoon humidity.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Small dark brown spots on young flush leaves coalescing into large necrotic patches; twigs may die back from tips.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಚುಕ್ಕೆಗಳು ಸೇರಿ ದೊಡ್ಡ ಒಣ ಕಲೆಗಳಾಗುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune affected twigs and clear weeds.",
        "kn": "ರೋಗಗ್ರಸ್ತ ರೆಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Maintain good spacing and drainage.",
          "kn": "ಸರಿಯಾದ ಅಂತರ ಮತ್ತು ಬಸಿಗಾಲುವೆ ನಿರ್ವಹಿಸಿ."
        },
        "mechanical": {
          "en": "Destroy pruned diseased shoots.",
          "kn": "ಕತ್ತರಿಸಿದ ರೆಂಬೆಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Spray 1% Bordeaux mixture or Pseudomonas fluorescens if severe.",
          "kn": "ಸೂಡೋಮೊನಾಸ್ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Colletotrichum gloeosporioides diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cinnamon_butterfly",
      "cropId": "cinnamon",
      "name": {
        "en": "Cinnamon Butterfly (Leaf Feeder)",
        "kn": "ದಾಲ್ಚಿನ್ನಿ ಚಿಟ್ಟೆ ಹುಳು"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Defoliating Caterpillar",
      "scientificName": "Chilasa clytia",
      "affectedParts": {
        "en": "Tender leaves and shoots",
        "kn": "ಎಳೆಯ ಎಲೆಗಳು"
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
        "en": "Larvae feed voraciously on tender flush leaves leaving behind only midribs.",
        "kn": "ಹುಳುಗಳು ಎಳೆಯ ಎಲೆಗಳನ್ನು ತಿಂದು ಕೇವಲ ಮಧ್ಯ ನರವನ್ನು ಉಳಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Dark brown and yellow/white patterned caterpillars feeding on young cinnamon flush.",
        "kn": "ಎಳೆಯ ಎಲೆ ತಿನ್ನುವ ಕಂದು-ಹಳದಿ ಮಚ್ಚೆಯ ಹುಳು."
      },
      "lifeCycle": {
        "en": "Butterfly lays eggs on tender shoots; pupates on twigs.",
        "kn": "ಎಳೆಯ ಚಿಗುರಿನ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Monsoon flush periods.",
        "kn": "ಮಳೆಗಾಲದ ಹೊಸ ಚಿಗುರು."
      },
      "likelyCauses": {
        "en": "Monsoon flush periods.",
        "kn": "ಮಳೆಗಾಲದ ಹೊಸ ಚಿಗುರು."
      },
      "damageCharacteristics": {
        "en": "Larvae feed voraciously on tender flush leaves leaving behind only midribs.",
        "kn": "ಹುಳುಗಳು ಎಳೆಯ ಎಲೆಗಳನ್ನು ತಿಂದು ಕೇವಲ ಮಧ್ಯ ನರವನ್ನು ಉಳಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Hand-pick caterpillars on young bushes.",
        "kn": "ಹುಳುಗಳನ್ನು ಕೈಯಿಂದ ಆರಿಸಿ ನಾಶಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Encourage predatory birds.",
          "kn": "ಪಕ್ಷಿಗಳಿಗೆ ಆಶ್ರಯ ನೀಡಿ."
        },
        "mechanical": {
          "en": "Collect and destroy larvae and pupae.",
          "kn": "ಹುಳು ಮತ್ತು ಕೋಶಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis (Bt) @ 2 g/L or 5% NSKE.",
          "kn": "ಬಿಟಿ ಅಥವಾ ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IISR Kozhikode / Spices Board"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IISR Kozhikode / Spices Board",
          "documentTitle": "Spices Crop Protection & IPM Compendium",
          "sourceUrl": "https://spices.res.in",
          "supportedFacts": "Chilasa clytia diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ]
};

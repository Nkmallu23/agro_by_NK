// AgroGuide Comprehensive Crop Pests & Diseases Module: fruitsPests
module.exports = {
  "mango": [
    {
      "id": "mango_hopper",
      "name": {
        "en": "Mango Hopper",
        "kn": "ಮಾವಿನ ಜಿಗಿಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Idioscopus clypealis / I. nitidulus",
      "affectedParts": {
        "en": "Inflorescence, flower buds, tender leaves and fruit stalks",
        "kn": "ಹೂಗೊಂಚಲು, ಹೂಮೊಗ್ಗು ಮತ್ತು ಚಿಗುರೆಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Heavy sap withdrawal causes drying and withering of inflorescence florets (blossom blight); premature flower drop and fruit shedding; secretion of honeydew fosters dense black sooty mould covering entire canopy.",
        "kn": "ಹೂಗೊಂಚಲಿನಿಂದ ರಸ ಹೀರುವುದರಿಂದ ಹೂವುಗಳು ಒಣಗಿ ಉದುರುತ್ತವೆ; ಕಾಯಿ ಕಟ್ಟುವುದು ಸಂಪೂರ್ಣ ನಿಲ್ಲುತ್ತದೆ; ಜಿಗಿಹುಳು ಸ್ರವಿಸುವ ಸಿಹಿ ದ್ರವದಿಂದ ಇಡೀ ಮರಕ್ಕೆ ಕಪ್ಪು ಬೂಸ್ಟು (ಸೂಟಿ ಮೋಲ್ಡ್) ಆವರಿಸುತ್ತದೆ."
      },
      "identification": {
        "en": "Small wedge-shaped brownish-grey hoppers with broad heads; nymphs are yellowish-green scurrying sideways.",
        "kn": "ಬೆಣೆಯಾಕಾರದ ಸಣ್ಣ ಕಂದು ಬಣ್ಣದ ಜಿಗಿಹುಳುಗಳು; ಅಡ್ಡಡ್ಡಲಾಗಿ ವೇಗವಾಗಿ ಚಲಿಸುತ್ತವೆ."
      },
      "lifeCycle": {
        "en": "Eggs inserted in floral stalks and leaf midribs. Nymphs feed for 8-10 days. Massive multiplication in spring.",
        "kn": "ಹೂವಿನ ದಂಡಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ವಸಂತ ಋತುವಿನಲ್ಲಿ ಸಂತತಿ ವಿಪರೀತ ಹೆಚ್ಚುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cloudy, overcast weather and high humidity during flowering flush (January-March).",
        "kn": "ಹೂವಾಡುವ ಸಮಯದಲ್ಲಿ ಮೋಡ ಕವಿದ ಹವೆ ಮತ್ತು ತೇವಾಂಶ."
      },
      "season": {
        "en": "Flowering season (January to March)",
        "kn": "ಜನವರಿಯಿಂದ ಮಾರ್ಚ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Thiamethoxam 25% WG @ 0.3 g/L or Imidacloprid 17.8% SL @ 0.3 ml/L or Clothianidin 50% WDG @ 0.2 g/L before full bloom.",
        "kn": "ಹೂವು ಪೂರ್ತಿ ಅರಳುವ ಮುನ್ನ ಥಯಾಮೆಥೋಕ್ಸಾಮ್ ಅಥವಾ ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune overcrowded, dead, and criss-cross branches after harvest to let sunlight into tree center.",
          "kn": "ಕಟಾವಿನ ನಂತರ ಒಳಭಾಗಕ್ಕೆ ಬಿಸಿಲು ಬೀಳುವಂತೆ ಅನಗತ್ಯ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಸವರಿಸಿ."
        },
        "mechanical": {
          "en": "Tree trunk washing with strong jet of water to dislodge nymphs.",
          "kn": "ನೀರಿನ ರಭಸದ ಸಿಂಪರಣೆಯಿಂದ ಮರಿಹುಳುಗಳನ್ನು ತೊಳೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray entomopathogenic fungus Beauveria bassiana @ 5 g/L during off-season.",
          "kn": "ಬ್ಯೂವೇರಿಯಾ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "tradeName": "Actara",
          "dosage": "0.3",
          "unit": "g/L",
          "waterVolume": "10-15 L per mature tree",
          "phi": 15,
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
          "preparation": "Spray at panicle emergence stage.",
          "frequency": "Twice before flower opening"
        }
      ],
      "preventionMeasures": [
        "Canopy pruning in September-October",
        "Preventive spray at panicle emergence"
      ],
      "references": [
        "ICAR-CISH Lucknow",
        "ICAR-IIHR Bengaluru Mango Guidelines"
      ],
      "cropId": "mango",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "formulation": "EC",
          "exampleBrands": [
            "Actara"
          ],
          "dosagePerLitre": "0.3 g/L",
          "dosagePerAcre": "90 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ವಿಷಕಾರಿ; ಹೂ ಬಿಡುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ. ಬೀಜೋಪಚಾರಕ್ಕೆ ಬಳಸಿದರೆ ಸಸಿ ಹಂತದಲ್ಲಿ ಸುರಕ್ಷಿತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
          },
          "cautions": {
            "en": "Avoid spraying during full bloom to safeguard pollinator honeybees and syrphids.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CISH Lucknow",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (MANGO)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Idioscopus clypealis / I. nitidulus diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "ICAR-IIHR Bengaluru Mango Guidelines",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (MANGO)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Idioscopus clypealis / I. nitidulus diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "mango_fruit_fly",
      "name": {
        "en": "Oriental Fruit Fly in Mango",
        "kn": "ಮಾವಿನ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera dorsalis",
      "affectedParts": {
        "en": "Semi-ripe and mature fruits",
        "kn": "ಬಲಿತ ಮತ್ತು ಮಾಗಿದ ಮಾವಿನ ಹಣ್ಣುಗಳು"
      },
      "growthStages": [
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Tiny oviposition pinhole punctures on fruit skin with brown discolored halo; pulp becomes soft, water-soaked, rotting internally with hundreds of wriggling white maggots; premature fruit fall.",
        "kn": "ಹಣ್ಣಿನ ಸಿಪ್ಪೆಯ ಮೇಲೆ ಸೂಜಿಯ ಮೊನೆಯಂತಹ ಚುಕ್ಕೆಗಳು; ಒಳಗಿನ ತಿರುಳು ಕೊಳೆತು ನೂರಾರು ಬಿಳಿ ಹುಳುಗಳು (ಮ್ಯಾಗಟ್ಸ್) ಹಣ್ಣನ್ನು ನಾರುವಂತೆ ಮಾಡುತ್ತವೆ; ಹಣ್ಣುಗಳು ಉದುರುತ್ತವೆ."
      },
      "identification": {
        "en": "Brown fly with yellow markings on thorax and clear wings with dark costal band. Maggots are legless creamy white with black mouth hooks.",
        "kn": "ಪಾರದರ್ಶಕ ರೆಕ್ಕೆಗಳುಳ್ಳ ಕಂದು ನೊಣ; ಕಾಲುಗಳಿಲ್ಲದ ಬಿಳಿ ಬಣ್ಣದ ಕೊರೆಯುವ ಮರಿಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs inserted 2-3 mm beneath skin. Maggots feed for 6-9 days. Pupates in soil 5-10 cm deep.",
        "kn": "ಸಿಪ್ಪೆಯ ಕೆಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid summer weather (April - July).",
        "kn": "ಬೇಸಿಗೆಯ ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Harvest season (April to July)",
        "kn": "ಏಪ್ರಿಲ್ ನಿಂದ ಜುಲೈ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Methyl Eugenol pheromone traps @ 6-8 traps/acre; harvest fruits at physiological maturity (mature green) rather than tree-ripe.",
        "kn": "ಮಿಥೈಲ್ ಯುಜೆನಾಲ್ ಆಕರ್ಷಕ ಬಲೆಗಳನ್ನು ಹಾಕಿ; ಹಣ್ಣು ಮರದ ಮೇಲೆಯೇ ಮಾಗುವ ಮುನ್ನ ಬಲಿತ ಹಸಿರು ಕಾಯಿಯಲ್ಲೇ ಕೊಯ್ಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Harvest mature green fruits; collect and destroy fallen fruits by deep burying in trenches (60 cm).",
          "kn": "ಬಲಿತ ಕಾಯಿಗಳನ್ನೇ ಕೊಯ್ಲು ಮಾಡಿ; ನೆಲಕ್ಕೆ ಬಿದ್ದ ಹಣ್ಣುಗಳನ್ನು ಆಳವಾದ ಗುಂಡಿಯಲ್ಲಿ ಹೂತುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Install Methyl Eugenol wooden block traps @ 8 traps/acre at 5 feet height.",
          "kn": "ಮಿಥೈಲ್ ಯುಜೆನಾಲ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Soil application of Metarhizium anisopliae under tree canopy to kill pupae.",
          "kn": "ಮೆಟಾರೈಜಿಯಮ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರವನ್ನು ಮರದ ಬುಡದ ಮಣ್ಣಿಗೆ ಹಾಕಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bait Spray (Methyl Eugenol 0.1% + Malathion 50% EC 2 ml/L)",
          "tradeName": "Poison Bait Spray",
          "dosage": "Spot spray on tree trunk and lower foliage",
          "unit": "ml/L",
          "waterVolume": "Spot spray 50 L/acre",
          "phi": 7,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Methyl Eugenol Traps",
          "dosage": "6-8 traps/acre",
          "preparation": "Plywood block soaked in Methyl Eugenol + Malathion (6:1) inside perforated bottle.",
          "frequency": "Hang 60 days before fruit harvest"
        }
      ],
      "preventionMeasures": [
        "Fruit bagging with double-layered paper bags at marble stage",
        "Post-harvest hot water treatment at 48°C for 60 min"
      ],
      "references": [
        "ICAR-CISH",
        "ICAR-IIHR Bengaluru"
      ],
      "cropId": "mango",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bait Spray (Methyl Eugenol 0.1% + Malathion 50% EC 2 ml/L)",
          "formulation": "EC",
          "exampleBrands": [
            "Poison Bait Spray"
          ],
          "dosagePerLitre": "Spot spray on tree trunk and lower foliage ml/L",
          "dosagePerAcre": "NaN ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spot application on trunks only; never spray directly on harvestable fruits.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CISH",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (MANGO)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Bactrocera dorsalis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (MANGO)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera dorsalis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "mango_anthracnose",
      "cropId": "mango",
      "name": {
        "en": "Mango Anthracnose",
        "kn": "ಮಾವು ಆಂಥ್ರಾಕ್ನೋಸ್ (ಕಪ್ಪು ಚುಕ್ಕೆ ರೋಗ)"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Blossom & Fruit Spot",
      "scientificName": "Colletotrichum gloeosporioides",
      "affectedParts": {
        "en": "Tender leaves, flower panicles and fruits",
        "kn": "ಎಳೆಯ ಎಲೆ, ಹೂಗೊಂಚಲು ಮತ್ತು ಹಣ್ಣು"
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
        "en": "Dark brown irregular spots on young leaves; blackening and shedding of flower panicles (blossom blight); sunken black spots on ripening fruits.",
        "kn": "ಎಳೆಯ ಎಲೆ ಮತ್ತು ಹೂಗೊಂಚಲು ಕಪ್ಪಾಗಿ ಉದುರುತ್ತದೆ; ಹಣ್ಣುಗಳ ಮೇಲೆ ಕಪ್ಪು ಕುಳಿಬಿದ್ದ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Blossom blight + sunken black tear-stain lesions on ripening mango skin.",
        "kn": "ಹೂವು ಕಪ್ಪಾಗುವುದು ಮತ್ತು ಹಣ್ಣಿನ ಮೇಲೆ ಕಪ್ಪು ಕಲೆ."
      },
      "lifeCycle": {
        "en": "Survives on dead twigs and fallen leaves; conidia splash in rain.",
        "kn": "ಒಣ ರೆಂಬೆಗಳಲ್ಲಿ ಉಳಿದು ಮಳೆಯಲ್ಲಿ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High humidity, mist, and unseasonal rains during flowering.",
        "kn": "ಹೂವಾಡುವ ಸಮಯದಲ್ಲಿ ಮಂಜು ಮತ್ತು ಮಳೆ."
      },
      "likelyCauses": {
        "en": "High humidity, mist, and unseasonal rains during flowering.",
        "kn": "ಹೂವಾಡುವ ಸಮಯದಲ್ಲಿ ಮಂಜು ಮತ್ತು ಮಳೆ."
      },
      "damageCharacteristics": {
        "en": "Dark brown irregular spots on young leaves; blackening and shedding of flower panicles (blossom blight); sunken black spots on ripening fruits.",
        "kn": "ಎಳೆಯ ಎಲೆ ಮತ್ತು ಹೂಗೊಂಚಲು ಕಪ್ಪಾಗಿ ಉದುರುತ್ತದೆ; ಹಣ್ಣುಗಳ ಮೇಲೆ ಕಪ್ಪು ಕುಳಿಬಿದ್ದ ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune dead twigs and consult IIHR/KVK for blossom protection.",
        "kn": "ಒಣ ರೆಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ KVK ಸಲಹೆ ಪಡೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Tree canopy pruning after harvest for sunlight and airflow.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಮರದ ಕೊಂಬೆ ಸವರುವಿಕೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Collect and burn fallen leaves, blossoms, and mummified fruits.",
          "kn": "ಬಿದ್ದ ಹೂವು ಮತ್ತು ಕಾಯಿಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Hot-water post-harvest fruit dip (52°C for 10 min) reduces storage rot.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಬಿಸಿನೀರಿನ ಉಪಚಾರ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Colletotrichum gloeosporioides diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "banana": [
    {
      "id": "banana_pseudostem_weevil",
      "name": {
        "en": "Banana Pseudostem Weevil / Borer",
        "kn": "ಬಾಳೆ ದಿಂಡು ಕೊರಕ / ಕಾಂಡ ಕೊರಕ ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Stem Boring Weevil",
      "scientificName": "Odoiporus longicollis",
      "affectedParts": {
        "en": "Pseudostem trunk, central core",
        "kn": "ಬಾಳೆ ದಿಂಡು ಮತ್ತು ಕಾಂಡದ ತಿರುಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Tiny pinhole punctures on outer leaf sheaths oozing transparent gummy fluid that turns brownish-black; extensive internal tunneling in pseudostem; leaves turn yellow and pseudostem collapses / snaps under heavy bunch weight.",
        "kn": "ಬಾಳೆ ದಿಂಡಿನಿಂದ ಅಂಟು ಸೋರುವುದು; ದಿಂಡಿನ ಒಳಗಿನ ತಿರುಳನ್ನು ಹುಳುಗಳು ಕೊರೆದು ಜಳ್ಳು ಮಾಡುತ್ತವೆ; ಗೊನೆ ಭಾರಕ್ಕೆ ದಿಂಡು ಮುರಿದುಬೀಳುತ್ತದೆ."
      },
      "identification": {
        "en": "Adult is a reddish-brown to shiny black cylindrical weevil (23-28 mm) with long snout. Grub is stout, apodous, fleshy creamy white.",
        "kn": "ಕೆಂಪು-ಕಪ್ಪು ಬಣ್ಣದ ಉದ್ದ ಮೂತಿಯ ದುಂಬಿ; ಕಾಲಿಲ್ಲದ ದಪ್ಪ ಬಿಳಿ ಮರಿಹುಳು."
      },
      "lifeCycle": {
        "en": "Lays cylindrical eggs in air chambers of outer leaf sheath. Grubs feed for 25-40 days inside core. Pupates inside fibrous cocoon.",
        "kn": "ದಿಂಡಿನ ಗಾಳಿಕೋಶಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ನಾರಿನ ಗೂಡಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High rainfall, warm humid climates, and neglected plantations with unharvested pseudostems.",
        "kn": "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಮತ್ತು ಹಳೆಯ ಬಾಳೆ ದಿಂಡುಗಳಿರುವ ತೋಟ."
      },
      "season": {
        "en": "Throughout the year",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Inject stem with Monocrotophos / Chlorpyrifos 20% EC (4 ml in 20 ml water) at 30 cm and 60 cm height, or place pseudostem longitudinal split traps treated with Beauveria bassiana.",
        "kn": "ದಿಂಡಿಗೆ ಇಂಜೆಕ್ಷನ್ ಕೊಡಿ ಅಥವಾ ಬಾಳೆ ದಿಂಡಿನ ಬಲೆಗಳಿಗೆ ಬ್ಯೂವೇರಿಯಾ ಸವರಿ ಇಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Maintain field sanitation: cut harvested pseudostem at ground level and chop into thin slices to dry.",
          "kn": "ಗೊನೆ ಕೊಯ್ದ ನಂತರ ಬಾಳೆ ಬುಡವನ್ನು ನೆಲಮಟ್ಟಕ್ಕೆ ಕಡಿದು ಸಣ್ಣ ತುಂಡುಗಳನ್ನಾಗಿ ಮಾಡಿ ಒಣಗಿಸಿ."
        },
        "mechanical": {
          "en": "Place split pseudostem disc/longitudinal traps @ 25 traps/acre to trap and destroy adult weevils.",
          "kn": "ಬಾಳೆ ದಿಂಡನ್ನು ಉದ್ದಕ್ಕೆ ಸೀಳಿ ಬಲೆಯಾಗಿ ಇಟ್ಟು ದುಂಬಿಗಳನ್ನು ಹಿಡಿದು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Swab pseudostem traps with entomopathogenic fungus Beauveria bassiana @ 10 g/trap.",
          "kn": "ದಿಂಡಿನ ಬಲೆಗಳಿಗೆ ಬ್ಯೂವೇರಿಯಾ ಶಿಲೀಂಧ್ರ ಹಚ್ಚಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "tradeName": "Dursban",
          "dosage": "2.5",
          "unit": "ml/L",
          "waterVolume": "Stem injection / leaf axil pouring (50 ml/plant)",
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
          "name": "Split Pseudostem Trapping",
          "dosage": "20-25 split stems/acre",
          "preparation": "Cut 50 cm banana trunk pieces, split longitudinally, place cut side down on soil near clumps.",
          "frequency": "Check and destroy trapped weevils twice weekly"
        }
      ],
      "preventionMeasures": [
        "Clean cultivation: remove dried hanging leaves",
        "Inspect 5-month-old plants for early gum exudation"
      ],
      "references": [
        "ICAR-NRC Banana Tiruchirappalli",
        "UAS Bengaluru POP"
      ],
      "cropId": "banana",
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
          "dosagePerLitre": "2.5 ml/L",
          "dosagePerAcre": "750 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "45 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Inject into lower pseudostem avoiding bunch stalk.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRC Banana Tiruchirappalli",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (BANANA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Odoiporus longicollis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru POP",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BANANA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Odoiporus longicollis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "banana_sigatoka_leaf_spot",
      "name": {
        "en": "Sigatoka Leaf Spot (Black & Yellow)",
        "kn": "ಬಾಳೆ ಸಿಗಾಟೋಕ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Foliar Blight",
      "scientificName": "Mycosphaerella musicola / M. fijiensis",
      "affectedParts": {
        "en": "Leaves and foliage",
        "kn": "ಬಾಳೆ ಎಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Minute yellowish-green streaks parallel to leaf veins that enlarge into elliptical necrotic spots with dark brown to black borders and sunken ash-grey centers; large areas of leaf dry up prematurely; bunches fail to fill properly and ripen prematurely.",
        "kn": "ಎಲೆಯ ನರಗಳಿಗೆ ಸಮಾನಾಂತರವಾಗಿ ಸಣ್ಣ ಹಳದಿ ಗೆರೆಗಳು ಮೂಡಿ ಕಂದು-ಕಪ್ಪು ಅಂಚುಳ್ಳ ಬೂದು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳಾಗುತ್ತವೆ; ಎಲೆಗಳು ಒಣಗಿ ಉದುರುತ್ತವೆ; ಕಾಯಿಗಳು ಸರಿಯಾಗಿ ಬೆಳೆಯದೆ ಅಪಕ್ವವಾಗಿ ಮಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Elliptical necrotic spots with distinctive ash-grey center and dark halo; premature leaf scorching.",
        "kn": "ಮಧ್ಯದಲ್ಲಿ ಬೂದು ಬಣ್ಣ ಮತ್ತು ಕಪ್ಪು ಅಂಚುಳ್ಳ ಉದ್ದನೆಯ ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Airborne ascospores and water-splashed conidia spread disease. Requires free water films on leaves.",
        "kn": "ಗಾಳಿ ಮತ್ತು ಮಳೆಯ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ; ಎಲೆಯ ಮೇಲೆ ನೀರಿನ ತೇವ ಬೇಕು."
      },
      "favourableConditions": {
        "en": "High humidity (>80%), heavy rains and warm temperatures (25-30°C).",
        "kn": "ಧಾರಾಕಾರ ಮಳೆ ಮತ್ತು ನಿರಂತರ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Monsoon and post-monsoon (June - November)",
        "kn": "ಮುಂಗಾರು ಮಳೆಗಾಲ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Propiconazole 25% EC @ 1 ml/L + mineral oil (banole oil) @ 10 ml/L or Azoxystrobin 23% SC @ 1 ml/L.",
        "kn": "ಪ್ರೊಪಿಕೊನಾಜೋಲ್ ಜೊತೆಗೆ ಮಿನರಲ್ ಆಯಿಲ್ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Deleafing: cut off and burn heavily spotted hanging leaves; ensure good field drainage.",
          "kn": "ರೋಗಪೀಡಿತ ಒಣಗಿದ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ; ತೋಟದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ಬಸಿಗಾಲುವೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Maintain optimal spacing and sucker pruning (retain only 1 follower sucker).",
          "kn": "ಪಕ್ಕದ ಕಂದುಗಳನ್ನು ಸಕಾಲದಲ್ಲಿ ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Pseudomonas fluorescens @ 5 g/L preventively.",
          "kn": "ಸ್ಯೂಡೋಮೊನಾಸ್ ಜೈವಿಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Propiconazole 25% EC",
          "tradeName": "Tilt",
          "dosage": "1.0",
          "unit": "ml/L",
          "waterVolume": "200-300 L/acre (with 1% paraffin/mineral oil)",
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
          "name": "Mineral Oil (Banole / Agricultural spray oil)",
          "dosage": "10 ml/L",
          "preparation": "Emulsify in water and spray on underside of young expanding leaves.",
          "frequency": "Every 15-20 days during rainy season"
        }
      ],
      "preventionMeasures": [
        "Deleafing to reduce inoculum load",
        "Strict sucker management"
      ],
      "references": [
        "ICAR-NRC Banana",
        "UAS Dharwad"
      ],
      "cropId": "banana",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Propiconazole 25% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Tilt"
          ],
          "dosagePerLitre": "1.0 ml/L",
          "dosagePerAcre": "300 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Systemic triazole with superior translaminar eradication.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRC Banana",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (BANANA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Mycosphaerella musicola / M. fijiensis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (BANANA)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Mycosphaerella musicola / M. fijiensis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "papaya": [
    {
      "id": "papaya_ring_spot_virus",
      "name": {
        "en": "Papaya Ring Spot Virus (PRSV)",
        "kn": "ಪಪ್ಪಾಯಿ ರಿಂಗ್ ಸ್ಪಾಟ್ ನಂಜು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Potyvirus (Aphid Vector)",
      "scientificName": "Papaya Ringspot Potyvirus (PRSV) (Vector: Aphis gossypii, Myzus persicae)",
      "affectedParts": {
        "en": "Leaves, petioles, stem and fruits",
        "kn": "ಎಲೆಗಳು, ತೊಟ್ಟು, ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Dark green oily water-soaked streaks on petioles and upper stem; leaves show severe vein clearing, blistering, shoestring distortion (reduction of leaf lamina); circular concentric chlorotic green rings on fruit skin.",
        "kn": "ತೊಟ್ಟು ಮತ್ತು ಕಾಂಡದ ಮೇಲೆ ಹಸಿರು ಎಣ್ಣೆಯಂತಹ ಗೆರೆಗಳು; ಎಲೆಗಳು ಮುದುಡಿ ದಾರದಂತಾಗುತ್ತವೆ (ಶೂ-ಸ್ಟ್ರಿಂಗ್); ಕಾಯಿಗಳ ಮೇಲೆ ದುಂಡನೆಯ ಬಳೆಗಳಂತಹ ಕಲೆಗಳು ಮೂಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Characteristic concentric green rings on yellowing fruit; shoestring filiform leaves.",
        "kn": "ಹಣ್ಣಿನ ಮೇಲೆ ಉಂಗುರದಂತಹ ಬಳೆ ಕಲೆಗಳು (ರಿಂಗ್ ಸ್ಪಾಟ್)."
      },
      "lifeCycle": {
        "en": "Transmitted non-persistently by transient aphids. Extremely fast transmission within seconds of probing.",
        "kn": "ಹೇನುಗಳ ಮೂಲಕ ಕ್ಷಣಾರ್ಧದಲ್ಲಿ ಗಿಡದಿಂದ ಗಿಡಕ್ಕೆ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Dry warm seasons with high aphid flights.",
        "kn": "ಹೇನುಗಳ ಹಾರಾಟ ಹೆಚ್ಚಿರುವ ಶುಷ್ಕ ಹವೆ."
      },
      "season": {
        "en": "Post-monsoon and summer",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Rogue out and destroy infected trees immediately; raise border barrier of 3-4 rows of maize/sorghum; spray Dimethoate 30% EC @ 1.7 ml/L or Neem oil to deter aphid vectors.",
        "kn": "ರೋಗಪೀಡಿತ ಮರಗಳನ್ನು ತಕ್ಷಣ ಕಡಿದು ಸುಟ್ಟುಹಾಕಿ; ಗಡಿಯ ಸುತ್ತ ೩-೪ ಸಾಲು ಮೆಕ್ಕೆಜೋಳ ಬೆಳೆಯಿರಿ; ಹೇನುಗಳ ನಿಯಂತ್ರಣಕ್ಕೆ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Surround papaya orchard with tall barrier crops (maize, sorghum, sunnhemp) 1 month before planting; avoid cucurbit intercrops.",
          "kn": "ತೋಟದ ಸುತ್ತ ಮೆಕ್ಕೆಜೋಳ ಅಥವಾ ಸೆಣಬನ್ನು ತಡೆಗೋಡೆಯಾಗಿ ಬೆಳೆಯಿರಿ; ಸೌತೆ ಜಾತಿಯ ಬೆಳೆಗಳನ್ನು ಅಂತರಬೆಳೆಯಾಗಿ ಬೆಳೆಯಬೇಡಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 15 traps/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory ladybird beetles.",
          "kn": "ಲೇಡಿಬರ್ಡ್ ದುಂಬಿಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Dimethoate 30% EC",
          "tradeName": "Rogor",
          "dosage": "1.7",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Cholinesterase-inhibiting organophosphate. Highly toxic by inhalation and skin absorption. Mandatory 48-hour REI. Wear chemical-resistant apron, nitrile gloves, full face shield and gumboots.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm",
          "dosage": "3 ml/L",
          "preparation": "Spray on barrier crops and young papayas.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Never intercrop with cucurbits or solanaceous vegetables",
        "Strict vector barrier hedge"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "TNAU Agritech Portal"
      ],
      "cropId": "papaya",
      "problemType": "viral_disease",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Dimethoate 30% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Rogor"
          ],
          "dosagePerLitre": "1.7 ml/L",
          "dosagePerAcre": "510 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Cholinesterase-inhibiting organophosphate. Highly toxic by inhalation and skin absorption. Mandatory 48-hour REI. Wear chemical-resistant apron, nitrile gloves, full face shield and gumboots.",
            "kn": "ತೀವ್ರ ವಿಷಕಾರಿ ಆರ್ಗ್ಯಾನೋಫಾಸ್ಫೇಟ್ ಕೀಟನಾಶಕ. ಕಡ್ಡಾಯವಾಗಿ 48 ಗಂಟೆಗಳ ಕಾಲ ಹೊಲ ಪ್ರವೇಶಿಸಬೇಡಿ. ಪೂರ್ಣ ರಕ್ಷಣಾ ಕವಚ ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target border barrier crops to prevent aphid landing.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (PAPAYA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Papaya Ringspot Potyvirus (PRSV) (Vector: Aphis gossypii, Myzus persicae) diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "TNAU Agritech Portal",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (PAPAYA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Papaya Ringspot Potyvirus (PRSV) (Vector: Aphis gossypii, Myzus persicae) diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "papaya_mealybug",
      "cropId": "papaya",
      "name": {
        "en": "Papaya Mealybug",
        "kn": "ಪಪ್ಪಾಯಿ ಹಿಟ್ಟು ತಿಗಣೆ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Mealybug",
      "scientificName": "Paracoccus marginatus",
      "affectedParts": {
        "en": "Leaves, shoots and fruits",
        "kn": "ಎಲೆ, ಚಿಗುರು ಮತ್ತು ಕಾಯಿಗಳು"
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
        "en": "Dense cottony white waxy colonies along leaf veins and fruit skin; leaves crinkle, yellow, and drop; black sooty mold coats fruits.",
        "kn": "ಎಲೆ ನರಗಳು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಹುಳುಗಳು ಕುಳಿತು ಎಲೆ ಮುದುಡಿ ಕಪ್ಪು ಮಸಿ ಬೂಷ್ಟು ಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "White cottony clusters that turn yellow when crushed, distinct from whitefly.",
        "kn": "ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಗುಂಪು ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Crawlers disperse by wind, ants, and farm tools.",
        "kn": "ಗಾಳಿ ಮತ್ತು ಇರುವೆಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather.",
        "kn": "ಬಿಸಿ ಒಣ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Warm dry weather.",
        "kn": "ಬಿಸಿ ಒಣ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Dense cottony white waxy colonies along leaf veins and fruit skin; leaves crinkle, yellow, and drop; black sooty mold coats fruits.",
        "kn": "ಎಲೆ ನರಗಳು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಹುಳುಗಳು ಕುಳಿತು ಎಲೆ ಮುದುಡಿ ಕಪ್ಪು ಮಸಿ ಬೂಷ್ಟು ಬರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune early infested leaves and control attendant ants.",
        "kn": "ಪ್ರಾಥಮಿಕ ಬಾಧಿತ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Destroy Parthenium weeds around orchard; apply grease bands on trunk against ants.",
          "kn": "ಕಾಂಗ್ರೆಸ್ ಕಳೆ ನಾಶಪಡಿಸಿ; ಕಾಂಡಕ್ಕೆ ಗ್ರೀಸ್ ಪಟ್ಟಿ ಕಟ್ಟಿ."
        },
        "mechanical": {
          "en": "Wash off small colonies with pressurized water jet.",
          "kn": "ನೀರಿನ ಜೆಟ್‌ನಿಂದ ತೊಳೆಯಿರಿ."
        },
        "biological": {
          "en": "Release Acerophagus papayae parasitoid wasp (ICAR-NBAIR classical biocontrol) or Cryptolaemus beetles.",
          "kn": "ಅಸೆರೋಫೇಗಸ್ ಪರಾವಲಂಬಿ ಕಣಜಗಳನ್ನು ಬಿಡುಗಡೆ ಮಾಡಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Paracoccus marginatus diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "guava": [
    {
      "id": "guava_fruit_fly",
      "name": {
        "en": "Guava Fruit Fly",
        "kn": "ಸೀಬೆಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera correcta / B. zonata",
      "affectedParts": {
        "en": "Developing and ripening fruits",
        "kn": "ಮಾಗಿದ ಸೀಬೆಹಣ್ಣುಗಳು"
      },
      "growthStages": [
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Puncture dots with exuding sap; fruit softening prematurely with sunken brown discolored patches; interior pulp completely eaten away by maggots into a mushy foul mass.",
        "kn": "ಹಣ್ಣಿನ ಮೇಲೆ ಚುಚ್ಚಿದ ಗುರುತು; ಹಣ್ಣು ಕೊಳೆತು ಒಳಗಡೆ ಬಿಳಿ ಹುಳುಗಳು ತುಂಬಿ ನಾರುವಂತಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Small brownish-yellow fruit fly with banded wings; headless maggots in pulp.",
        "kn": "ರೆಕ್ಕೆಗಳಲ್ಲಿ ಪಟ್ಟಿಗಳಿರುವ ಹಳದಿ ನೊಣ."
      },
      "lifeCycle": {
        "en": "Eggs inserted below fruit epidermis. Maggots feed for 7-10 days. Pupates in soil.",
        "kn": "ಸಿಪ್ಪೆಯೊಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Monsoon and warm rainy seasons.",
        "kn": "ಮಳೆಗಾಲ ಮತ್ತು ತೇವಾಂಶ."
      },
      "season": {
        "en": "July to November",
        "kn": "ಜುಲೈ ನಿಂದ ನವೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Methyl Eugenol traps @ 8 traps/acre; fruit bagging with non-woven foam sleeves at marble stage; spot bait spray.",
        "kn": "ಮಿಥೈಲ್ ಯುಜೆನಾಲ್ ಬಲೆ ಹಾಕಿ; ಸಣ್ಣ ಕಾಯಿಯಿರುವಾಗಲೇ ಫೋಮ್ ಕವರ್ ಕಟ್ಟಿ; ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Collect and destroy dropped fruits; rake basin soil under trees.",
          "kn": "ಉದುರಿದ ಹಣ್ಣುಗಳನ್ನು ಆಯ್ದು ಹೂತುಹಾಕಿ; ಮರದ ಬುಡದ ಮಣ್ಣನ್ನು ಕೆದಕಿ."
        },
        "mechanical": {
          "en": "Bagging individual fruits with foam/polythene sleeves.",
          "kn": "ಕಾಯಿಗಳಿಗೆ ಫೋಮ್ ಚೀಲ ಹೊದಿಸಿ."
        },
        "biological": {
          "en": "Soil application of Metarhizium anisopliae to kill pupae.",
          "kn": "ಮೆಟಾರೈಜಿಯಮ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರವನ್ನು ಮಣ್ಣಿಗೆ ಹಾಕಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bait Spray (Methyl Eugenol 1 ml + Malathion 2 ml + Jaggery 10 g/L)",
          "tradeName": "Poison Bait",
          "dosage": "Spot spray on tree trunks",
          "unit": "ml/L",
          "waterVolume": "Spot spray",
          "phi": 7,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Individual Fruit Bagging",
          "dosage": "Foam net sleeve + paper wrap",
          "preparation": "Bag green fruits when 2-3 cm diameter.",
          "frequency": "Once per fruit until harvest"
        }
      ],
      "preventionMeasures": [
        "Fruit bagging is 100% effective and eliminates chemical residues",
        "Field sanitation"
      ],
      "references": [
        "ICAR-CISH Lucknow",
        "ICAR-IIHR Bengaluru"
      ],
      "cropId": "guava",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bait Spray (Methyl Eugenol 1 ml + Malathion 2 ml + Jaggery 10 g/L)",
          "formulation": "EC",
          "exampleBrands": [
            "Poison Bait"
          ],
          "dosagePerLitre": "Spot spray on tree trunks ml/L",
          "dosagePerAcre": "NaN ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spot application only.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CISH Lucknow",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (GUAVA)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Bactrocera correcta / B. zonata diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (GUAVA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera correcta / B. zonata diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "guava_wilt",
      "cropId": "guava",
      "name": {
        "en": "Guava Wilt",
        "kn": "ಸೀಬೆ ಸೊರಗು ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Soil-Borne Vascular Wilt",
      "scientificName": "Fusarium oxysporum f. sp. psidii",
      "affectedParts": {
        "en": "Roots, collar and entire tree canopy",
        "kn": "ಬೇರು ಮತ್ತು ಸಂಪೂರ್ಣ ಮರ"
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
        "en": "Yellowing and browning of leaves starting on one branch, progressing to complete defoliation, twig die-back, and tree death; root bark peels and blackens.",
        "kn": "ಒಂದು ಕೊಂಬೆಯಿಂದ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಒಣಗಿ ಉದುರುತ್ತವೆ; ಬೇರು ಕಪ್ಪಾಗಿ ಮರ ಸಾಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Progressive branch-by-branch wilting with darkened root cortex.",
        "kn": "ಒಂದೊಂದೇ ಕೊಂಬೆ ಒಣಗಿ ಬೇರು ಕಪ್ಪಾಗುವುದು."
      },
      "lifeCycle": {
        "en": "Soil-borne fungus entering through wounded roots or nematode feeding sites.",
        "kn": "ಮಣ್ಣಿನ ಮೂಲಕ ಬೇರಿನ ಗಾಯಗಳಿಂದ ಪ್ರವೇಶಿಸುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Waterlogged heavy soils, root injury, and root-knot nematodes.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಬೇರಿನ ಗಾಯ."
      },
      "likelyCauses": {
        "en": "Waterlogged heavy soils, root injury, and root-knot nematodes.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಬೇರಿನ ಗಾಯ."
      },
      "damageCharacteristics": {
        "en": "Yellowing and browning of leaves starting on one branch, progressing to complete defoliation, twig die-back, and tree death; root bark peels and blackens.",
        "kn": "ಒಂದು ಕೊಂಬೆಯಿಂದ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಒಣಗಿ ಉದುರುತ್ತವೆ; ಬೇರು ಕಪ್ಪಾಗಿ ಮರ ಸಾಯುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Isolate wilted trees with a 1m trench around root zone to prevent root-contact spread.",
        "kn": "ಸೊರಗಿದ ಮರದ ಸುತ್ತ 1 ಮೀಟರ್ ಕಂದಕ ತೋಡಿ ಹರಡುವಿಕೆ ತಡೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Use wilt-resistant rootstock (Psidium molle x P. guajava); avoid deep ploughing near roots.",
          "kn": "ನಿರೋಧಕ ಬೇರುಕಾಂಡ ಬಳಸಿ; ಬೇರಿಗೆ ಗಾಯವಾಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
        },
        "mechanical": {
          "en": "Uproot and burn dead trees; solarize pits before replanting.",
          "kn": "ಸತ್ತ ಮರಗಳನ್ನು ಕಿತ್ತು ಸುಡಿ."
        },
        "biological": {
          "en": "Apply Trichoderma harzianum + Aspergillus niger enriched FYM @ 10 kg/tree basin.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಮಿಶ್ರಿತ ಗೊಬ್ಬರವನ್ನು ಬುಡಕ್ಕೆ ನೀಡಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Fusarium oxysporum f. sp. psidii diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "pomegranate": [
    {
      "id": "pomegranate_fruit_borer",
      "name": {
        "en": "Pomegranate Butterfly / Fruit Borer (Anar Butterfly)",
        "kn": "ದಾಳಿಂಬೆ ಹಣ್ಣು ಕೊರಕ ಚಿಟ್ಟೆ / ಅನಾರ್ ಬಟರ್‌ಫ್ಲೈ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Caterpillar",
      "scientificName": "Deudorix isocrates",
      "affectedParts": {
        "en": "Flower buds, flowers, calyx, green and ripening fruits",
        "kn": "ಹೂಮೊಗ್ಗು, ಹೂವು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Caterpillar bores into developing pomegranate fruit leaving a circular hole with dirty dark excrement (frass) extruding out; offensive smell from bored fruit; damaged fruit rots on tree or drops prematurely.",
        "kn": "ಕಾಯಿಯೊಳಗೆ ರಂಧ್ರ ಮಾಡಿ ಕಾಳುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ; ರಂಧ್ರದಿಂದ ಕಪ್ಪನೆಯ ಕೊಳಕು ಹಿಕ್ಕೆ ಹೊರಬರುತ್ತದೆ; ಹಣ್ಣು ದುರ್ವಾಸನೆ ಬೀರಿ ಕೊಳೆಯುತ್ತದೆ ಅಥವಾ ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Caterpillar is short, stout, dark brown to blackish with short hairs and white patches. Adult butterfly has glossy violet-blue upper wings in male, brownish in female with orange spots.",
        "kn": "ದಪ್ಪ ಕಂದು ಬಣ್ಣದ ತುಪ್ಪಳವಿರುವ ಹುಳು; ನೀಲಿ-ನೇರಳೆ ಬಣ್ಣದ ಸುಂದರ ಚಿಟ್ಟೆ."
      },
      "lifeCycle": {
        "en": "Lays shiny white dome-shaped eggs on calyx cup and fruit stalk. Larvae feed inside fruit for 20-30 days. Pupates inside fruit or stalk.",
        "kn": "ಹೂವಿನ ಬಟ್ಟಲಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಕಾಯಿಯ ಒಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Humid cloudy weather and peak flowering seasons (Mridag bahar).",
        "kn": "ಮಳೆಗಾಲದ ಮೋಡ ಕವಿದ ವಾತಾವರಣ."
      },
      "season": {
        "en": "July to November (Mridag bahar)",
        "kn": "ಜುಲೈ ನಿಂದ ನವೆಂಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Bag young fruits with non-woven fabric bags (butter paper / polybags) at marble stage; spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Flubendiamide 39.35% SC @ 0.3 ml/L.",
        "kn": "ಕಾಯಿಗಳಿಗೆ ಕಾಗದದ ಅಥವಾ ಬಟ್ಟೆಯ ಚೀಲ ಕಟ್ಟಿ; ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಫ್ಲೂಬೆಂಡಿಯಾಮೈಡ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Fruit bagging: bag young fruits with butter paper/muslin cloth bags when fruits are lime-sized.",
          "kn": "ಕಾಯಿಗಳು ನಿಂಬೆ ಗಾತ್ರದಲ್ಲಿದ್ದಾಗಲೇ ಬಟ್ಟೆ ಅಥವಾ ಕಾಗದದ ಚೀಲ ಕಟ್ಟಿ."
        },
        "mechanical": {
          "en": "Clip off and destroy calyx lobes where eggs are deposited; collect bored fruits.",
          "kn": "ಹೂವಿನ ಬಟ್ಟಲಿನ ಮುಳ್ಳುಗಳನ್ನು ಕತ್ತರಿಸಿ; ರಂಧ್ರವಾದ ಕಾಯಿಗಳನ್ನು ಕಿತ್ತು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Release egg parasitoid Trichogramma chilonis @ 1,00,000/ha; spray Bt @ 2 g/L.",
          "kn": "ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "3-4 L per tree",
          "phi": 7,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Non-woven Polypropylene Fruit Bagging",
          "dosage": "1 bag per fruit",
          "preparation": "Tie securely around fruit stalk when fruit is 3-4 cm in diameter.",
          "frequency": "Single application covers entire fruiting"
        }
      ],
      "preventionMeasures": [
        "Fruit bagging is 100% effective against Anar butterfly",
        "Collect and bury all infested fruits immediately"
      ],
      "references": [
        "ICAR-NRCP Solapur",
        "UAS Dharwad Bagalkot Pomegranate Zone"
      ],
      "cropId": "pomegranate",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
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
          "dosagePerAcre": "90 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Direct spray into the calyx cup of young developing fruits.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRCP Solapur",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (POMEGRANATE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Deudorix isocrates diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Bagalkot Pomegranate Zone",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (POMEGRANATE)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Deudorix isocrates diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "pomegranate_bacterial_blight_telya",
      "name": {
        "en": "Bacterial Blight / Telya / Black Spot",
        "kn": "ದಾಳಿಂಬೆ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಕಪ್ಪು ಚುಕ್ಕೆ / ತೇಲ್ಯ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Bacterial Blight",
      "scientificName": "Xanthomonas axonopodis pv. punicae",
      "affectedParts": {
        "en": "Leaves, stems, nodes, thorns, flowers and fruits",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ, ಮುಳ್ಳುಗಳು, ಹೂವು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Water-soaked translucent dark spots on leaves surrounded by chlorotic halo; dark brown to black cankerous spots on twigs and stems with nodal girdling causing branch split; dark brown shiny oily lesions with diagnostic star-shaped or \"L\"-shaped cracks on fruit surface.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಎಣ್ಣೆ ಸವರಿದಂತಹ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು; ಕಾಂಡದ ಮೇಲೆ ಕಪ್ಪು ಗಂಟುಗಳು ಮತ್ತು ಬಿರುಕುಗಳು; ಕಾಯಿಗಳ ಮೇಲೆ ಎಣ್ಣೆಯುಕ್ತ ಕಪ್ಪು ಕಲೆಗಳು ಮೂಡಿ \"ಎಲ್\" ಅಥವಾ ನಕ್ಷತ್ರಾಕಾರದಲ್ಲಿ ಕಾಯಿ ಸೀಳುತ್ತದೆ (ತೇಲ್ಯ ರೋಗ)."
      },
      "identification": {
        "en": "Shiny oily dark spots on fruit with characteristic \"L\" or \"Y\" shaped cracking; nodal stem cankers.",
        "kn": "ಕಾಯಿಯ ಮೇಲೆ ಎಣ್ಣೆ ಕಲೆ ಮತ್ತು ನಕ್ಷತ್ರಾಕಾರದ ಬಿರುಕುಗಳು."
      },
      "lifeCycle": {
        "en": "Bacterium survives in infected plant parts, stem cankers and soil. Splashing rain, pruning shears, and insect vectors spread inoculum.",
        "kn": "ಕಾಂಡದ ಗಾಯಗಳಲ್ಲಿ ಮತ್ತು ಮಣ್ಣಿನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಕತ್ತರಿಸುವ ಕತ್ತರಿ ಹಾಗೂ ಮಳೆಯ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Intermittent rainfall with high humidity (RH > 80%) and temperatures between 28-35°C during Mrig bahar.",
        "kn": "ಮಳೆಗಾಲದ ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "season": {
        "en": "Monsoon season (July to October)",
        "kn": "ಜುಲೈ ನಿಂದ ಅಕ್ಟೋಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Paste cut ends with Bordeaux paste (10%); spray Streptocycline (0.5 g/L) + Copper Oxychloride (2.5 g/L) or Copper Hydroxide (2 g/L) immediately after rain.",
        "kn": "ಕತ್ತರಿಸಿದ ಜಾಗಕ್ಕೆ ಬೋರ್ಡೋ ಪೇಸ್ಟ್ ಹಚ್ಚಿ; ಸ್ಟ್ರೆಪ್ಟೊಸೈಕ್ಲಿನ್ + ತಾಮ್ರದ ಶಿಲೀಂಧ್ರನಾಶಕವನ್ನು ಮಳೆ ನಿಂತ ತಕ್ಷಣ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Adopt Hasta or Ambe bahar instead of Mrig bahar to avoid monsoon blight; strict sterilization of pruning secateurs with Dettol/Sodium Hypochlorite.",
          "kn": "ಮಳೆಗಾಲದ ಮೃಗ ಬಹಾರ್ ಬದಲು ಹಸ್ತ ಅಥವಾ ಅಂಬೆ ಬಹಾರ್ ಆಯ್ಕೆ ಮಾಡಿ; ಕತ್ತರಿಗಳನ್ನು ಡೆಟ್ಟಾಲ್ ದ್ರಾವಣದಲ್ಲಿ ಅದ್ದಿ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Prune blighted twigs 5 cm below infected tissue; immediately swab cut ends with 10% Bordeaux paste; burn all pruned wood.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಕೊಂಬೆಗಳನ್ನು ೫ ಸೆಂ.ಮೀ ಕೆಳಕ್ಕೆ ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ; ಗಾಯಗಳಿಗೆ ಬೋರ್ಡೋ ಪೇಸ್ಟ್ ಹಚ್ಚಿ."
        },
        "biological": {
          "en": "Foliar application of antagonistic bio-agent Pseudomonas fluorescens @ 5 g/L preventively.",
          "kn": "ಸ್ಯೂಡೋಮೊನಾಸ್ ಜೈವಿಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Streptocycline 90:10 (Streptomycin sulphate + Tetracycline hydrochloride)",
          "tradeName": "Streptocycline",
          "dosage": "0.5",
          "unit": "g/L",
          "waterVolume": "3-5 L per tree (tank mix with COC 2.5 g/L)",
          "phi": 30,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Blue Label"
        },
        {
          "activeIngredient": "Copper Oxychloride 50% WP",
          "tradeName": "Blitox",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "3-5 L per tree",
          "phi": 15,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "1% Bordeaux Mixture + 10% Bordeaux Paste",
          "dosage": "10 g Copper Sulfate + 10 g Lime / L",
          "preparation": "Spray mixture after pruning; apply paste on stem cankers and cut ends.",
          "frequency": "Every 15 days during rainy periods"
        }
      ],
      "preventionMeasures": [
        "Avoid taking Mrig bahar (monsoon crop) in blight-prone areas",
        "Sterilize pruning shears between every single tree with 1% sodium hypochlorite"
      ],
      "references": [
        "ICAR-NRCP Solapur Bacterial Blight Protocol",
        "UAS Bagalkot"
      ],
      "cropId": "pomegranate",
      "problemType": "bacterial_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Streptocycline 90:10 (Streptomycin sulphate + Tetracycline hydrochloride)",
          "formulation": "EC",
          "exampleBrands": [
            "Streptocycline"
          ],
          "dosagePerLitre": "0.5 g/L",
          "dosagePerAcre": "150 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Use strictly as curative bactericide spray within 24 hours of rains.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        },
        {
          "activeIngredient": "Copper Oxychloride 50% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Blitox"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "750 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Acts synergistically with bactericide.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRCP Solapur Bacterial Blight Protocol",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (POMEGRANATE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Xanthomonas axonopodis pv. punicae diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bagalkot",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (POMEGRANATE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Xanthomonas axonopodis pv. punicae diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "grapes": [
    {
      "id": "grapes_downy_mildew",
      "name": {
        "en": "Grapevine Downy Mildew",
        "kn": "ದ್ರಾಕ್ಷಿ ಡೌನಿ ಮಿಲ್ಡ್ಯೂ / ಬೂದಿ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Disease",
      "scientificName": "Plasmopara viticola",
      "affectedParts": {
        "en": "Tender shoots, leaves, inflorescence clusters and young berries",
        "kn": "ಎಳೆಯ ಚಿಗುರು, ಎಲೆಗಳು, ಹೂಗೊಂಚಲು ಮತ್ತು ಎಳೆಯ ಮಣಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Translucent yellowish \"oil spots\" on upper leaf surface; dense white cottony sporulation on lower leaf surface under humid mornings; flower clusters turn brown, curl (S-shape) and dry up; infected berries turn greyish-brown, shrivel into hard mummies (leather berries).",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಎಣ್ಣೆ ಹಚ್ಚಿದಂತಹ ಹಳದಿ ಕಲೆಗಳು (ಆಯಿಲ್ ಸ್ಪಾಟ್ಸ್); ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಬೂಸ್ಟು; ಹೂಗೊಂಚಲು \"ಎಸ್\" ಆಕಾರದಲ್ಲಿ ಬಾಗಿ ಒಣಗುತ್ತದೆ; ಎಳೆಯ ಮಣಿಗಳು ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಒಣಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Characteristic oily spots on leaf topside; dense pure white downy sporulation beneath; S-shaped curved tendrils and rachis.",
        "kn": "ಎಣ್ಣೆ ಕಲೆಗಳು ಮತ್ತು ಕೆಳಭಾಗದ ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಬೂಸ್ಟು."
      },
      "lifeCycle": {
        "en": "Oospores overwinter in fallen leaves and soil. Zoospores splash up during rains. Secondary infection via airborne sporangia.",
        "kn": "ಮಣ್ಣಿನಲ್ಲಿ ಮತ್ತು ಒಣ ಎಲೆಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆಯ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "The \"10-10-10 rule\": temperature > 10°C, rainfall > 10 mm in 24 hours, shoot length > 10 cm, high humidity.",
        "kn": "೨೪ ಗಂಟೆಯಲ್ಲಿ ೧೦ ಮಿ.ಮೀ ಮಳೆ ಮತ್ತು ನಿರಂತರ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Post-pruning monsoon flush (July - October)",
        "kn": "ಜುಲೈ ನಿಂದ ಅಕ್ಟೋಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Dimethomorph 50% WP @ 1 g/L + Mancozeb 75% WP @ 2 g/L or Mandipropamid 23.4% SC @ 0.8 ml/L or Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L.",
        "kn": "ಡೈಮೆಥೊಮಾರ್ಫ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಮ್ಯಾಂಡಿಪ್ರೊಪಮಿಡ್ ತಕ್ಷಣ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Canopy management: shoot thinning and leaf positioning to ensure good aeration and sunlight inside canopy.",
          "kn": "ಗೊನೆಗಳಿಗೆ ಗಾಳಿ-ಬೆಳಕು ಸಿಗುವಂತೆ ಹೆಚ್ಚುವರಿ ಎಲೆಗಳನ್ನು ಸವರಿಸಿ."
        },
        "mechanical": {
          "en": "Collect and destroy fallen infected leaves and mummified berry bunches.",
          "kn": "ಉದುರಿದ ಎಲೆ ಮತ್ತು ಕೊಳೆತ ಮಣಿಗಳನ್ನು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Foliar spray of Trichoderma harzianum @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Dimethomorph 50% WP",
          "tradeName": "Acrobat",
          "dosage": "1.0",
          "unit": "g/L",
          "waterVolume": "400 L/acre (tank mix with Mancozeb 2 g/L)",
          "phi": 14,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bordeaux Mixture 1%",
          "dosage": "10 g/L",
          "preparation": "Spray preventively before anticipated rain events.",
          "frequency": "Every 8-10 days in rainy spell"
        }
      ],
      "preventionMeasures": [
        "Keep vine canopy airy and open",
        "Never miss preventive spray before predicted rain spells"
      ],
      "references": [
        "ICAR-NRC Grapes Pune",
        "Grape Growers Association of India"
      ],
      "cropId": "grapes",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Dimethomorph 50% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Acrobat"
          ],
          "dosagePerLitre": "1.0 g/L",
          "dosagePerAcre": "300 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "14 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Strong anti-sporulant action; spray within 24-48 hours of infection event.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-NRC Grapes Pune",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (GRAPES)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Plasmopara viticola diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "Grape Growers Association of India",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (GRAPES)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Plasmopara viticola diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "grapes_thrips",
      "cropId": "grapes",
      "name": {
        "en": "Grapevine Thrips",
        "kn": "ದ್ರಾಕ್ಷಿ ಥ್ರಿಪ್ಸ್ (ನುಸಿ/ರಸಹೀರುವ ಕೀಟ)"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Thysanopteran Sucking Pest",
      "scientificName": "Scirtothrips dorsalis",
      "affectedParts": {
        "en": "Tender shoots, flower clusters and young berries",
        "kn": "ಎಳೆಯ ಚಿಗುರು, ಹೂವು ಮತ್ತು ದ್ರಾಕ್ಷಿ ಹಣ್ಣು"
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
        "en": "Silvery-brown rasping scars on leaf undersides and curling of tender shoots; corky russet \"scab\" rings on young berries.",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮುದುಡುವುದು ಮತ್ತು ಎಳೆಯ ದ್ರಾಕ್ಷಿ ಕಾಯಿಗಳ ಮೇಲೆ ಗಡಸು ಕಂದು ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Scabby corky feeding scars on berry skin and curling shoot tips.",
        "kn": "ಹಣ್ಣಿನ ಸಿಪ್ಪೆಯ ಮೇಲೆ ಗಡಸು ಕಲೆ."
      },
      "lifeCycle": {
        "en": "Minute slender yellowish thrips feed in buds and pupate in soil.",
        "kn": "ಮೊಗ್ಗುಗಳಲ್ಲಿ ತಿಂದು ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆಗೆ ಹೋಗುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather after pruning.",
        "kn": "ಸವರುವಿಕೆಯ ನಂತರದ ಒಣ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Warm dry weather after pruning.",
        "kn": "ಸವರುವಿಕೆಯ ನಂತರದ ಒಣ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Silvery-brown rasping scars on leaf undersides and curling of tender shoots; corky russet \"scab\" rings on young berries.",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮುದುಡುವುದು ಮತ್ತು ಎಳೆಯ ದ್ರಾಕ್ಷಿ ಕಾಯಿಗಳ ಮೇಲೆ ಗಡಸು ಕಂದು ಕಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Install blue sticky traps @ 10/acre to monitor thrips.",
        "kn": "ಎಕರೆಗೆ 10 ನೀಲಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Remove loose bark and clean orchard floor after pruning.",
          "kn": "ಸವರುವಿಕೆಯ ನಂತರ ತೊಗಟೆ ಮತ್ತು ಕಸ ಸ್ವಚ್ಛಗೊಳಿಸಿ."
        },
        "mechanical": {
          "en": "Use blue sticky traps for mass trapping.",
          "kn": "ನೀಲಿ ಅಂಟು ಬಲೆ ಬಳಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE or Neem oil 3 ml/L at new flush.",
          "kn": "ಹೊಸ ಚಿಗುರಿಗೆ ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Scirtothrips dorsalis diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "watermelon": [
    {
      "id": "watermelon_fruit_fly",
      "name": {
        "en": "Melon Fruit Fly in Watermelon",
        "kn": "ಕಲ್ಲಂಗಡಿ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera cucurbitae",
      "affectedParts": {
        "en": "Young melon fruits",
        "kn": "ಎಳೆಯ ಕಲ್ಲಂಗಡಿ ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Gum exudation from sting punctures; fruit curves, becomes deformed, with internal rotting pulp infested with maggots.",
        "kn": "ಚುಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ಅಂಟು ಸೋರುವುದು; ಕಾಯಿ ಡೊಂಕಾಗಿ ಒಳಗಡೆ ಬಿಳಿ ಹುಳುಗಳು ತುಂಬಿ ಕೊಳೆಯುವುದು."
      },
      "identification": {
        "en": "Banded wing fly, headless white maggots.",
        "kn": "ಹಳದಿ ನೊಣ ಮತ್ತು ಬಿಳಿ ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Egg to adult in 14-18 days.",
        "kn": "೧೪-೧೮ ದಿನಗಳ ಜೀವನ ಚಕ್ರ."
      },
      "favourableConditions": {
        "en": "Warm humid weather.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Summer",
        "kn": "ಬೇಸಿಗೆ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Cue-lure traps @ 10/acre; spray jaggery + malathion poison bait on borders.",
        "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆ ಹಾಕಿ; ಬೆಲ್ಲದ ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Bury rotting fruits deep; summer ploughing.",
          "kn": "ಕೊಳೆತ ಕಾಯಿಗಳನ್ನು ಹೂತುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Cue-lure parapheromone traps @ 10/acre.",
          "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve larval parasitoids.",
          "kn": "ಪರಾವಲಂಬಿ ನೊಣಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Poison Bait (Jaggery 10 g + Malathion 50% EC 2 ml/L)",
          "tradeName": "Poison Bait",
          "dosage": "Spot spray on border poles",
          "unit": "ml/L",
          "waterVolume": "50 L/acre",
          "phi": 7,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Cue-lure Traps",
          "dosage": "10 traps/acre",
          "preparation": "Hang at vine canopy.",
          "frequency": "Recharge every 45 days"
        }
      ],
      "preventionMeasures": [
        "Deep summer ploughing",
        "Cover fruits with paddy straw"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "watermelon",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Poison Bait (Jaggery 10 g + Malathion 50% EC 2 ml/L)",
          "formulation": "EC",
          "exampleBrands": [
            "Poison Bait"
          ],
          "dosagePerLitre": "Spot spray on border poles ml/L",
          "dosagePerAcre": "NaN ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spot spray only.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (WATERMELON)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera cucurbitae diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (WATERMELON)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Bactrocera cucurbitae diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "watermelon_anthracnose",
      "cropId": "watermelon",
      "name": {
        "en": "Watermelon Anthracnose",
        "kn": "ಕಲ್ಲಂಗಡಿ ಆಂಥ್ರಾಕ್ನೋಸ್ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Vine & Fruit Spot",
      "scientificName": "Colletotrichum orbiculare",
      "affectedParts": {
        "en": "Leaves, stems and fruits",
        "kn": "ಎಲೆಗಳು, ಬಳ್ಳಿ ಮತ್ತು ಹಣ್ಣುಗಳು"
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
        "en": "Irregular dark brown-to-black spots on leaves; elongated tan lesions on stems; circular sunken water-soaked lesions with salmon-pink spore ooze on fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಣ್ಣಿನ ಮೇಲೆ ಗುಲಾಬಿ ಬಣ್ಣದ ದ್ರವ ಹೊಂದಿರುವ ಕುಳಿಬಿದ್ದ ಕಲೆಗಳು."
      },
      "identification": {
        "en": "Sunken circular fruit lesions with pinkish spore masses under humid conditions.",
        "kn": "ಹಣ್ಣಿನ ಮೇಲೆ ಗುಲಾಬಿ ಬೀಜಕ ಹೊಂದಿರುವ ಕುಳಿ ಕಲೆ."
      },
      "lifeCycle": {
        "en": "Seed-borne and debris-borne conidia.",
        "kn": "ಬೀಜ ಮತ್ತು ಕಸಕಡ್ಡಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm wet weather (22-27°C) and overhead irrigation.",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ವಾತಾವರಣ."
      },
      "likelyCauses": {
        "en": "Warm wet weather (22-27°C) and overhead irrigation.",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ವಾತಾವರಣ."
      },
      "damageCharacteristics": {
        "en": "Irregular dark brown-to-black spots on leaves; elongated tan lesions on stems; circular sunken water-soaked lesions with salmon-pink spore ooze on fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಣ್ಣಿನ ಮೇಲೆ ಗುಲಾಬಿ ಬಣ್ಣದ ದ್ರವ ಹೊಂದಿರುವ ಕುಳಿಬಿದ್ದ ಕಲೆಗಳು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Avoid harvesting or touching wet vines.",
        "kn": "ಒದ್ದೆ ಬಳ್ಳಿಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "3-year crop rotation with non-cucurbits; drip irrigation and plastic mulching.",
          "kn": "3 ವರ್ಷ ಬೆಳೆ ಪರಿವರ್ತನೆ ಮತ್ತು ಹನಿ ನೀರಾವರಿ."
        },
        "mechanical": {
          "en": "Remove infected fruits and destroy post-harvest vines.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಹಣ್ಣುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
        },
        "biological": {
          "en": "Seed treatment with Trichoderma viride @ 5 g/kg.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Colletotrichum orbiculare diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "muskmelon": [
    {
      "id": "muskmelon_downy_mildew",
      "name": {
        "en": "Downy Mildew in Muskmelon",
        "kn": "ಖರ್ಬೂಜ ಬೂದಿ/ಡೌನಿ ಶಿಲೀಂಧ್ರ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Disease",
      "scientificName": "Pseudoperonospora cubensis",
      "affectedParts": {
        "en": "Leaves and vines",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಬಳ್ಳಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Angular yellow spots on leaves bounded by veins; grayish purple downy growth on underside; scorched leaves and poor sugar accumulation.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಹಳದಿ ಚುಕ್ಕೆಗಳು; ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ನೇರಳೆ ಬೂಸ್ಟು; ಕಾಯಿಗಳಲ್ಲಿ ಸಕ್ಕರೆ ಅಂಶ ಕಡಿಮೆಯಾಗಿ ರುಚಿ ಹಾಳಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Angular yellow leaf lesions with purple sporulation beneath.",
        "kn": "ಕೋನಾಕಾರದ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಕೆಳಭಾಗದ ಬೂಸ್ಟು."
      },
      "lifeCycle": {
        "en": "Spread by windblown sporangia in high dew.",
        "kn": "ಗಾಳಿ ಮತ್ತು ಇಬ್ಬನಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool nights with heavy dew followed by warm sunny days.",
        "kn": "ರಾತ್ರಿ ಇಬ್ಬನಿ ಮತ್ತು ಹಗಲು ಬಿಸಿಲು."
      },
      "season": {
        "en": "Late winter and spring",
        "kn": "ಚಳಿಗಾಲ ಮತ್ತು ವಸಂತ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L or Dimethomorph 50% WP @ 1 g/L.",
        "kn": "ಸೈಮೊಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid overhead watering; use drip under silver-black mulch.",
          "kn": "ಹನಿ ನೀರಾವರಿ ಮತ್ತು ಮಲ್ಚಿಂಗ್ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Remove blighted lower leaves.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Trichoderma harzianum @ 10 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Cymoxanil 8% + Mancozeb 64% WP",
          "tradeName": "Curzate",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 7,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bordeaux Mixture 1%",
          "dosage": "10 g/L",
          "preparation": "Preventive application.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Drip irrigation under mulch",
        "Wide row spacing"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Bengaluru"
      ],
      "cropId": "muskmelon",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Cymoxanil 8% + Mancozeb 64% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Curzate"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "750 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Spray both upper and lower leaf surfaces.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for MUSKMELON",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Pseudoperonospora cubensis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (MUSKMELON)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Pseudoperonospora cubensis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "muskmelon_fruit_fly",
      "cropId": "muskmelon",
      "name": {
        "en": "Muskmelon Fruit Fly",
        "kn": "ಕರಬೂಜ ಹಣ್ಣಿನ ನೊಣ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Tephritid Fruit Fly",
      "scientificName": "Zeugodacus cucurbitae",
      "affectedParts": {
        "en": "Young ovaries and developing melons",
        "kn": "ಎಳೆಯ ಕಾಯಿ ಮತ್ತು ಹಣ್ಣು"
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
        "en": "Resinous puncture marks on melon skin; white maggots tunnel inside pulp causing watery rot.",
        "kn": "ಹಣ್ಣಿನ ಸಿಪ್ಪೆಯ ಮೇಲೆ ರಂಧ್ರ ಮತ್ತು ಅಂಟು ದ್ರವ; ಒಳಗೆ ಬಿಳಿ ಹುಳುಗಳು ಹಣ್ಣನ್ನು ಕೊಳೆಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Gummy exudate at puncture site + legless maggots in pulp.",
        "kn": "ರಂಧ್ರದ ಬಳಿ ಅಂಟು ದ್ರವ ಮತ್ತು ಒಳಗೆ ಬಿಳಿ ಹುಳು."
      },
      "lifeCycle": {
        "en": "Eggs laid under rind; pupation in soil.",
        "kn": "ಸಿಪ್ಪೆಯ ಕೆಳಗೆ ಮೊಟ್ಟೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather.",
        "kn": "ಬೆಚ್ಚಗಿನ ಆರ್ದ್ರ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Warm humid weather.",
        "kn": "ಬೆಚ್ಚಗಿನ ಆರ್ದ್ರ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Resinous puncture marks on melon skin; white maggots tunnel inside pulp causing watery rot.",
        "kn": "ಹಣ್ಣಿನ ಸಿಪ್ಪೆಯ ಮೇಲೆ ರಂಧ್ರ ಮತ್ತು ಅಂಟು ದ್ರವ; ಒಳಗೆ ಬಿಳಿ ಹುಳುಗಳು ಹಣ್ಣನ್ನು ಕೊಳೆಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Collect and bury infested fruits 60 cm deep.",
        "kn": "ಬಾಧಿತ ಹಣ್ಣುಗಳನ್ನು ಆಳವಾಗಿ ಹೂಳಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Rake soil around vines to destroy pupae.",
          "kn": "ಬಳ್ಳಿಯ ಸುತ್ತ ಮಣ್ಣನ್ನು ಕೆದಕಿ ಕೋಶ ನಾಶಪಡಿಸಿ."
        },
        "mechanical": {
          "en": "Hang Cue-lure traps @ 6-8/acre.",
          "kn": "ಎಕರೆಗೆ 6-8 ಕ್ಯೂ-ಲ್ಯೂರ್ ಬಲೆಗಳನ್ನು ಇರಿಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE on vines.",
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Zeugodacus cucurbitae diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "jackfruit": [
    {
      "id": "jackfruit_shoot_fruit_borer",
      "name": {
        "en": "Jackfruit Shoot & Fruit Borer",
        "kn": "ಹಲಸಿನ ಚಿಗುರು ಮತ್ತು ಹಣ್ಣು ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Borer Pest",
      "scientificName": "Diaphania caesalis",
      "affectedParts": {
        "en": "Tender shoots, buds, developing and mature fruit",
        "kn": "ಚಿಗುರು, ಮೊಗ್ಗು ಮತ್ತು ಹಲಸಿನ ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Larvae bore into tender shoots causing dieback; bore into developing jackfruits leaving entrance holes with wet gummy frass; fruit rots, deforms and drops prematurely.",
        "kn": "ಚಿಗುರುಗಳನ್ನು ಕೊರೆಯುವುದರಿಂದ ತುದಿ ಒಣಗುತ್ತದೆ; ಕಾಯಿಗಳನ್ನು ಕೊರೆದು ರಂಧ್ರದ ಬಳಿ ಅಂಟು ಮಿಶ್ರಿತ ಕಪ್ಪನೆಯ ಹಿಕ್ಕೆ ಹೊರಹಾಕುತ್ತದೆ; ಕಾಯಿ ಕೊಳೆತು ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Reddish-brown caterpillar with black pinacula and dark head. Adult moth is brownish-yellow with translucent white markings on wings.",
        "kn": "ಕಪ್ಪು ಚುಕ್ಕೆಗಳುಳ್ಳ ಕೆಂಪು-ಕಂದು ಹುಳು; ಬಿಳಿ ಮಚ್ಚೆಗಳುಳ್ಳ ಕಂದು ಚಿಟ್ಟೆ."
      },
      "lifeCycle": {
        "en": "Lays eggs on buds and fruits. Larvae feed for 15-20 days. Pupates in webbed frass inside or on fruit surface.",
        "kn": "ಕಾಯಿಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಕಾಯಿಯ ಒಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather during flowering and fruit setting (January - May).",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ವಸಂತ ಋತು."
      },
      "season": {
        "en": "January to May",
        "kn": "ಜನವರಿಯಿಂದ ಮೇ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Bag developing fruits with perforated polythene or woven gunny bags; spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಕಾಯಿಗಳಿಗೆ ಗೋಣಿಚೀಲ ಅಥವಾ ಪಾಲಿಥಿನ್ ಚೀಲ ಕಟ್ಟಿ; ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Fruit bagging: cover young developing fruits with gunny bags or polythene sleeves.",
          "kn": "ಎಳೆಯ ಹಲಸಿನ ಕಾಯಿಗಳಿಗೆ ಚೀಲ ಹೊದಿಸಿ."
        },
        "mechanical": {
          "en": "Prune and destroy bored shoots and dropped rotting fruits.",
          "kn": "ರಂಧ್ರವಾದ ಕೊಂಬೆ ಮತ್ತು ಕಾಯಿಗಳನ್ನು ಸುಟ್ಟುಹಾಕಿ."
        },
        "biological": {
          "en": "Spray Bt @ 2 g/L or 5% NSKE at flower bud stage.",
          "kn": "ಬಿಟಿ ಅಥವಾ ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "5-10 L per mature tree",
          "phi": 7,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Fruit Bagging with Gunny/Mesh bags",
          "dosage": "1 bag per fruit cluster",
          "preparation": "Tie securely around fruit base.",
          "frequency": "Once when fruit is 10 cm long"
        }
      ],
      "preventionMeasures": [
        "Fruit bagging is simple and completely prevents borer attacks",
        "Canopy sanitation"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Bengaluru"
      ],
      "cropId": "jackfruit",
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
          "dosagePerAcre": "90 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Direct spray around developing fruit stalks and buds.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (JACKFRUIT)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Diaphania caesalis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (JACKFRUIT)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Diaphania caesalis diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "jackfruit_rhizopus_rot",
      "cropId": "jackfruit",
      "name": {
        "en": "Jackfruit Rhizopus Fruit Rot",
        "kn": "ಹಲಸು ಕಾಯಿ ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Soft Rot",
      "scientificName": "Rhizopus artocarpi",
      "affectedParts": {
        "en": "Male inflorescences and young developing fruits",
        "kn": "ಗಂಡು ಹೂವು ಮತ್ತು ಎಳೆಯ ಹಲಸಿನ ಕಾಯಿ"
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
        "en": "Water-soaked soft rot starting on young fruits covered by dense white-to-black whiskery fungal growth; fruits shrivel, blacken and drop.",
        "kn": "ಎಳೆಯ ಕಾಯಿಗಳ ಮೇಲೆ ಬಿಳಿ-ಕಪ್ಪು ಕೂದಲಿನಂತಹ ಬೂಷ್ಟು ಬೆಳೆದು ಕಾಯಿ ಕೊಳೆತು ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Coarse whiskery white-grey mold studded with black pinhead sporangia on young jackfruits.",
        "kn": "ಕಾಯಿಯ ಮೇಲೆ ಕಪ್ಪು ತಲೆಯ ಕೂದಲಿನಂತಹ ಬೂಷ್ಟು."
      },
      "lifeCycle": {
        "en": "Airborne sporangiospores infect wounded or senescent male spikes.",
        "kn": "ಗಾಳಿಯ ಮೂಲಕ ಬೀಜಕಗಳು ಹರಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "Warm humid rainy periods.",
        "kn": "ಮಳೆಗಾಲದ ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "Warm humid rainy periods.",
        "kn": "ಮಳೆಗಾಲದ ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Water-soaked soft rot starting on young fruits covered by dense white-to-black whiskery fungal growth; fruits shrivel, blacken and drop.",
        "kn": "ಎಳೆಯ ಕಾಯಿಗಳ ಮೇಲೆ ಬಿಳಿ-ಕಪ್ಪು ಕೂದಲಿನಂತಹ ಬೂಷ್ಟು ಬೆಳೆದು ಕಾಯಿ ಕೊಳೆತು ಉದುರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove and bury rotting young fruits and spent male spikes.",
        "kn": "ಕೊಳೆತ ಕಾಯಿಗಳನ್ನು ತೆಗೆದು ಹೂಳಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune crowded inner branches for good sunlight and air movement.",
          "kn": "ಒಳಗಿನ ದಟ್ಟ ಕೊಂಬೆಗಳನ್ನು ಸವರಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Collect fallen rotting fruits daily.",
          "kn": "ಬಿದ್ದ ಕೊಳೆತ ಕಾಯಿಗಳನ್ನು ಪ್ರತಿದಿನ ಸಂಗ್ರಹಿಸಿ."
        },
        "biological": {
          "en": "Spray 1% Bordeaux mixture on young fruits during monsoon if needed per KVK.",
          "kn": "KVK ಸಲಹೆಯಂತೆ ಶೇ.1 ಬೋರ್ಡೋ ದ್ರಾವಣ ಬಳಸಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Rhizopus artocarpi diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "sapota": [
    {
      "id": "sapota_bud_borer",
      "name": {
        "en": "Chiku / Sapota Bud Borer",
        "kn": "ಸಪೋಟ ಮೊಗ್ಗು ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Floral Bud Borer",
      "scientificName": "Anarsia achrasella",
      "affectedParts": {
        "en": "Flower buds and tender shoots",
        "kn": "ಹೂಮೊಗ್ಗು ಮತ್ತು ಚಿಗುರು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Caterpillar webs together flower buds and tender leaves with silk and dark excreta; bores into buds making circular holes; bored buds dry up and drop without opening (shedding of floral flush).",
        "kn": "ಮೊಗ್ಗು ಮತ್ತು ಚಿಗುರೆಲೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಸೇರಿಸಿ ಗೂಡು ಕಟ್ಟಿ ಒಳಗೆ ತಿನ್ನುತ್ತದೆ; ಮೊಗ್ಗುಗಳಿಗೆ ರಂಧ್ರ ಮಾಡುವುದರಿಂದ ಹೂವುಗಳು ಅರಳದೆ ಒಣಗಿ ಉದುರುತ್ತವೆ."
      },
      "identification": {
        "en": "Tiny (6-8 mm) pinkish-brown caterpillar with black head. Adult is a small greyish-brown moth.",
        "kn": "ಸಣ್ಣ ಗುಲಾಬಿ-ಕಂದು ಬಣ್ಣದ ಹುಳು, ಕಪ್ಪು ತಲೆ."
      },
      "lifeCycle": {
        "en": "Lays eggs on floral buds. Larval stage 10-14 days. Pupates in webbed buds.",
        "kn": "ಮೊಗ್ಗುಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಗೂಡಿನೊಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Continuous flowering flushes in warm humid weather.",
        "kn": "ಹೊಸ ಚಿಗುರು ಮತ್ತು ಹೂವಾಡುವ ಸಮಯ."
      },
      "season": {
        "en": "All year round (peaks in May - June & Oct - Nov)",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Quinalphos 25% EC @ 2 ml/L or 5% NSKE at flower bud emergence.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಕ್ವಿನಾಲ್‌ಫಾಸ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune webbed bud clusters during harvesting.",
          "kn": "ಗೂಡು ಕಟ್ಟಿದ ಮೊಗ್ಗುಗಳನ್ನು ಮುರಿದು ನಾಶಮಾಡಿ."
        },
        "mechanical": {
          "en": "Light traps @ 1/acre to attract adult moths.",
          "kn": "ಬೆಳಕಿನ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis @ 2 g/L at bud break.",
          "kn": "ಬಿಟಿ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "5-8 L per tree",
          "phi": 7,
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
          "preparation": "Spray at flower bud initiation.",
          "frequency": "Twice at 15-day intervals"
        }
      ],
      "preventionMeasures": [
        "Regular tree pruning to facilitate spray penetration",
        "Light traps"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "sapota",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Coragen"
          ],
          "dosagePerLitre": "0.3 ml/L",
          "dosagePerAcre": "90 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target early bud stage.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (SAPOTA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Anarsia achrasella diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (SAPOTA)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Anarsia achrasella diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "sapota_leaf_spot",
      "cropId": "sapota",
      "name": {
        "en": "Sapota Leaf Spot (Phaeophleospora)",
        "kn": "ಸಪೋಟ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Spot",
      "scientificName": "Phaeophleospora indica",
      "affectedParts": {
        "en": "Leaves",
        "kn": "ಸಪೋಟ ಎಲೆಗಳು"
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
        "en": "Numerous small circular pinkish-brown spots with whitish centers on leaves; heavy infection causes yellowing and premature leaf drop.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಮಧ್ಯಭಾಗದ ಕಂದು-ಗುಲಾಬಿ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿ ಎಲೆ ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Small circular spots with distinct pale/whitish centers on sapota leaves.",
        "kn": "ಬಿಳಿ ಮಧ್ಯಭಾಗದ ಸಣ್ಣ ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Conidia spread by rain splash.",
        "kn": "ಮಳೆ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High humidity and monsoon rains.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "High humidity and monsoon rains.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Numerous small circular pinkish-brown spots with whitish centers on leaves; heavy infection causes yellowing and premature leaf drop.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಮಧ್ಯಭಾಗದ ಕಂದು-ಗುಲಾಬಿ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿ ಎಲೆ ಉದುರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune lower crowded branches.",
        "kn": "ಕೆಳಗಿನ ದಟ್ಟ ಕೊಂಬೆಗಳನ್ನು ಸವರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Grow tolerant varieties (e.g., Cricket Ball / Kalipatti spacing); proper nutrition.",
          "kn": "ಸರಿಯಾದ ಅಂತರ ಮತ್ತು ಪೋಷಣೆ ನೀಡಿ."
        },
        "mechanical": {
          "en": "Collect and compost/burn fallen leaves.",
          "kn": "ಬಿದ್ದ ಎಲೆಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸಿ."
        },
        "biological": {
          "en": "Spray Pseudomonas fluorescens @ 5 g/L.",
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Phaeophleospora indica diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "orange": [
    {
      "id": "orange_citrus_psylla",
      "name": {
        "en": "Citrus Psylla (Greening / Huanglongbing vector)",
        "kn": "ಕಿತ್ತಳೆ ಸಿಲ್ಲಾ ನುಸಿ / ಹಸಿರು ನಂಜು ರೋಗ ವಾಹಕ"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest & Virus Vector",
      "scientificName": "Diaphorina citri",
      "affectedParts": {
        "en": "Tender flushes, leaves, shoots and buds",
        "kn": "ಎಳೆಯ ಚಿಗುರು, ಎಲೆಗಳು ಮತ್ತು ಮೊಗ್ಗುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Nymphs and adults suck sap from tender shoots causing curling, crinkling and leaf distortion; produces white waxy ribbon-like excretion; deadly vector transmitting Candidatus Liberibacter asiaticus (Citrus Greening / Huanglongbing) leading to yellow shoots, asymmetric chlorosis and tree decline.",
        "kn": "ಚಿಗುರಿನಿಂದ ರಸ ಹೀರುವುದರಿಂದ ಎಲೆಗಳು ಮುದುಡುತ್ತವೆ; ಬಿಳಿ ಮೇಣದಂತಹ ದ್ರವ ಸ್ರವಿಸುತ್ತದೆ; ಮಾರಣಾಂತಿಕ ಹಸಿರು ನಂಜು ರೋಗವನ್ನು (ಹುಆಂಗ್‌ಲಾಂಗ್‌ಬಿಂಗ್) ಹರಡುತ್ತದೆ."
      },
      "identification": {
        "en": "Adult rests on twigs at characteristic 45-degree angle with tail up. Nymphs are flat, yellowish-orange with red eyes.",
        "kn": "ಕೊಂಬೆಯ ಮೇಲೆ ೪೫ ಡಿಗ್ರಿ ಕೋನದಲ್ಲಿ ಬಾಲವನ್ನು ಮೇಲಕ್ಕೆತ್ತಿ ಕುಳಿತುಕೊಳ್ಳುವ ಸಣ್ಣ ಕೀಟ."
      },
      "lifeCycle": {
        "en": "Lays tiny orange almond-shaped eggs tucked in unrolling leaf tips. Nymphal stage 12-15 days.",
        "kn": "ಚಿಗುರಿನ ತುದಿಯಲ್ಲಿ ಕಿತ್ತಳೆ ಬಣ್ಣದ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Spring and monsoon flushes (February-March and July-August).",
        "kn": "ಹೊಸ ಚಿಗುರು ಮೂಡುವ ವಸಂತ ಮತ್ತು ಮಳೆಗಾಲ."
      },
      "season": {
        "en": "Flush periods (Feb-March & July-Aug)",
        "kn": "ಫೆಬ್ರವರಿ-ಮಾರ್ಚ್ ಮತ್ತು ಜುಲೈ-ಆಗಸ್ಟ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Thiamethoxam 25% WG @ 0.3 g/L or Imidacloprid 17.8% SL @ 0.3 ml/L or Dimethoate 30% EC @ 1.7 ml/L at flush emergence.",
        "kn": "ಹೊಸ ಚಿಗುರು ಬಂದ ತಕ್ಷಣ ಥಯಾಮೆಥೋಕ್ಸಾಮ್ ಅಥವಾ ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Synchronize vegetative flushing through regulated pruning and irrigation.",
          "kn": "ಒಂದೇ ಸಮನಾಗಿ ಚಿಗುರು ಬರುವಂತೆ ನೀರಾವರಿ ನಿಯಂತ್ರಿಸಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 15 traps/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve and release ectoparasitoid Tamarixia radiata; spray Beauveria bassiana @ 5 g/L.",
          "kn": "ಟಮಾರಿಕ್ಸಿಯಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "tradeName": "Actara",
          "dosage": "0.3",
          "unit": "g/L",
          "waterVolume": "4-6 L per tree",
          "phi": 15,
          "safetyNotes": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm + Surfactant",
          "dosage": "3 ml/L",
          "preparation": "Spray thoroughly reaching all shoot tips.",
          "frequency": "Every 8 days during flushing"
        }
      ],
      "preventionMeasures": [
        "Only plant certified disease-free nursery budlings",
        "Eradicate psyllid vector immediately on detection"
      ],
      "references": [
        "ICAR-CCRI Nagpur",
        "UAS Bengaluru Kodagu Mandarin Guidelines"
      ],
      "cropId": "orange",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Thiamethoxam 25% WG",
          "formulation": "EC",
          "exampleBrands": [
            "Actara"
          ],
          "dosagePerLitre": "0.3 g/L",
          "dosagePerAcre": "90 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ವಿಷಕಾರಿ; ಹೂ ಬಿಡುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ. ಬೀಜೋಪಚಾರಕ್ಕೆ ಬಳಸಿದರೆ ಸಸಿ ಹಂತದಲ್ಲಿ ಸುರಕ್ಷಿತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
          },
          "cautions": {
            "en": "Apply as soon as new flushes break.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CCRI Nagpur",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ORANGE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Diaphorina citri diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru Kodagu Mandarin Guidelines",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (ORANGE)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Diaphorina citri diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "orange_citrus_canker",
      "cropId": "orange",
      "name": {
        "en": "Citrus Canker (Mandarin / Orange)",
        "kn": "ಕಿತ್ತಳೆ ಕ್ಯಾಂಕರ್ (ಗಜನಿಂಬೆ ಚುಕ್ಕೆ) ರೋಗ"
      },
      "type": "disease",
      "problemType": "bacterial_disease",
      "pestCategory": "Bacterial Canker",
      "scientificName": "Xanthomonas citri subsp. citri",
      "affectedParts": {
        "en": "Leaves, twigs and fruits",
        "kn": "ಎಲೆ, ರೆಂಬೆ ಮತ್ತು ಹಣ್ಣುಗಳು"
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
        "en": "Raised, corky, crater-like tan-brown lesions surrounded by bright yellow chlorotic halos on leaves, twigs, and fruits.",
        "kn": "ಎಲೆ, ರೆಂಬೆ ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಹಳದಿ ಅಂಚಿನ ಉಬ್ಬಿದ ಗಡಸು ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Diagnostic raised corky crater lesions with yellow halos on both leaf surfaces.",
        "kn": "ಹಳದಿ ಅಂಚಿನ ಉಬ್ಬಿದ ಗಡಸು ಕಲೆಗಳು."
      },
      "lifeCycle": {
        "en": "Bacteria ooze in rain and enter via stomata or citrus leaf-miner wounds.",
        "kn": "ಮಳೆ ನೀರು ಮತ್ತು ಎಲೆ ಕೊರೆಯುವ ಹುಳುವಿನ ಗಾಯಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm rainy seasons + citrus leaf miner infestation.",
        "kn": "ಮಳೆಗಾಲ ಮತ್ತು ಎಲೆ ಸುರಂಗ ಕೀಟದ ಬಾಧೆ."
      },
      "likelyCauses": {
        "en": "Warm rainy seasons + citrus leaf miner infestation.",
        "kn": "ಮಳೆಗಾಲ ಮತ್ತು ಎಲೆ ಸುರಂಗ ಕೀಟದ ಬಾಧೆ."
      },
      "damageCharacteristics": {
        "en": "Raised, corky, crater-like tan-brown lesions surrounded by bright yellow chlorotic halos on leaves, twigs, and fruits.",
        "kn": "ಎಲೆ, ರೆಂಬೆ ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಹಳದಿ ಅಂಚಿನ ಉಬ್ಬಿದ ಗಡಸು ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune infected twigs before monsoon and control citrus leaf miner.",
        "kn": "ರೋಗಗ್ರಸ್ತ ರೆಂಬೆ ಕತ್ತರಿಸಿ ಮತ್ತು ಎಲೆ ಸುರಂಗ ಕೀಟ ನಿಯಂತ್ರಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Use disease-free nursery grafts; windbreaks around orchard.",
          "kn": "ರೋಗಮುಕ್ತ ಸಸಿ ಬಳಸಿ ಮತ್ತು ಗಾಳಿ ತಡೆ ಮರಗಳನ್ನು ಬೆಳೆಸಿ."
        },
        "mechanical": {
          "en": "Prune and burn all cankered shoots during dry season.",
          "kn": "ಒಣ ಹವೆಯಲ್ಲಿ ಕ್ಯಾಂಕರ್ ರೆಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಡಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE against leaf miner + 1% Bordeaux mixture per KVK.",
          "kn": "ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಮತ್ತು ಬೋರ್ಡೋ ದ್ರಾವಣ ಬಳಸಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Xanthomonas citri subsp. citri diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "lemon": [
    {
      "id": "lemon_citrus_canker",
      "name": {
        "en": "Citrus Canker in Lemon / Acid Lime",
        "kn": "ನಿಂಬೆ ಗಜರೋಗ / ಸಿಟ್ರಸ್ ಕ್ಯಾಂಕರ್ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Bacterial Canker",
      "scientificName": "Xanthomonas citri subsp. citri",
      "affectedParts": {
        "en": "Leaves, twigs, thorns, and green fruits",
        "kn": "ಎಲೆಗಳು, ಮುಳ್ಳುಗಳು, ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Raised, rough, corky brownish necrotic lesions with crater-like depression in center and yellow chlorotic halo on leaves; lesions turn leaves yellow causing defoliation; rough corky scab-like cankers on fruit skin reducing market value; twig dieback.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಉಬ್ಬಿದ ಒರಟಾದ ಕಾರ್ಕಿನಂತಹ ಕಂದು ಗುಳ್ಳೆಗಳು ಮೂಡಿ ಹಳದಿ ಬಳೆ ಸುತ್ತುವರಿದಿರುತ್ತದೆ; ಕಾಯಿಗಳ ಮೇಲೆ ಒರಟಾದ ಕಜ್ಜಿ ಗುಳ್ಳೆಗಳು (ಕ್ಯಾಂಕರ್) ಮೂಡುತ್ತವೆ; ಕೊಂಬೆಗಳು ಒಣಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Rough corky crater-like pustules on both leaf surfaces; prominent yellow halo around leaf spots; unblemished fruit pulp inside despite scabby rind.",
        "kn": "ಎಲೆ ಮತ್ತು ಕಾಯಿಯ ಮೇಲೆ ಜ್ವಾಲಾಮುಖಿಯ ಕೊಂಡದಂತಹ ಒರಟಾದ ಗುಳ್ಳೆಗಳು (ಗಜರೋಗ)."
      },
      "lifeCycle": {
        "en": "Bacterium overwinters in twig cankers. Splashes of rain and wind transmit cells. Citrus leaf miner mines serve as entry wounds.",
        "kn": "ಕೊಂಬೆಯ ಗಾಯಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆ ಮತ್ತು ಎಲೆ ಸುರಂಗ ಹುಳು ಮಾಡಿದ ಗಾಯಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (25-35°C) with wind-driven rain, and heavy infestation of citrus leaf miner.",
        "kn": "ಮಳೆಗಾಲದ ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಬಿರುಗಾಳಿ."
      },
      "season": {
        "en": "Monsoon and Post-monsoon",
        "kn": "ಮುಂಗಾರು ಮಳೆಗಾಲ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Prune cankered twigs before monsoon; spray Streptocycline (0.5 g/L) + Copper Oxychloride (2.5 g/L) or Bordeaux mixture (1%).",
        "kn": "ಒಣಗಿದ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ; ಸ್ಟ್ರೆಪ್ಟೊಸೈಕ್ಲಿನ್ + ತಾಮ್ರದ ಶಿಲೀಂಧ್ರನಾಶಕ (ಬ್ಲೈಟಾಕ್ಸ್) ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Prune and burn cankered twigs before monsoon showers; establish tall windbreak trees (casuarina, bamboo) around lime orchard.",
          "kn": "ಮಳೆಗಾಲಕ್ಕೆ ಮುನ್ನ ರೋಗಪೀಡಿತ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ; ತೋಟದ ಸುತ್ತ ಗಾಳಿ ತಡೆ ಮರಗಳನ್ನು ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Strictly control Citrus Leaf Miner (Phyllocnistis citrella) whose feeding galleries allow bacteria to enter.",
          "kn": "ಎಲೆ ಸುರಂಗ ಹುಳುವನ್ನು ಕಡ್ಡಾಯವಾಗಿ ನಿಯಂತ್ರಿಸಿ."
        },
        "biological": {
          "en": "Foliar spray of antagonistic Pseudomonas fluorescens @ 5 g/L.",
          "kn": "ಸ್ಯೂಡೋಮೊನಾಸ್ ಜೈವಿಕ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Streptocycline 90:10",
          "tradeName": "Streptocycline",
          "dosage": "0.5",
          "unit": "g/L",
          "waterVolume": "4-5 L per tree (tank mixed with COC 2.5 g/L)",
          "phi": 15,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Blue Label"
        },
        {
          "activeIngredient": "Copper Oxychloride 50% WP",
          "tradeName": "Blitox",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "4-5 L per tree",
          "phi": 15,
          "safetyNotes": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "1% Bordeaux Mixture",
          "dosage": "10 g Copper Sulfate + 10 g Lime / L",
          "preparation": "Apply 3 sprays: February (after pruning), June (monsoon start), and October.",
          "frequency": "3 seasonal sprays"
        }
      ],
      "preventionMeasures": [
        "Pruning of diseased twigs in dry season (January-February)",
        "Windbreak trees reduce rain splash spread by 70%"
      ],
      "references": [
        "ICAR-CCRI Nagpur",
        "UAS Dharwad Vijayapura Lime Zone"
      ],
      "cropId": "lemon",
      "problemType": "bacterial_disease",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Streptocycline 90:10",
          "formulation": "EC",
          "exampleBrands": [
            "Streptocycline"
          ],
          "dosagePerLitre": "0.5 g/L",
          "dosagePerAcre": "150 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Apply immediately after flush emergence and after rain storms.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        },
        {
          "activeIngredient": "Copper Oxychloride 50% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Blitox"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "750 g in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "48 hours (Restricted re-entry due to organophosphate / heavy contact chemistry)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Provides protective copper film on foliage and developing fruits.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CCRI Nagpur",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (LEMON)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Xanthomonas citri subsp. citri diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Vijayapura Lime Zone",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (LEMON)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Xanthomonas citri subsp. citri diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "lemon_citrus_butterfly",
      "cropId": "lemon",
      "name": {
        "en": "Citrus Butterfly (Lemon Caterpillar)",
        "kn": "ನಿಂಬೆ ಚಿಟ್ಟೆ ಹುಳು (ಎಲೆ ತಿನ್ನುವ ಹುಳು)"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Defoliating Caterpillar",
      "scientificName": "Papilio demoleus",
      "affectedParts": {
        "en": "Young leaves and nursery seedlings",
        "kn": "ಎಳೆಯ ಎಲೆಗಳು ಮತ್ತು ನರ್ಸರಿ ಸಸಿಗಳು"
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
        "en": "Caterpillars devour tender leaves from margins inward, leaving only midribs; severe defoliation in nurseries.",
        "kn": "ಹುಳುಗಳು ಎಳೆಯ ಎಲೆಗಳನ್ನು ಅಂಚಿನಿಂದ ತಿಂದು ಕೇವಲ ಮಧ್ಯ ನರವನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Young larvae resemble bird droppings; older larvae are green with brown oblique bands and fork-like red osmeterium.",
        "kn": "ಎಳೆಯ ಹುಳು ಪಕ್ಷಿಯ ಹಿಕ್ಕೆಯಂತೆ, ಬೆಳೆದ ಹುಳು ಹಸಿರು ಬಣ್ಣದಲ್ಲಿರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Swallowtail butterfly lays round pale eggs on tender flush.",
        "kn": "ಚಿಟ್ಟೆಗಳು ಎಳೆಯ ಚಿಗುರಿನ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತವೆ."
      },
      "favourableConditions": {
        "en": "New vegetative flush during monsoon and post-monsoon.",
        "kn": "ಹೊಸ ಚಿಗುರು ಬರುವ ಸಮಯ."
      },
      "likelyCauses": {
        "en": "New vegetative flush during monsoon and post-monsoon.",
        "kn": "ಹೊಸ ಚಿಗುರು ಬರುವ ಸಮಯ."
      },
      "damageCharacteristics": {
        "en": "Caterpillars devour tender leaves from margins inward, leaving only midribs; severe defoliation in nurseries.",
        "kn": "ಹುಳುಗಳು ಎಳೆಯ ಎಲೆಗಳನ್ನು ಅಂಚಿನಿಂದ ತಿಂದು ಕೇವಲ ಮಧ್ಯ ನರವನ್ನು ಮಾತ್ರ ಉಳಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Hand-pick and destroy caterpillars in nurseries and young orchards.",
        "kn": "ನರ್ಸರಿಯಲ್ಲಿ ಹುಳುಗಳನ್ನು ಕೈಯಿಂದ ಆರಿಸಿ ನಾಶಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Keep orchards weed-free.",
          "kn": "ತೋಟವನ್ನು ಕಳೆಮುಕ್ತವಾಗಿಡಿ."
        },
        "mechanical": {
          "en": "Hand-collect eggs and larvae.",
          "kn": "ಮೊಟ್ಟೆ ಮತ್ತು ಹುಳುಗಳನ್ನು ಕೈಯಿಂದ ಸಂಗ್ರಹಿಸಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis (Bt) @ 2 g/L or 5% NSKE.",
          "kn": "ಬಿಟಿ 2 ಗ್ರಾಂ/ಲೀ ಅಥವಾ ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Papilio demoleus diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "pineapple": [
    {
      "id": "pineapple_mealybug",
      "name": {
        "en": "Pineapple Mealybug (Mealybug Wilt vector)",
        "kn": "ಅನಾನಸ್ ಹಿಟ್ಟು ತಿಗಣೆ / ಸೊರಗು ರೋಗ ವಾಹಕ"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest & Wilt Vector",
      "scientificName": "Dysmicoccus brevipes",
      "affectedParts": {
        "en": "Roots, lower leaf axils, fruit base",
        "kn": "ಬೇರುಗಳು, ಎಲೆಯ ಬುಡ ಮತ್ತು ಕಾಯಿಯ ಕೆಳಭಾಗ"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Colonies of white cottony mealybugs in lower leaf axils and root zone; transmit Pineapple Mealybug Wilt-associated Ampelovirus (PMWaV) causing characteristic wilt: roots rot, outer leaves turn bright pinkish-bronze, curl backwards, lose turgidity and dry up; fruits remain stunted.",
        "kn": "ಎಲೆಯ ಬುಡ ಮತ್ತು ಬೇರುಗಳಲ್ಲಿ ಬಿಳಿ ಹತ್ತಿಯಂತಹ ಹಿಟ್ಟು ತಿಗಣೆಗಳು ಆವರಿಸುತ್ತವೆ; ಗಿಡದ ಎಲೆಗಳು ತುದಿಯಿಂದ ಕೆಂಪು-ಗುಲಾಬಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಒಣಗುತ್ತವೆ (ಹಿಟ್ಟುತಿಗಣೆ ಸೊರಗು ರೋಗ)."
      },
      "identification": {
        "en": "Oval, soft-bodied insect (2-3 mm) covered with white mealy wax powder with short lateral wax filaments. Tended actively by fire ants.",
        "kn": "ಬಿಳಿ ಹಿಟ್ಟಿನ ಪುಡಿ ಹೊದ್ದ ಸಣ್ಣ ದುಂಡಗಿನ ಕೀಟ; ಇರುವೆಗಳ ಜೊತೆಗೂಡಿ ಬದುಕುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Parthenogenetic and ovoviviparous. Nymphs crawl to establish colonies in axils and roots.",
        "kn": "ಎಲೆಯ ಸಂದಿನಲ್ಲಿ ಸಂತಾನೋತ್ಪತ್ತಿ ಮಾಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather and presence of attendant ants.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಇರುವೆಗಳ ಉಪಟಳ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Dip suckers in Chlorpyrifos 20% EC @ 2.5 ml/L before planting; spray/drench base with Imidacloprid 17.8% SL @ 0.4 ml/L or Spirotetramat 15.31% OD @ 0.8 ml/L; control attendant ants.",
        "kn": "ನಾಟಿಗೆ ಮುನ್ನ ಸಸಿಗಳನ್ನು ಕೀಟನಾಶಕದಲ್ಲಿ ಅದ್ದಿ ನೆಡಿ; ಬುಡಕ್ಕೆ ಇಮಿಡಾಕ್ಲೋಪ್ರಿಡ್ ಸುರಿಯಿರಿ; ಇರುವೆಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Sucker dipping in insecticide prior to planting; deep ploughing to destroy ant nests.",
          "kn": "ಬಿತ್ತನೆ ಸಸಿಗಳನ್ನು ಕೀಟನಾಶಕದಲ್ಲಿ ಅದ್ದಿ ನೆಡಿ; ಇರುವೆ ಗೂಡುಗಳನ್ನು ನಾಶಮಾಡಿ."
        },
        "mechanical": {
          "en": "Destruction of ant trails along field borders.",
          "kn": "ಇರುವೆಗಳ ಹಾದಿಯನ್ನು ಮುಚ್ಚಿ."
        },
        "biological": {
          "en": "Conserve encyrtid parasitoids (Anagyrus ananatis); spray Verticillium lecanii @ 5 g/L.",
          "kn": "ವರ್ಟಿಸಿಲಿಯಮ್ ಜೈವಿಕ ಶಿಲೀಂಧ್ರ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Imidacloprid 17.8% SL",
          "tradeName": "Confidor",
          "dosage": "0.4",
          "unit": "ml/L",
          "waterVolume": "Leaf axil pouring / basal drench (100 ml per plant)",
          "phi": 30,
          "safetyNotes": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm + Soapnut solution",
          "dosage": "3 ml/L",
          "preparation": "Pour into inner leaf axils.",
          "frequency": "Repeat after 15 days"
        }
      ],
      "preventionMeasures": [
        "Pre-planting sucker dip is compulsory",
        "Control attendant ant colonies around borders"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "KAU Pineapple Research Station Vazhakulam"
      ],
      "cropId": "pineapple",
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
          "dosagePerLitre": "0.4 ml/L",
          "dosagePerAcre": "120 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "30 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Neonicotinoid systemic. Toxic to honeybees; avoid spraying blooming plants. Pre-sowing seed dressings provide early sap-sucking protection with zero aerial drift risk.",
            "kn": "ಜೇನುನೊಣಗಳಿಗೆ ವಿಷಕಾರಿ; ಹೂ ಬಿಡುವಾಗ ಸಿಂಪಡಿಸಬೇಡಿ. ಬೀಜೋಪಚಾರಕ್ಕೆ ಬಳಸಿದರೆ ಸಸಿ ಹಂತದಲ್ಲಿ ಸುರಕ್ಷಿತ ರಕ್ಷಣೆ ನೀಡುತ್ತದೆ."
          },
          "cautions": {
            "en": "Direct spray into leaf whorls and heart.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (PINEAPPLE)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Dysmicoccus brevipes diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "KAU Pineapple Research Station Vazhakulam",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (PINEAPPLE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Dysmicoccus brevipes diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "pineapple_heart_rot",
      "cropId": "pineapple",
      "name": {
        "en": "Pineapple Heart Rot",
        "kn": "ಅನಾನಸ್ ಹೃದಯ ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Crown Rot",
      "scientificName": "Phytophthora nicotianae / P. cinnamomi",
      "affectedParts": {
        "en": "Central whorl (heart) and roots",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಮತ್ತು ಬೇರುಗಳು"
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
        "en": "Central whorl leaves turn yellow-brown and rot at the base with foul odor; central leaves pull out effortlessly.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಎಲೆಗಳು ಹಳದಿ-ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಬುಡ ಕೊಳೆತು ಸುಲಭವಾಗಿ ಕಿತ್ತುಬರುತ್ತವೆ."
      },
      "identification": {
        "en": "Foul-smelling soft basal rot of central heart leaves.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಬುಡ ಕೊಳೆತು ವಾಸನೆ ಬರುವುದು."
      },
      "lifeCycle": {
        "en": "Soil-borne zoospores splash into crown during heavy rain.",
        "kn": "ಮಣ್ಣಿನಿಂದ ಮಳೆ ಹನಿಗಳ ಮೂಲಕ ಸುಳಿಗೆ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Poorly drained soils and heavy rainfall.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಭಾರಿ ಮಳೆ."
      },
      "likelyCauses": {
        "en": "Poorly drained soils and heavy rainfall.",
        "kn": "ನೀರು ನಿಲ್ಲುವ ಮಣ್ಣು ಮತ್ತು ಭಾರಿ ಮಳೆ."
      },
      "damageCharacteristics": {
        "en": "Central whorl leaves turn yellow-brown and rot at the base with foul odor; central leaves pull out effortlessly.",
        "kn": "ಮಧ್ಯದ ಸುಳಿ ಎಲೆಗಳು ಹಳದಿ-ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಬುಡ ಕೊಳೆತು ಸುಲಭವಾಗಿ ಕಿತ್ತುಬರುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Drain standing water immediately; remove and destroy rotten plants.",
        "kn": "ನಿಂತ ನೀರನ್ನು ಹೊರಹಾಕಿ; ಕೊಳೆತ ಗಿಡಗಳನ್ನು ತೆಗೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant on raised beds; avoid soil falling into central whorl during planting.",
          "kn": "ಎತ್ತರದ ಮಡಿಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Rogue out infected suckers.",
          "kn": "ಸೋಂಕಿತ ಕಂದುಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
        },
        "biological": {
          "en": "Dip suckers in Trichoderma harzianum slurry before planting.",
          "kn": "ನಾಟಿಗೆ ಮುನ್ನ ಟ್ರೈಕೋಡರ್ಮಾ ದ್ರಾವಣದಲ್ಲಿ ಅದ್ದಿ."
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Phytophthora nicotianae / P. cinnamomi diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "dragon_fruit": [
    {
      "id": "dragon_fruit_stem_canker",
      "name": {
        "en": "Stem Canker / Anthracnose in Dragon Fruit",
        "kn": "ಡ್ರ್ಯಾಗನ್ ಹಣ್ಣು ಕಾಂಡದ ಕಜ್ಜಿ / ಕ್ಯಾಂಕರ್ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Canker",
      "scientificName": "Neoscytalidium dimidiatum / Colletotrichum gloeosporioides",
      "affectedParts": {
        "en": "Cladodes (green fleshy stems) and fruits",
        "kn": "ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Tiny circular yellow spots on green fleshy stems that turn into sunken reddish-brown to orange-brown blisters with raised centers; lesions coalesce into large corky gray-white cankers causing rotting of cladode flesh; circular sunken spots on fruit surface.",
        "kn": "ಹಸಿರು ಕಾಂಡದ ಮೇಲೆ ಹಳದಿ ಚುಕ್ಕೆಗಳು ಮೂಡಿ ಕಿತ್ತಳೆ-ಕಂದು ಬಣ್ಣದ ಗುಳ್ಳೆಗಳಾಗುತ್ತವೆ; ನಂತರ ಒರಟಾದ ಬೂದು ಬಣ್ಣದ ಕ್ಯಾಂಕರ್ ಕಜ್ಜಿಗಳಾಗಿ ಕಾಂಡದ ತಿರುಳು ಕೊಳೆಯುತ್ತದೆ; ಹಣ್ಣಿನ ಮೇಲೂ ಕಪ್ಪು ಕಲೆಗಳು ಉಂಟಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Raised orange-brown pustules with pycnidia; extensive grey corky stem cracking.",
        "kn": "ಕಾಂಡದ ಮೇಲೆ ಕಿತ್ತಳೆ-ಕಂದು ಬಣ್ಣದ ಗುಳ್ಳೆಗಳು ಮತ್ತು ಬಿರುಕುಗಳು."
      },
      "lifeCycle": {
        "en": "Survives in infected fleshy stem tissues. Spread by rain splashes and contaminated pruning shears.",
        "kn": "ಕೊಳೆತ ಕಾಂಡದಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆಯ ಹನಿ ಮತ್ತು ಕತ್ತರಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid temperatures (28-32°C) with continuous wet conditions and morning fog.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ನಿರಂತರ ಮಳೆ."
      },
      "season": {
        "en": "Monsoon and Post-monsoon (June to October)",
        "kn": "ಜೂನ್ ನಿಂದ ಅಕ್ಟೋಬರ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Prune and burn infected stem joints; swab cut surfaces with Copper Oxychloride paste; spray Difenoconazole 25% EC @ 1 ml/L or Azoxystrobin 23% SC @ 1 ml/L.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಕಾಂಡದ ಭಾಗಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ; ಗಾಯಗಳಿಗೆ ಬೋರ್ಡೋ ಪೇಸ್ಟ್ ಹಚ್ಚಿ; ಡೈಫೆನೊಕೊನಾಜೋಲ್ ಅಥವಾ ಅಜೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Strict sanitation: prune affected cladodes during dry sunny days; avoid sprinkler irrigation hitting stems.",
          "kn": "ಬಿಸಿಲು ಇರುವ ದಿನಗಳಲ್ಲಿ ರೋಗಗ್ರಸ್ತ ಕೊಂಬೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ; ತುಂತುರು ನೀರಾವರಿ ಬೇಡ."
        },
        "mechanical": {
          "en": "Disinfect pruning shears with 70% alcohol or 1% sodium hypochlorite between plants.",
          "kn": "ಕತ್ತರಿಯನ್ನು ಆಲ್ಕೋಹಾಲ್ ಅಥವಾ ಡೆಟ್ಟಾಲ್ ನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ."
        },
        "biological": {
          "en": "Foliar spray of Bacillus subtilis or Trichoderma viride @ 5 g/L preventively.",
          "kn": "ಬ್ಯಾಸಿಲಸ್ ಸಬ್ಟಿಲಿಸ್ ಅಥವಾ ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Difenoconazole 25% EC",
          "tradeName": "Score",
          "dosage": "1.0",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 14,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "1% Bordeaux Mixture",
          "dosage": "10 g/L",
          "preparation": "Apply after seasonal pruning and at onset of monsoon.",
          "frequency": "Monthly during rainy season"
        }
      ],
      "preventionMeasures": [
        "Sterilize pruning tools",
        "Avoid overhead irrigation wetting fleshy cladodes"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "ICAR-CCARI Goa Dragon Fruit Guidelines"
      ],
      "cropId": "dragon_fruit",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Difenoconazole 25% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Score"
          ],
          "dosagePerLitre": "1.0 ml/L",
          "dosagePerAcre": "300 ml in orchard spray volume",
          "applicationMethod": "Foliar spray with high pressure orchard sprayer ensuring canopy coverage",
          "phi": "14 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Systemic triazole with excellent curative activity.",
            "kn": "ಹಣ್ಣು ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ನಿಗದಿತ ದಿನಗಳವರೆಗೆ ಕಾಯಿರಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (DRAGON_FRUIT)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Neoscytalidium dimidiatum / Colletotrichum gloeosporioides diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "ICAR-CCARI Goa Dragon Fruit Guidelines",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (DRAGON_FRUIT)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Neoscytalidium dimidiatum / Colletotrichum gloeosporioides diagnostics, life history, and fruit orchard management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals on fruit crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "dragon_fruit_aphids",
      "cropId": "dragon_fruit",
      "name": {
        "en": "Dragon Fruit Aphids & Mealybugs",
        "kn": "ಡ್ರ್ಯಾಗನ್ ಫ್ರೂಟ್ ಹೇನು ಮತ್ತು ಹಿಟ್ಟು ತಿಗಣೆ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Sucking Pest",
      "scientificName": "Aphis gossypii / Planococcus citri",
      "affectedParts": {
        "en": "Tender cladode tips, flower buds and fruit bracts",
        "kn": "ಎಳೆಯ ಕಾಂಡ, ಮೊಗ್ಗು ಮತ್ತು ಹಣ್ಣಿನ ಪಕಳೆಗಳು"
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
        "en": "Colonies of dark aphids or white mealybugs cluster on tender shoots and flower buds, causing bud drop, distortion, and black sooty mold.",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮತ್ತು ಹೂಮೊಗ್ಗುಗಳ ಮೇಲೆ ಹೇನು ಅಥವಾ ಬಿಳಿ ತಿಗಣೆಗಳು ಕುಳಿತು ರಸ ಹೀರುತ್ತವೆ ಮತ್ತು ಕಪ್ಪು ಬೂಷ್ಟು ಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Soft-bodied clusters on succulent cladode tips attended by ants.",
        "kn": "ಎಳೆಯ ತುದಿಗಳಲ್ಲಿ ಹೇನು/ತಿಗಣೆ ಗುಂಪುಗಳು."
      },
      "lifeCycle": {
        "en": "Rapid parthenogenetic reproduction in warm weather.",
        "kn": "ಬೆಚ್ಚಗಿನ ಹವೆಯಲ್ಲಿ ವೇಗವಾಗಿ ವೃದ್ಧಿಯಾಗುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Flush growth and ant activity.",
        "kn": "ಹೊಸ ಚಿಗುರು ಮತ್ತು ಇರುವೆಗಳ ಚಲನವಲನ."
      },
      "likelyCauses": {
        "en": "Flush growth and ant activity.",
        "kn": "ಹೊಸ ಚಿಗುರು ಮತ್ತು ಇರುವೆಗಳ ಚಲನವಲನ."
      },
      "damageCharacteristics": {
        "en": "Colonies of dark aphids or white mealybugs cluster on tender shoots and flower buds, causing bud drop, distortion, and black sooty mold.",
        "kn": "ಎಳೆಯ ಚಿಗುರು ಮತ್ತು ಹೂಮೊಗ್ಗುಗಳ ಮೇಲೆ ಹೇನು ಅಥವಾ ಬಿಳಿ ತಿಗಣೆಗಳು ಕುಳಿತು ರಸ ಹೀರುತ್ತವೆ ಮತ್ತು ಕಪ್ಪು ಬೂಷ್ಟು ಬರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Wash colonies with water jet and spray Neem oil 3 ml/L.",
        "kn": "ನೀರಿನಿಂದ ತೊಳೆದು ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Control ants at pole bases; avoid excess nitrogen.",
          "kn": "ಕಂಬದ ಬುಡದಲ್ಲಿ ಇರುವೆ ನಿಯಂತ್ರಿಸಿ."
        },
        "mechanical": {
          "en": "Brush off localized mealybug clusters.",
          "kn": "ತಿಗಣೆ ಗುಂಪುಗಳನ್ನು ಬ್ರಷ್‌ನಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ."
        },
        "biological": {
          "en": "Conserve ladybird beetles and green lacewings.",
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
        "ICAR-IIHR Bengaluru"
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "Horticultural & Vegetable Crop Protection Package",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Aphis gossypii / Planococcus citri diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ]
};

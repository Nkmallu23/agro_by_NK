// AgroGuide Comprehensive Crop Pests & Diseases Module: vegetablesPests
module.exports = {
  "tomato": [
    {
      "id": "tomato_fruit_borer",
      "name": {
        "en": "Tomato Fruit Borer",
        "kn": "ಟೊಮೇಟೊ ಕಾಯಿ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Foliar & Fruit Borer",
      "scientificName": "Helicoverpa armigera",
      "affectedParts": {
        "en": "Foliage, flowers, flower buds, green and ripening fruit",
        "kn": "ಎಲೆ, ಹೂವು, ಮೊಗ್ಗು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Defoliated leaves and bored terminal shoots during vegetative growth; circular holes bored into green/ripe tomatoes; caterpillar feeds with head inside fruit and body exposed.",
        "kn": "ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಚಿಗುರು ಮತ್ತು ಎಲೆಗಳನ್ನು ತಿನ್ನುವುದು; ಕಾಯಿಗಳಲ್ಲಿ ದುಂಡಗಿನ ರಂಧ್ರ ಮಾಡಿ ಕಾಲು ಭಾಗವನ್ನು ಒಳಗೆ ತೂರಿಸಿ ತಿನ್ನುತ್ತದೆ."
      },
      "identification": {
        "en": "Greenish-brown striped caterpillar with wavy lateral bands. Moth is yellowish-brown with dark speck on forewing.",
        "kn": "ಹಸಿರು-ಕಂದು ಬಣ್ಣದ ಪಟ್ಟೆಗಳುಳ್ಳ ಹುಳು."
      },
      "lifeCycle": {
        "en": "Eggs laid singly on foliage and flower buds. Larval stage 15-20 days. Pupation in soil.",
        "kn": "ಎಲೆ ಮತ್ತು ಮೊಗ್ಗುಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (24-30°C) with intermittent rains.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Helilure pheromone traps @ 8/acre; spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Flubendiamide 39.35% SC @ 0.3 ml/L.",
        "kn": "ಫೆರಮೋನ್ ಬಲೆ ಹಾಕಿ; ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಫ್ಲೂಬೆಂಡಿಯಾಮೈಡ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant African marigold as trap crop (1 row every 16 rows of tomato).",
          "kn": "೧೬ ಸಾಲು ಟೊಮೇಟೊಗೆ ೧ ಸಾಲು ಚೆಂಡುಹೂವನ್ನು ಆಕರ್ಷಕ ಬೆಳೆಯಾಗಿ ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Pheromone traps @ 10/ha; handpick damaged fruits and larvae.",
          "kn": "ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಹಾಕಿ; ರೋಗಪೀಡಿತ ಹಣ್ಣುಗಳನ್ನು ಆಯ್ದು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Release Trichogramma pretiosum @ 1,00,000/ha; spray HaNPV @ 250 LE/ha.",
          "kn": "ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ ಅಥವಾ HaNPV ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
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
          "preparation": "Spray at 50% flowering and repeat 10 days later.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Marigold border trap crop",
        "Deep summer ploughing"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Bengaluru POP"
      ],
      "cropId": "tomato",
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target early instars; very low mammalian toxicity.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "ICAR-IIHR Vegetable Crop Protection Package of Practices (Tomato)",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Helicoverpa armigera biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru POP",
          "documentTitle": "ICAR-IIHR Vegetable Crop Protection Package of Practices (Tomato)",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Helicoverpa armigera biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_early_blight",
      "name": {
        "en": "Early Blight of Tomato",
        "kn": "ಟೊಮೇಟೊ ಆರಂಭಿಕ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Blight",
      "scientificName": "Alternaria solani",
      "affectedParts": {
        "en": "Foliage, stem, calyx and fruit",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Dark brown to black necrotic spots with characteristic concentric rings (target board effect) starting on lower leaves; leaves turn yellow, senesce and drop; sunken dark leathery rot at stem-end of fruit.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು-ಕಂದು ಬಣ್ಣದ ವೃತ್ತಾಕಾರದ ಬಳೆಗಳಿರುವ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ; ಕೆಳಗಿನ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಉದುರುತ್ತವೆ; ಕಾಯಿಯ ಬುಡದಲ್ಲಿ ಕಪ್ಪು ಕೊಳೆತ ಉಂಟಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Concentric target-board rings on brown spots; dark sunken cankers on stems.",
        "kn": "ಚುಕ್ಕೆಗಳಲ್ಲಿ ಗುರಿ ಫಲಕದಂತೆ ವೃತ್ತಾಕಾರದ ರೇಖೆಗಳು (ಟಾರ್ಗೆಟ್ ಬೋರ್ಡ್)."
      },
      "lifeCycle": {
        "en": "Survives in solanaceous plant debris and weed hosts. Conidia dispersed by wind and splashing rain.",
        "kn": "ಮಣ್ಣಿನ ಕಸಕಡ್ಡಿಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಗಾಳಿ ಮತ್ತು ಮಳೆಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm temperatures (24-29°C) and high relative humidity with alternating wet and dry periods.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ನಿರಂತರ ಮಳೆ-ಬಿಸಿಲು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Tebuconazole 50% + Trifloxystrobin 25% WG @ 0.5 g/L or Azoxystrobin 23% SC @ 1 ml/L.",
        "kn": "ಟೆಬುಕೊನಜೋಲ್ + ಟ್ರೈಫ್ಲೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ (ನೇಟಿವೋ) ಅಥವಾ ಅಜೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Staking plants to keep foliage off the ground; mulching; wide spacing.",
          "kn": "ಗಿಡಗಳಿಗೆ ಆಸರೆ ಕೋಲುಗಳನ್ನು ಕಟ್ಟಿ; ಮಲ್ಚಿಂಗ್ ಹಾಕಿ."
        },
        "mechanical": {
          "en": "Prune and destroy infected lower leaves (bottom 30 cm) to improve airflow.",
          "kn": "ಬುಡದ ಕೆಳಭಾಗದ ರೋಗಪೀಡಿತ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Seed treatment with Trichoderma viride @ 10 g/kg; foliar spray of Pseudomonas fluorescens @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾದಿಂದ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Tebuconazole 50% + Trifloxystrobin 25% WG",
          "tradeName": "Nativo",
          "dosage": "0.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 5,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bordeaux Mixture 1%",
          "dosage": "10 g Copper Sulfate + 10 g Lime / L",
          "preparation": "Apply preventively during cloudy wet periods.",
          "frequency": "Every 10-12 days"
        }
      ],
      "preventionMeasures": [
        "Crop rotation avoiding Solanaceae crops for 2 years",
        "Drip irrigation instead of overhead sprinklers"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "tomato",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Tebuconazole 50% + Trifloxystrobin 25% WG",
          "formulation": "EC",
          "exampleBrands": [
            "Nativo"
          ],
          "dosagePerLitre": "0.5 g/L",
          "dosagePerAcre": "100 g in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "5 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Dual action systemic fungicide with preventive and curative properties.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "ICAR-IIHR Vegetable Crop Protection Package of Practices (Tomato)",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Alternaria solani biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "ICAR-IIHR Vegetable Crop Protection Package of Practices (Tomato)",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Alternaria solani biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_septoria_leaf_spot",
      "name": {
        "en": "Septoria Leaf Spot of Tomato",
        "kn": "ಟೊಮೇಟೊ ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Leaf Spot",
      "scientificName": "Septoria lycopersici",
      "affectedParts": {
        "en": "Older lower leaves, petioles, and occasionally calyx (rarely infects fruit)",
        "kn": "ಕೆಳಗಿನ ಹಳೆಯ ಎಲೆಗಳು ಮತ್ತು ಎಲೆ ತೊಟ್ಟುಗಳು (ಹಣ್ಣುಗಳಿಗೆ ಅಪರೂಪ)"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Numerous small (2-3 mm) circular spots with dark brown borders and pale tan or ash-grey centers; tiny black fruiting bodies (pycnidia) visible in spot centers under magnification; lacks concentric target-board rings of Early Blight.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ 2-3 ಮಿ.ಮೀ. ಅಳತೆಯ ಕಂದು ಅಂಚು ಮತ್ತು ಬೂದು-ಬಿಳಿ ಮಧ್ಯಭಾಗವಿರುವ ಅನೇಕ ಸಣ್ಣ ದುಂಡಗಿನ ಚುಕ್ಕೆಗಳು; ಮಧ್ಯಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು (ಪಿಕ್ನಿಡಿಯಾ) ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Differential diagnosis vs Early Blight (Alternaria solani): Septoria spots are smaller (2-3 mm), more numerous, have distinct ash-grey centers with black pycnidia specks, and lack concentric target rings.",
        "kn": "ಆರಂಭಿಕ ಕರಕಲು ರೋಗದಿಂದ ವ್ಯತ್ಯಾಸ: ಸೆಪ್ಟೋರಿಯಾ ಚುಕ್ಕೆಗಳು ಚಿಕ್ಕದಾಗಿರುತ್ತವೆ (2-3 ಮಿ.ಮೀ.), ಬೂದು ಮಧ್ಯಭಾಗ ಹೊಂದಿರುತ್ತವೆ ಮತ್ತು ವೃತ್ತಾಕಾರದ ಬಳೆಗಳಿರುವುದಿಲ್ಲ."
      },
      "lifeCycle": {
        "en": "Overwinters on infected tomato debris and solanaceous weeds; pycnidiospores spread rapidly via splashing rain and overhead irrigation.",
        "kn": "ಸಸ್ಯದ ಕಸಕಡ್ಡಿ ಮತ್ತು ಕಳೆಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಮಳೆ ನೀರಿನ ಸಿಂಪಡಣೆಯಿಂದ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Moderate warm temperatures (20-25°C) with prolonged leaf wetness, high humidity, and frequent rain.",
        "kn": "20-25°C ಉಷ್ಣಾಂಶ, ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಮತ್ತು ಎಲೆಗಳ ಮೇಲೆ ದೀರ್ಘಕಾಲದ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Kharif and wet Rabi periods",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಮಳೆಗಾಲ"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove and destroy severely infected lower leaves; avoid overhead watering; consult KVK before applying protective fungicide.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆದು ನಾಶಮಾಡಿ; ಮೇಲಿನಿಂದ ನೀರು ಹಾಯಿಸುವುದನ್ನು ತಪ್ಪಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Practice 2-3 year crop rotation away from tomato/potato/brinjal; stake plants and use plastic/organic mulch to prevent soil splash.",
          "kn": "ಟೊಮೇಟೊ/ಆಲೂಗಡ್ಡೆ/ಬದನೆ ಬೆಳೆಗಳೊಂದಿಗೆ 2-3 ವರ್ಷ ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಗಿಡಗಳಿಗೆ ಆಸರೆ ಕೊಡಿ."
        },
        "mechanical": {
          "en": "Prune bottom leaves touching soil and disinfect pruning tools; sanitize field debris after harvest.",
          "kn": "ಮಣ್ಣಿಗೆ ತಾಗುವ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Preventive foliar spray of Pseudomonas fluorescens @ 5 g/L or Trichoderma harzianum @ 5 g/L.",
          "kn": "ಸ್ಯೂಡೋಮೊನಾಸ್ ಫ್ಲೋರೋಸೆನ್ಸ್ 5 ಗ್ರಾಂ/ಲೀ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Mancozeb 75% WP",
          "tradeName": "Dithane M-45 / Indofil M-45",
          "dosage": "2.5",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 15,
          "safetyNotes": "Wear nitrile gloves, dust mask, and safety goggles. Maintain 15-day Pre-Harvest Interval. Consult KVK before application.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours",
          "toxicityBand": "Yellow Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bordeaux Mixture 1%",
          "dosage": "10 g Copper Sulfate + 10 g Lime / L",
          "preparation": "Apply preventively during humid weather.",
          "frequency": "Every 10-14 days"
        }
      ],
      "preventionMeasures": [
        "2-3 year non-solanaceous crop rotation",
        "Drip irrigation and field sanitation"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Bangalore Package of Practices",
        "CIBRC Label Directory"
      ],
      "cropId": "tomato",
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
            "Dithane M-45",
            "Indofil M-45"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Protective foliar spray covering upper and lower foliage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Wear nitrile gloves, mask, and protective goggles.",
            "kn": "ಕೈಗವಸು, ಮಾಸ್ಕ್ ಮತ್ತು ಕನ್ನಡಕ ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Confirm Septoria vs Early Blight before treatment.",
            "kn": "ಚಿಕಿತ್ಸೆಗೆ ಮುನ್ನ ರೋಗವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "ICAR-IIHR Vegetable Crop Protection Package of Practices (Tomato)",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Septoria lycopersici foliar symptoms, differential diagnosis, and IPM",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Mancozeb 75% WP registered label dosage and 15-day PHI on tomato",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_late_blight",
      "cropId": "tomato",
      "name": {
        "en": "Late Blight of Tomato",
        "kn": "ಟೊಮೇಟೊ ತಡವಾದ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Blight",
      "scientificName": "Phytophthora infestans",
      "affectedParts": {
        "en": "Leaves, stems and green/ripe fruits",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳು"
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
        "en": "Irregular water-soaked dark green-to-black lesions rapidly expanding on leaves with pale green borders and white downy mildew ring on underside; dark brown firm rot on fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ನೀರಿನಲ್ಲಿ ನೆನೆದಂತಹ ಕಪ್ಪು ಮಚ್ಚೆಗಳು, ಹಿಂಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂಷ್ಟು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಕಂದು ಕೊಳೆತ."
      },
      "identification": {
        "en": "Lacks concentric target rings of Early Blight; spreads explosively in cool wet weather with white abaxial sporulation.",
        "kn": "ವೃತ್ತಾಕಾರದ ಬಳೆಗಳಿರುವುದಿಲ್ಲ; ಎಲೆ ಹಿಂಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂಷ್ಟು ಇರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Airborne sporangia spread rapidly from infected potato/tomato fields.",
        "kn": "ಗಾಳಿಯ ಮೂಲಕ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool nights (12-18°C), cloudy fog, and prolonged rain/high humidity (>90%).",
        "kn": "ತಂಪಾದ ಮೋಡ ಕವಿದ ಮಳೆ ವಾತಾವರಣ."
      },
      "likelyCauses": {
        "en": "Cool nights (12-18°C), cloudy fog, and prolonged rain/high humidity (>90%).",
        "kn": "ತಂಪಾದ ಮೋಡ ಕವಿದ ಮಳೆ ವಾತಾವರಣ."
      },
      "damageCharacteristics": {
        "en": "Irregular water-soaked dark green-to-black lesions rapidly expanding on leaves with pale green borders and white downy mildew ring on underside; dark brown firm rot on fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ನೀರಿನಲ್ಲಿ ನೆನೆದಂತಹ ಕಪ್ಪು ಮಚ್ಚೆಗಳು, ಹಿಂಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂಷ್ಟು ಮತ್ತು ಕಾಯಿಗಳ ಮೇಲೆ ಕಂದು ಕೊಳೆತ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove infected foliage immediately; avoid sprinkler irrigation and consult KVK.",
        "kn": "ಸೋಂಕಿತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ; KVK ತಜ್ಞರನ್ನು ಸಂಪರ್ಕಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Stake plants, ensure wide spacing, avoid planting next to potato.",
          "kn": "ಗಿಡಗಳಿಗೆ ಆಸರೆ ಕೊಡಿ; ಆಲೂಗಡ್ಡೆ ಪಕ್ಕದಲ್ಲಿ ಬೆಳೆಯಬೇಡಿ."
        },
        "mechanical": {
          "en": "Destroy infected plants and cull piles.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಗಿಡಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Preventive Trichoderma / Pseudomonas spray and 1% Bordeaux mixture.",
          "kn": "ಶೇ.1 ಬೋರ್ಡೋ ದ್ರಾವಣ ಅಥವಾ ಟ್ರೈಕೋಡರ್ಮಾ ಬಳಸಿ."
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
          "supportedFacts": "Phytophthora infestans diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_bacterial_spot",
      "cropId": "tomato",
      "name": {
        "en": "Tomato Bacterial Spot",
        "kn": "ಟೊಮೇಟೊ ಬ್ಯಾಕ್ಟೀರಿಯಾ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "bacterial_disease",
      "pestCategory": "Bacterial Spot",
      "scientificName": "Xanthomonas vesicatoria",
      "affectedParts": {
        "en": "Leaves, stems and green fruits",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಹಣ್ಣುಗಳು"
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
        "en": "Small (1-3 mm) water-soaked dark brown-to-black circular/angular spots on leaves that become necrotic; raised scabby corky spots on green fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ 1-3 ಮಿ.ಮೀ. ಅಳತೆಯ ಕಪ್ಪು-ಕಂದು ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಉಬ್ಬಿದ ಗಡಸು ಕಲೆಗಳು."
      },
      "identification": {
        "en": "Smaller greasy spots without target-board rings or pycnidia specks; raised scabby spots on fruit.",
        "kn": "ಹಣ್ಣುಗಳ ಮೇಲೆ ಉಬ್ಬಿದ ಗಡಸು ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and survives in debris; spread by rain splash and handling.",
        "kn": "ಬೀಜ ಮತ್ತು ಮಳೆ ಹನಿಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm rainy weather (24-30°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ವಾತಾವರಣ."
      },
      "likelyCauses": {
        "en": "Warm rainy weather (24-30°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಮಳೆ ವಾತಾವರಣ."
      },
      "damageCharacteristics": {
        "en": "Small (1-3 mm) water-soaked dark brown-to-black circular/angular spots on leaves that become necrotic; raised scabby corky spots on green fruits.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ 1-3 ಮಿ.ಮೀ. ಅಳತೆಯ ಕಪ್ಪು-ಕಂದು ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಉಬ್ಬಿದ ಗಡಸು ಕಲೆಗಳು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Do not work in wet tomato rows; consult KVK for copper bactericide guidance.",
        "kn": "ಒದ್ದೆ ಗಿಡಗಳನ್ನು ಮುಟ್ಟಬೇಡಿ; KVK ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Hot-water seed treatment (50°C for 25 min); 2-year non-solanaceous rotation.",
          "kn": "ಬಿಸಿನೀರಿನ ಬೀಜೋಪಚಾರ ಮತ್ತು ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Remove heavily spotted lower leaves.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Foliar spray of Pseudomonas fluorescens @ 5 g/L.",
          "kn": "ಸೂಡೋಮೊನಾಸ್ 5 ಗ್ರಾಂ/ಲೀ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Xanthomonas vesicatoria diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_leaf_curl",
      "cropId": "tomato",
      "name": {
        "en": "Tomato Leaf Curl Virus (ToLCV)",
        "kn": "ಟೊಮೇಟೊ ಎಲೆ ಮುದುಡು ವೈರಸ್ ರೋಗ"
      },
      "type": "disease",
      "problemType": "viral_disease",
      "pestCategory": "Viral Disease (Begomovirus)",
      "scientificName": "Tomato leaf curl virus (ToLCV)",
      "affectedParts": {
        "en": "Upper shoots, young leaves and whole canopy",
        "kn": "ಮೇಲ್ಭಾಗದ ಚಿಗುರು ಮತ್ತು ಸಂಪೂರ್ಣ ಗಿಡ"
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
        "en": "Severe upward or downward curling and cupping of young leaves, vein thickening, reduced leaflet size, yellowing margins, and stunted bushy plant.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳು ಮೇಲಕ್ಕೆ ಮುದುಡಿಕೊಳ್ಳುವುದು, ನರಗಳು ದಪ್ಪವಾಗುವುದು, ಎಲೆ ಅಂಚು ಹಳದಿಯಾಗಿ ಗಿಡ ಕುಂಠಿತವಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Severe leaf cupping and stunting without mosaic mottling or mite webbing.",
        "kn": "ತೀವ್ರ ಎಲೆ ಮುದುಡುವಿಕೆ ಮತ್ತು ಕುಂಠಿತ ಬೆಳವಣಿಗೆ."
      },
      "lifeCycle": {
        "en": "Transmitted persistently by Whitefly (Bemisia tabaci).",
        "kn": "ಬಿಳಿ ನೊಣಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather favoring whitefly multiplication.",
        "kn": "ಬಿಸಿ ಮತ್ತು ಒಣ ವಾತಾವರಣ."
      },
      "likelyCauses": {
        "en": "Warm dry weather favoring whitefly multiplication.",
        "kn": "ಬಿಸಿ ಮತ್ತು ಒಣ ವಾತಾವರಣ."
      },
      "damageCharacteristics": {
        "en": "Severe upward or downward curling and cupping of young leaves, vein thickening, reduced leaflet size, yellowing margins, and stunted bushy plant.",
        "kn": "ಎಳೆಯ ಎಲೆಗಳು ಮೇಲಕ್ಕೆ ಮುದುಡಿಕೊಳ್ಳುವುದು, ನರಗಳು ದಪ್ಪವಾಗುವುದು, ಎಲೆ ಅಂಚು ಹಳದಿಯಾಗಿ ಗಿಡ ಕುಂಠಿತವಾಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Rogue out early infected plants; install yellow sticky traps immediately.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ; ಹಳದಿ ಅಂಟು ಬಲೆ ಹಾಕಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Insect-proof 40-mesh nylon net nursery; grow resistant hybrids (e.g., Arka Rakshak, Arka Samrat).",
          "kn": "ರೋಗ ನಿರೋಧಕ ತಳಿ (ಅರ್ಕಾ ರಕ್ಷಕ್) ಮತ್ತು ಕೀಟ ನಿರೋಧಕ ನರ್ಸರಿ ಬಲೆ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Place 12 yellow sticky traps/acre and border rows of maize.",
          "kn": "ಎಕರೆಗೆ 12 ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE or Lecanicillium lecanii @ 5 g/L to suppress whiteflies.",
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
          "supportedFacts": "Tomato leaf curl virus (ToLCV) diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_mosaic",
      "cropId": "tomato",
      "name": {
        "en": "Tomato Mosaic Virus (ToMV)",
        "kn": "ಟೊಮೇಟೊ ಮೊಸಾಯಿಕ್ ವೈರಸ್ ರೋಗ"
      },
      "type": "disease",
      "problemType": "viral_disease",
      "pestCategory": "Viral Disease (Tobamovirus)",
      "scientificName": "Tomato mosaic virus (ToMV)",
      "affectedParts": {
        "en": "Leaves and fruits",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಹಣ್ಣುಗಳು"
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
        "en": "Alternating light-green and dark-green mottled mosaic patches on leaves with slight blistering and fern-leaf narrowing; uneven fruit ripening.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಹಸಿರು ಮತ್ತು ಗಾಢ ಹಸಿರು ಮಿಶ್ರಿತ ಮಚ್ಚೆಗಳು ಹಾಗೂ ಹಣ್ಣುಗಳು ಅಸಮಾನವಾಗಿ ಹಣ್ಣಾಗುವುದು."
      },
      "identification": {
        "en": "Distinctive light/dark green mosaic mottling without severe upward cupping of ToLCV.",
        "kn": "ತಿಳಿ ಮತ್ತು ಗಾಢ ಹಸಿರು ಬಣ್ಣದ ಮಚ್ಚೆಗಳು."
      },
      "lifeCycle": {
        "en": "Highly stable mechanically transmitted virus (hands, pruning tools, tobacco users, seed coat).",
        "kn": "ಕೈಗಳು, ಉಪಕರಣಗಳು ಮತ್ತು ಬೀಜದ ಮೂಲಕ ಸುಲಭವಾಗಿ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Frequent pruning/staking without tool disinfection.",
        "kn": "ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸದೆ ಕತ್ತರಿಸುವುದರಿಂದ ಹರಡುತ್ತದೆ."
      },
      "likelyCauses": {
        "en": "Frequent pruning/staking without tool disinfection.",
        "kn": "ಉಪಕರಣಗಳನ್ನು ಸ್ವಚ್ಛಗೊಳಿಸದೆ ಕತ್ತರಿಸುವುದರಿಂದ ಹರಡುತ್ತದೆ."
      },
      "damageCharacteristics": {
        "en": "Alternating light-green and dark-green mottled mosaic patches on leaves with slight blistering and fern-leaf narrowing; uneven fruit ripening.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಹಸಿರು ಮತ್ತು ಗಾಢ ಹಸಿರು ಮಿಶ್ರಿತ ಮಚ್ಚೆಗಳು ಹಾಗೂ ಹಣ್ಣುಗಳು ಅಸಮಾನವಾಗಿ ಹಣ್ಣಾಗುವುದು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Wash hands with soap/milk and disinfect pruning shears before touching healthy plants.",
        "kn": "ಗಿಡಗಳನ್ನು ಮುಟ್ಟುವ ಮುನ್ನ ಕೈ ಮತ್ತು ಕತ್ತರಿಯನ್ನು ಸಾಬೂನಿನಿಂದ ತೊಳೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Use virus-free certified seed; prohibit smoking/tobacco handling in tomato fields.",
          "kn": "ರೋಗಮುಕ್ತ ಬೀಜ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Rogue out infected plants early.",
          "kn": "ಸೋಂಕಿತ ಗಿಡಗಳನ್ನು ತೆಗೆದುಹಾಕಿ."
        },
        "biological": {
          "en": "Skim milk (10%) spray prior to transplanting reduces mechanical transmission.",
          "kn": "ನಾಟಿ ಸಮಯದಲ್ಲಿ ಹಾಲಿನ ದ್ರಾವಣ ಬಳಸಿ."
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
          "supportedFacts": "Tomato mosaic virus (ToMV) diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "tomato_spider_mites",
      "cropId": "tomato",
      "name": {
        "en": "Tomato Two-Spotted Spider Mite",
        "kn": "ಟೊಮೇಟೊ ಕೆಂಪು ನುಸಿ (ಸ್ಪೈಡರ್ ಮೈಟ್)"
      },
      "type": "pest",
      "problemType": "mite",
      "pestCategory": "Mite Pest",
      "scientificName": "Tetranychus urticae",
      "affectedParts": {
        "en": "Leaf underside and upper blade",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗ ಮತ್ತು ಮೇಲ್ಭಾಗ"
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
        "en": "Dense pinhead chlorotic yellow stippling punctures across upper leaf surface, bronzing/silvering, leaf margin curling, and fine silken webbing on leaf undersides.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಹಳದಿ ಚುಕ್ಕೆಗಳು, ಕಂಚಿನ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು ಮತ್ತು ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಬಲೆ ಕಾಣಿಸುತ್ತದೆ."
      },
      "identification": {
        "en": "Coalescing feeding stipples + fine underside webbing + tiny moving mites under 10x lens (distinct from natural tomato trichomes).",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಬಲೆ ಮತ್ತು ಹಳದಿ ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs laid on underside webbing; rapid 7-10 day lifecycle in hot dry weather.",
        "kn": "ಬಿಸಿ ಒಣ ಹವೆಯಲ್ಲಿ 7-10 ದಿನಗಳಲ್ಲಿ ವೇಗವಾಗಿ ವೃದ್ಧಿಯಾಗುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Hot, dry, dusty weather (>30°C).",
        "kn": "ಬಿಸಿ ಮತ್ತು ಒಣ ಧೂಳಿನ ವಾತಾವರಣ."
      },
      "likelyCauses": {
        "en": "Hot, dry, dusty weather (>30°C).",
        "kn": "ಬಿಸಿ ಮತ್ತು ಒಣ ಧೂಳಿನ ವಾತಾವರಣ."
      },
      "damageCharacteristics": {
        "en": "Dense pinhead chlorotic yellow stippling punctures across upper leaf surface, bronzing/silvering, leaf margin curling, and fine silken webbing on leaf undersides.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸಣ್ಣ ಹಳದಿ ಚುಕ್ಕೆಗಳು, ಕಂಚಿನ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು ಮತ್ತು ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಬಲೆ ಕಾಣಿಸುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Spray strong jet of water on leaf undersides to dislodge mites and webbing; consult KVK.",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗಕ್ಕೆ ನೀರಿನಿಂದ ಜೋರಾಗಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid water stress and dusty borders; conserve predatory mites (Phytoseiulus).",
          "kn": "ನೀರಿನ ಕೊರತೆ ಆಗದಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
        },
        "mechanical": {
          "en": "Prune heavily bronzed lower leaves.",
          "kn": "ತೀವ್ರ ಬಾಧಿತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Neem oil 3 ml/L or Lecanicillium lecanii @ 5 g/L thoroughly on leaf undersides.",
          "kn": "ಎಲೆಯ ಹಿಂಭಾಗಕ್ಕೆ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Tetranychus urticae diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "chilli": [
    {
      "id": "chilli_thrips",
      "name": {
        "en": "Chilli Thrips (Murda Disease vector)",
        "kn": "ಮೆಣಸಿನಕಾಯಿ ನುಸಿ / ಎಲೆ ಮುದುರು ರೋಗ"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Scirtothrips dorsalis",
      "affectedParts": {
        "en": "Tender leaves, buds, flowers and pods",
        "kn": "ಚಿಗುರೆಲೆಗಳು, ಹೂಮೊಗ್ಗು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Upward curling and boat-shaped cupping of leaves; silvery sheen on under surface; leaves become brittle, crinkled and shed; stunted bushy plants with aborted flower buds.",
        "kn": "ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ದೋಣಿಯಂತೆ ಮುದುಡಿಕೊಳ್ಳುತ್ತವೆ (ಮೇಲ್ಮುದುರು); ಎಲೆಯ ಕೆಳಭಾಗ ಬೆಳ್ಳಗೆ ಹೊಳೆಯುತ್ತದೆ; ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Extremely tiny (1 mm) straw-yellow slender insects with fringed wings. Scurry rapidly across leaf veins.",
        "kn": "ಅತೀ ಚಿಕ್ಕ ತಿಳಿ ಹಳದಿ ಬಣ್ಣದ ನುಸಿ ಕೀಟಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs inserted into plant tissues. Nymphal stages 6-8 days. Pupates in soil/debris.",
        "kn": "ಎಲೆಯ ನರಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Hot dry weather with clear skies and low humidity.",
        "kn": "ಒಣ ಹವೆ, ಬಿಸಿಲು ಮತ್ತು ಕಡಿಮೆ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Summer and post-monsoon (October - March)",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Spinetoram 11.7% SC @ 0.8 ml/L or Fipronil 5% SC @ 1.5 ml/L or Diafenthiuron 50% WP @ 1.2 g/L.",
        "kn": "ಸ್ಪಿನೆಟೋರಮ್ ಅಥವಾ ಫಿಪ್ರೋನಿಲ್ ಅಥವಾ ಡಯಾಫೆಂಥಿಯುರಾನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Grow maize or sorghum border rows (3-4 lines) as windbreak/barrier.",
          "kn": "ತೋಟದ ಸುತ್ತ ಜೋಳ ಅಥವಾ ಮೆಕ್ಕೆಜೋಳವನ್ನು ೩-೪ ಸಾಲುಗಳಲ್ಲಿ ತಡೆಗೋಡೆಯಾಗಿ ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Install blue sticky traps @ 15-20 traps/acre.",
          "kn": "ನೀಲಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಎಕರೆಗೆ ೧೫-೨೦ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory anthocorid bugs and predatory mites (Amblyseius swirskii).",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ನುಸಿಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Spinetoram 11.7% SC",
          "tradeName": "Delegate",
          "dosage": "0.8",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm + Soapnut solution",
          "dosage": "2-3 ml/L",
          "preparation": "Mix thoroughly and spray on foliage underside.",
          "frequency": "Every 7 days"
        }
      ],
      "preventionMeasures": [
        "Blue sticky traps installed within 15 DAP",
        "Avoid intercropping with other Solanaceae"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Dharwad Byadagi Chilli Package"
      ],
      "cropId": "chilli",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Highly effective against thrips with excellent translaminar movement.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "UAS Dharwad Package of Practices for Byadagi Chilli Pests & Anthracnose",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Scirtothrips dorsalis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "UAS Dharwad Byadagi Chilli Package",
          "documentTitle": "UAS Dharwad Package of Practices for Byadagi Chilli Pests & Anthracnose",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Scirtothrips dorsalis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "chilli_anthracnose_fruit_rot",
      "name": {
        "en": "Chilli Anthracnose / Fruit Rot / Dieback",
        "kn": "ಮೆಣಸಿನಕಾಯಿ ಹಣ್ಣು ಕೊಳೆ ಮತ್ತು ತುದಿಯೊಣಗು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Fruit Rot",
      "scientificName": "Colletotrichum capsici",
      "affectedParts": {
        "en": "Ripe pods, tender twigs and branches",
        "kn": "ಹಣ್ಣು ಕಾಯಿಗಳು ಮತ್ತು ಕೊಂಬೆಯ ತುದಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Twigs wither from tip downwards (dieback); circular sunken spots with concentric black rings of acervuli appear on ripe fruits; fruits shrivel, turn bleached straw colored and drop prematurely.",
        "kn": "ಕೊಂಬೆಗಳು ತುದಿಯಿಂದ ಕೆಳಕ್ಕೆ ಒಣಗುತ್ತಾ ಬರುತ್ತವೆ (ತುದಿಯೊಣಗು); ಹಣ್ಣುಗಳ ಮೇಲೆ ಕಪ್ಪು ಬಳೆಗಳುಳ್ಳ ಕುಗ್ಗಿದ ಕಲೆಗಳು ಮೂಡಿ ಕಾಯಿ ಒಣಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Concentric rings of tiny black dots (acervuli) on sunken fruit lesions; tip dieback with bleached bark.",
        "kn": "ಹಣ್ಣಿನ ಕಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಚುಕ್ಕೆಗಳ ವೃತ್ತಾಕಾರದ ಬಳೆಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and carried on infected plant debris. Rain splash causes rapid field spread.",
        "kn": "ಬೀಜ ಮತ್ತು ಮಣ್ಣಿನ ಮೂಲಕ ಹರಡುತ್ತದೆ; ಮಳೆಯ ಹನಿಗಳಿಂದ ಪಸರಿಸುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Continuous warm wet weather (28-30°C) and relative humidity > 80%.",
        "kn": "ಮಳೆಗಾಲದ ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "Kharif and Post-monsoon",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Azoxystrobin 23% SC @ 1 ml/L or Difenoconazole 25% EC @ 1 ml/L or Mancozeb 75% WP @ 2.5 g/L.",
        "kn": "ಅಜೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ ಅಥವಾ ಡೈಫೆನೊಕೊನಾಜೋಲ್ ಅಥವಾ ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Use certified disease-free seeds; remove and burn infected dried twigs.",
          "kn": "ದೃಢೀಕೃತ ಬೀಜಗಳನ್ನು ಬಳಸಿ; ಒಣಗಿದ ತುದಿಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Collect and destroy dropped infected fruits.",
          "kn": "ಉದುರಿದ ರೋಗಗ್ರಸ್ತ ಕಾಯಿಗಳನ್ನು ಆಯ್ದು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Seed treatment with Trichoderma viride @ 10 g/kg seed.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾದಿಂದ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Azoxystrobin 23% SC",
          "tradeName": "Amistar",
          "dosage": "1.0",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Pseudomonas fluorescens 1% WP",
          "dosage": "5 g/L",
          "preparation": "Spray at 15-day intervals starting at flowering.",
          "frequency": "Fortnightly"
        }
      ],
      "preventionMeasures": [
        "Seed treatment with Thiram @ 3 g/kg seed",
        "Prune dying branches 2 cm below affected tissue"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Dharwad"
      ],
      "cropId": "chilli",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Azoxystrobin 23% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Amistar"
          ],
          "dosagePerLitre": "1.0 ml/L",
          "dosagePerAcre": "200 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Broad spectrum strobilurin fungicide.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "UAS Dharwad Package of Practices for Byadagi Chilli Pests & Anthracnose",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Colletotrichum capsici biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Byadagi Chilli Pests & Anthracnose",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Colletotrichum capsici biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "brinjal": [
    {
      "id": "brinjal_shoot_fruit_borer",
      "name": {
        "en": "Brinjal Shoot & Fruit Borer",
        "kn": "ಬದನೆಕಾಯಿ ಕುಡಿ ಮತ್ತು ಕಾಯಿ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Borer Pest",
      "scientificName": "Leucinodes orbonalis",
      "affectedParts": {
        "en": "Terminal shoots, flower buds, developing and mature fruit",
        "kn": "ಎಳೆಯ ಚಿಗುರು, ಹೂಮೊಗ್ಗು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Terminal shoots droop and wilt in vegetative stage (dead shoots); in fruiting stage, larvae bore into fruit plugging entrance hole with excreta; bored fruit rots and becomes unfit for consumption.",
        "kn": "ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಚಿಗುರು ಬಾಡಿ ಜೋತುಬೀಳುತ್ತದೆ; ಕಾಯಿಗಳಲ್ಲಿ ರಂಧ್ರ ಮಾಡಿ ಒಳಗೆ ತಿರುಳನ್ನು ತಿನ್ನುತ್ತದೆ, ರಂಧ್ರದ ಬಳಿ ಹಿಕ್ಕೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Stout pinkish caterpillar with scattered short hairs. Adult moth is white with black and pinkish-brown markings on wings.",
        "kn": "ಗುಲಾಬಿ ಬಣ್ಣದ ಹುಳು. ಪ್ರೌಢ ಚಿಟ್ಟೆ ಬಿಳಿಯಾಗಿದ್ದು ರೆಕ್ಕೆಗಳ ಮೇಲೆ ಕಂದು ಮಚ್ಚೆಗಳಿರುತ್ತವೆ."
      },
      "lifeCycle": {
        "en": "Lays creamy white eggs singly under leaves/shoots. Larvae feed for 12-15 days. Pupates in tough grey cocoon on plant or soil.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಗಿಡದ ಮೇಲೆ ಅಥವಾ ಮಣ್ಣಿನಲ್ಲಿ ಗೂಡು ಕಟ್ಟಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather with frequent rains.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಮೋಡ ಕವಿದ ಹವೆ."
      },
      "season": {
        "en": "All seasons",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Clip and burn drooping shoots with larvae inside; install Lucilure pheromone traps @ 10/acre; spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಬಾಡಿದ ಕುಡಿಗಳನ್ನು ಹುಳು ಸಹಿತ ಕತ್ತರಿಸಿ ನಾಶಮಾಡಿ; ಫೆರಮೋನ್ ಬಲೆ ಹಾಕಿ; ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Regular clipping of infested shoots every 3-4 days in vegetative stage; prompt destruction.",
          "kn": "ಪ್ರತಿ ೩-೪ ದಿನಗಳಿಗೊಮ್ಮೆ ಬಾಡಿದ ಕುಡಿಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Install Lucilure pheromone traps @ 12 traps/ha; handpick early instar larvae.",
          "kn": "ಲ್ಯೂಸಿಲೂರ್ ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Release egg parasitoid Trichogramma chilonis @ 1,00,000/ha; spray Bt @ 1.5 kg/ha.",
          "kn": "ಟ್ರೈಕೋಗ್ರಾಮಾ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ಬಿಡಿ ಅಥವಾ ಬಿಟಿ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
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
          "preparation": "Apply every 7 days during shoot emergence.",
          "frequency": "Weekly"
        }
      ],
      "preventionMeasures": [
        "Collect and destroy all crop residues after final picking",
        "Do not keep ratoon crop"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad POP"
      ],
      "cropId": "brinjal",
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Spray when ETL exceeds 5% damaged shoots or fruits.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BRINJAL)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Leucinodes orbonalis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (BRINJAL)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Leucinodes orbonalis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "brinjal_little_leaf",
      "cropId": "brinjal",
      "name": {
        "en": "Brinjal Little Leaf Disease",
        "kn": "ಬದನೆ ಸಣ್ಣ ಎಲೆ ರೋಗ (ಲಿಟಲ್ ಲೀಫ್)"
      },
      "type": "disease",
      "problemType": "phytoplasma_disease",
      "pestCategory": "Phytoplasma Disease",
      "scientificName": "Candidatus Phytoplasma",
      "affectedParts": {
        "en": "Leaves, shoots and flowers",
        "kn": "ಎಲೆಗಳು, ಚಿಗುರು ಮತ್ತು ಹೂವುಗಳು"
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
        "en": "Leaves become tiny, narrow, soft and pale green; shortened internodes give bushy \"witches broom\" appearance; floral parts turn green (phyllody) with no fruit set.",
        "kn": "ಎಲೆಗಳು ಅತ್ಯಂತ ಚಿಕ್ಕದಾಗಿ, ಗಿಡ ಪೊದೆಯಂತೆ ಕಾಣಿಸುತ್ತದೆ ಮತ್ತು ಹೂವುಗಳು ಹಸಿರಾಗಿ ಕಾಯಿ ಕಟ್ಟುವುದಿಲ್ಲ."
      },
      "identification": {
        "en": "Extreme leaf size reduction + bushy witches-broom habit + green flower phyllody.",
        "kn": "ಅತ್ಯಂತ ಸಣ್ಣ ಎಲೆಗಳು ಮತ್ತು ಪೊದೆಯಾಕಾರದ ಬೆಳವಣಿಗೆ."
      },
      "lifeCycle": {
        "en": "Transmitted by Leafhopper (Hishimonus phycitis).",
        "kn": "ಜಿಗಿಹುಳುಗಳಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather supporting leafhopper vectors.",
        "kn": "ಬೆಚ್ಚಗಿನ ಒಣ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Warm dry weather supporting leafhopper vectors.",
        "kn": "ಬೆಚ್ಚಗಿನ ಒಣ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Leaves become tiny, narrow, soft and pale green; shortened internodes give bushy \"witches broom\" appearance; floral parts turn green (phyllody) with no fruit set.",
        "kn": "ಎಲೆಗಳು ಅತ್ಯಂತ ಚಿಕ್ಕದಾಗಿ, ಗಿಡ ಪೊದೆಯಂತೆ ಕಾಣಿಸುತ್ತದೆ ಮತ್ತು ಹೂವುಗಳು ಹಸಿರಾಗಿ ಕಾಯಿ ಕಟ್ಟುವುದಿಲ್ಲ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Uproot and burn affected plants immediately to prevent spread.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಗಿಡಗಳನ್ನು ತಕ್ಷಣ ಕಿತ್ತು ಸುಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Use clean nursery seedlings; remove solanaceous weeds (Datura).",
          "kn": "ರೋಗಮುಕ್ತ ಸಸಿ ಬಳಸಿ ಮತ್ತು ದತ್ತೂರಿ ಕಳೆ ತೆಗೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps for leafhoppers.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE against leafhopper vectors.",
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
          "supportedFacts": "Candidatus Phytoplasma diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "potato": [
    {
      "id": "potato_late_blight",
      "name": {
        "en": "Potato Late Blight",
        "kn": "ಆಲೂಗಡ್ಡೆ ತಡ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Foliar & Tuber Blight",
      "scientificName": "Phytophthora infestans",
      "affectedParts": {
        "en": "Leaves, stems, petioles, and underground tubers",
        "kn": "ಎಲೆಗಳು, ಕಾಂಡ ಮತ್ತು ಆಲೂಗಡ್ಡೆ ಗೆಡ್ಡೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Water-soaked irregular black lesions on leaf tips and margins; white cottony downy fungal growth on underside of leaves under humid conditions; whole field collapses with foul rotting odor within days; tubers develop shallow brown dry rot.",
        "kn": "ಎಲೆಯ ಅಂಚುಗಳಲ್ಲಿ ನೀರುಗುಳ್ಳೆಯಂತಹ ಕಪ್ಪು ಕಲೆಗಳು ಮೂಡುತ್ತವೆ; ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂಸ್ಟು ಬೆಳೆಯುತ್ತದೆ; ಇಡೀ ಹೊಲವೇ ಸುಟ್ಟಂತೆ ಕಾಣುತ್ತದೆ; ಗೆಡ್ಡೆಗಳು ಕೊಳೆಯುತ್ತವೆ."
      },
      "identification": {
        "en": "Purplish-black lesions with delicate white mildew ring on lower leaf surface under high humidity.",
        "kn": "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂಸ್ಟಿನ ಉಂಗುರ."
      },
      "lifeCycle": {
        "en": "Survives in infected seed tubers in cold storages or cull piles. Airborne sporangia travel miles in cool wet weather.",
        "kn": "ಬಿತ್ತನೆ ಗೆಡ್ಡೆಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ಗಾಳಿಯ ಮೂಲಕ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool temperatures (10-20°C), RH > 90%, cloudy overcast days and prolonged dew.",
        "kn": "ತೀವ್ರ ಚಳಿ, ಮೋಡ ಕವಿದ ವಾತಾವರಣ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "season": {
        "en": "Rabi / Winter and Kharif in hills",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಗುಡ್ಡಗಾಡು ಪ್ರದೇಶಗಳಲ್ಲಿ ಮುಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Cymoxanil 8% + Mancozeb 64% WP (Curzate) @ 2.5 g/L or Dimethomorph 50% WP @ 1 g/L + Mancozeb 2 g/L immediately.",
        "kn": "ಸೈಮೊಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಡೈಮೆಥೊಮಾರ್ಫ್ ತಕ್ಷಣ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant certified disease-free seed tubers; high earthing-up to prevent tuber infection.",
          "kn": "ಆರೋಗ್ಯಕರ ಬಿತ್ತನೆ ಗೆಡ್ಡೆ ಬಳಸಿ; ಗೆಡ್ಡೆ ಮುಚ್ಚುವಂತೆ ಚೆನ್ನಾಗಿ ಮಣ್ಣು ಏರಿಸಿ."
        },
        "mechanical": {
          "en": "Dehaulming (cutting off haulms/vines 10-12 days before harvest) to avoid tuber infection during digging.",
          "kn": "ಕಟಾವಿಗೆ ೧೦ ದಿನ ಮುಂಚೆ ಮೇಲಿನ ಸೊಪ್ಪನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ (ಡಿಹಾಲ್ಮಿಂಗ್)."
        },
        "biological": {
          "en": "Foliar spray of Trichoderma harzianum @ 10 g/L preventively.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Cymoxanil 8% + Mancozeb 64% WP",
          "tradeName": "Curzate M-8",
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
          "name": "1% Bordeaux Mixture",
          "dosage": "10 g/L",
          "preparation": "Spray preventively before cold wet spells.",
          "frequency": "Every 7-10 days"
        }
      ],
      "preventionMeasures": [
        "Always use certified seeds from verified sources",
        "Destroy cull piles around potato storage and fields"
      ],
      "references": [
        "ICAR-CPRI Shimla",
        "UAS Bengaluru Hassan Potato Zone"
      ],
      "cropId": "potato",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Cymoxanil 8% + Mancozeb 64% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Curzate M-8"
          ],
          "dosagePerLitre": "2.5 g/L",
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Translaminar and contact combination; apply within 48 hours of infection.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-CPRI Shimla",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (POTATO)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Phytophthora infestans biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru Hassan Potato Zone",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (POTATO)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Phytophthora infestans biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "potato_tuber_moth",
      "cropId": "potato",
      "name": {
        "en": "Potato Tuber Moth",
        "kn": "ಆಲೂಗಡ್ಡೆ ಗಡ್ಡೆ ಪತಂಗ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Lepidopteran Miner & Borer",
      "scientificName": "Phthorimaea operculella",
      "affectedParts": {
        "en": "Foliage and tubers (field & storage)",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಗಡ್ಡೆಗಳು"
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
        "en": "Larvae mine into leaves creating silvery blotches, and bore into exposed/stored potato tubers creating frass-filled tunnels.",
        "kn": "ಮರಿಹುಳುಗಳು ಎಲೆಗಳಲ್ಲಿ ಸುರಂಗ ಮಾಡಿ ಮತ್ತು ತೆರೆದ ಆಲೂಗಡ್ಡೆ ಗಡ್ಡೆಗಳನ್ನು ಕೊರೆದು ಕೊಳೆಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Frass-filled tunnels inside tubers and blotch mines on leaves.",
        "kn": "ಗಡ್ಡೆಯ ಒಳಗೆ ಹಿಕ್ಕೆ ತುಂಬಿದ ಸುರಂಗಗಳು."
      },
      "lifeCycle": {
        "en": "Moths lay eggs near tuber eyes or on leaves; larvae pupate in soil/storage.",
        "kn": "ಗಡ್ಡೆಯ ಕಣ್ಣುಗಳ ಬಳಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather and shallow/cracked soil exposing tubers.",
        "kn": "ಒಣ ಹವೆ ಮತ್ತು ಬಿರುಕು ಬಿಟ್ಟ ಮಣ್ಣು."
      },
      "likelyCauses": {
        "en": "Warm dry weather and shallow/cracked soil exposing tubers.",
        "kn": "ಒಣ ಹವೆ ಮತ್ತು ಬಿರುಕು ಬಿಟ್ಟ ಮಣ್ಣು."
      },
      "damageCharacteristics": {
        "en": "Larvae mine into leaves creating silvery blotches, and bore into exposed/stored potato tubers creating frass-filled tunnels.",
        "kn": "ಮರಿಹುಳುಗಳು ಎಲೆಗಳಲ್ಲಿ ಸುರಂಗ ಮಾಡಿ ಮತ್ತು ತೆರೆದ ಆಲೂಗಡ್ಡೆ ಗಡ್ಡೆಗಳನ್ನು ಕೊರೆದು ಕೊಳೆಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Earth up potato ridges promptly so no tubers remain exposed.",
        "kn": "ಗಡ್ಡೆಗಳು ಹೊರಗೆ ಕಾಣದಂತೆ ಮಣ್ಣು ಏರಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Deep planting and timely earthing up; harvest before soil cracks.",
          "kn": "ಆಳವಾಗಿ ನಾಟಿ ಮತ್ತು ಸಕಾಲಿಕ ಮಣ್ಣು ಏರಿಸುವಿಕೆ."
        },
        "mechanical": {
          "en": "Install PTM sex pheromone traps @ 8/acre; cover stored tubers with dry Lantana/Eucalyptus leaves.",
          "kn": "ಎಕರೆಗೆ 8 ಫೆರೋಮೋನ್ ಬಲೆಗಳನ್ನು ಇರಿಸಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis (Bt) @ 2 g/L or 5% NSKE.",
          "kn": "ಬಿಟಿ ಅಥವಾ ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Phthorimaea operculella diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "onion": [
    {
      "id": "onion_thrips",
      "name": {
        "en": "Onion Thrips",
        "kn": "ಈರುಳ್ಳಿ ನುಸಿ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Thrips tabaci",
      "affectedParts": {
        "en": "Foliage, leaf sheaths, bulb neck",
        "kn": "ಎಲೆಗಳು, ಗರಿಗಳು ಮತ್ತು ಕುತ್ತಿಗೆ ಭಾಗ"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "maturity"
      ],
      "symptoms": {
        "en": "Silvery or whitish blotches and streaks on leaves; leaves curl, crinkle and tips dry up from above downwards; bulbs remain undersized and yield drops drastically.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬೆಳ್ಳನೆಯ ಗೆರೆಗಳು ಮತ್ತು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ; ಗರಿಗಳು ಮುದುಡಿ ತುದಿಯಿಂದ ಒಣಗುತ್ತವೆ; ಈರುಳ್ಳಿ ಗೆಡ್ಡೆ ಗಾತ್ರದಲ್ಲಿ ಚಿಕ್ಕದಾಗಿ ಉಳಿಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Tiny, slender (1-1.2 mm), yellow to dark brown insects hiding in leaf axils and inner sheaths.",
        "kn": "ಎಲೆಯ ಕವಲುಗಳ ಸಂದಿನಲ್ಲಿ ಅಡಗಿರುವ ಸಣ್ಣ ಹಳದಿ ಅಥವಾ ಕಂದು ಬಣ್ಣದ ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs deposited inside leaf tissues. Nymphal period 8-10 days. Pupation in soil.",
        "kn": "ಎಲೆಯ ಅಂಗಾಂಶಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Dry warm weather with intermittent sunshine.",
        "kn": "ಬಿಸಿಲು ಮತ್ತು ಒಣ ಹವೆ."
      },
      "season": {
        "en": "Rabi and Summer",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Fipronil 5% SC @ 1.5 ml/L or Thiamethoxam 25% WG @ 0.3 g/L with sticker/spreader.",
        "kn": "ಫಿಪ್ರೋನಿಲ್ ಅಥವಾ ಥಯಾಮೆಥೋಕ್ಸಾಮ್ ಜೊತೆಗೆ ಅಂಟು (ಸ್ಪ್ರೆಡರ್) ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Sprinkler irrigation dislodges thrips and reduces population; barrier crop of maize/sorghum on borders.",
          "kn": "ತುಂತುರು (ಸ್ಪ್ರಿಂಕ್ಲರ್) ನೀರಾವರಿ ಮಾಡುವುದರಿಂದ ನುಸಿ ಕೊಚ್ಚಿಹೋಗುತ್ತದೆ."
        },
        "mechanical": {
          "en": "Install yellow or blue sticky traps @ 15-20 traps/acre.",
          "kn": "ಹಳದಿ/ನೀಲಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Verticillium lecanii @ 5 g/L with surfactant in high humidity evenings.",
          "kn": "ವರ್ಟಿಸಿಲಿಯಮ್ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Fipronil 5% SC",
          "tradeName": "Regent",
          "dosage": "1.5",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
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
          "name": "Neem Oil 10000 ppm + Surfactant",
          "dosage": "2-3 ml/L + 0.5 ml detergent",
          "preparation": "Spray thoroughly reaching inside leaf sheaths.",
          "frequency": "Every 8 days"
        }
      ],
      "preventionMeasures": [
        "Install sticky traps early at 20 DAT",
        "Avoid planting near garlic or brassica plots"
      ],
      "references": [
        "ICAR-DOGR Rajgurunagar Pune",
        "UAS Dharwad Onion Package"
      ],
      "cropId": "onion",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Fipronil 5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Regent"
          ],
          "dosagePerLitre": "1.5 ml/L",
          "dosagePerAcre": "300 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Always add non-ionic wetting agent (0.5 ml/L) to overcome waxy cuticle.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-DOGR Rajgurunagar Pune",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ONION)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Thrips tabaci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad Onion Package",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (ONION)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Thrips tabaci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "onion_purple_blotch",
      "name": {
        "en": "Onion Purple Blotch",
        "kn": "ಈರುಳ್ಳಿ ನೇರಳೆ ಮಚ್ಚೆ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Blight",
      "scientificName": "Alternaria porri",
      "affectedParts": {
        "en": "Leaves, flowering scapes, seed heads and bulb scales",
        "kn": "ಗರಿಗಳು, ಹೂವಿನ ದಂಡು ಮತ್ತು ಗೆಡ್ಡೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "maturity"
      ],
      "symptoms": {
        "en": "Small water-soaked sunken lesions on leaves and scapes that rapidly enlarge, turning purplish-brown with yellow halo; leaves turn yellow and collapse; seed stalk girdles and breaks.",
        "kn": "ಗರಿಗಳ ಮೇಲೆ ಸಣ್ಣ ನೀರಿನಂತಿರುವ ಗುಳಿಬಿದ್ದ ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಂಡು ನೇರಳೆ-ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗುತ್ತವೆ; ಗರಿಗಳು ಮುರಿದು ಬೀಳುತ್ತವೆ."
      },
      "identification": {
        "en": "Prominent dark purple center surrounded by brown and yellow zonate margins.",
        "kn": "ಕಲೆಯ ಮಧ್ಯದಲ್ಲಿ ಗಾಢ ನೇರಳೆ ಬಣ್ಣವಿರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Survives in plant debris and seed bulbs. Airborne conidia infect through stomata or thrips punctures.",
        "kn": "ಕಸಕಡ್ಡಿಗಳಲ್ಲಿ ಉಳಿಯುತ್ತದೆ; ನುಸಿ ಹುಳುಗಳು ಮಾಡಿದ ಗಾಯಗಳ ಮೂಲಕ ಶಿಲೀಂಧ್ರ ಒಳನುಗ್ಗುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (25-30°C) with RH > 80% and frequent dew/rain.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Tebuconazole 25.9% EC @ 1 ml/L or Mancozeb 75% WP @ 2.5 g/L with sticker.",
        "kn": "ಟೆಬುಕೊನಜೋಲ್ ಅಥವಾ ಮ್ಯಾಂಕೋಜೆಬ್ ಜೊತೆಗೆ ಅಂಟು ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Crop rotation with non-allium crops; proper plant spacing and drainage.",
          "kn": "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಉತ್ತಮ ನೀರು ಬಸಿದುಹೋಗುವ ವ್ಯವಸ್ಥೆ ಇರಲಿ."
        },
        "mechanical": {
          "en": "Remove and destroy blighted foliage at harvest.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಗರಿಗಳನ್ನು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Foliar spray of Trichoderma viride @ 5 g/L preventively.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Tebuconazole 25.9% EC",
          "tradeName": "Folicur",
          "dosage": "1.0",
          "unit": "ml/L",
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
          "name": "Pseudomonas fluorescens 1% WP",
          "dosage": "5 g/L",
          "preparation": "Spray every 10 days starting at 30 DAT.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Control thrips strictly as their punctures facilitate fungal entry",
        "Dip seedlings in fungicide solution before transplanting"
      ],
      "references": [
        "ICAR-DOGR Pune",
        "UAS Dharwad"
      ],
      "cropId": "onion",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "vegetative",
        "flowering",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Tebuconazole 25.9% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Folicur"
          ],
          "dosagePerLitre": "1.0 ml/L",
          "dosagePerAcre": "200 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Always mix with wetting agent (sticker) due to waxy foliage.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-DOGR Pune",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (ONION)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Alternaria porri biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (ONION)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Alternaria porri biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "garlic": [
    {
      "id": "garlic_thrips",
      "name": {
        "en": "Garlic Thrips",
        "kn": "ಬೆಳ್ಳುಳ್ಳಿ ನುಸಿ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Sap Sucking Pest",
      "scientificName": "Thrips tabaci",
      "affectedParts": {
        "en": "Leaves, sheaths, cloves",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಬೆಳ್ಳುಳ್ಳಿ ಎಸಳುಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "maturity"
      ],
      "symptoms": {
        "en": "White silvery patches on leaves; distorted crinkled leaves with dried tips; stunted small bulb formation.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬೆಳ್ಳನೆಯ ಮಚ್ಚೆಗಳು; ಎಲೆಗಳು ಮುದುಡಿ ತುದಿಯಿಂದ ಒಣಗುತ್ತವೆ; ಗೆಡ್ಡೆ ದಪ್ಪವಾಗುವುದಿಲ್ಲ."
      },
      "identification": {
        "en": "Slender yellowish insects inside leaf folds.",
        "kn": "ಎಲೆಯ ಮಡಿಕೆಗಳಲ್ಲಿರುವ ಸಣ್ಣ ಹಳದಿ ಕೀಟಗಳು."
      },
      "lifeCycle": {
        "en": "Cycle completes in 12-18 days. Multiplies rapidly in warm dry weather.",
        "kn": "೧೫ ದಿನಗಳಲ್ಲಿ ಜೀವನ ಚಕ್ರ ಮುಗಿಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry weather.",
        "kn": "ಬಿಸಿಲು ಮತ್ತು ಶುಷ್ಕ ಹವೆ."
      },
      "season": {
        "en": "Rabi",
        "kn": "ಹಿಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Fipronil 5% SC @ 1.5 ml/L with sticker.",
        "kn": "ಫಿಪ್ರೋನಿಲ್ ಜೊತೆಗೆ ಅಂಟು ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Frequent light irrigation; clean cultivation.",
          "kn": "ನಿಯಮಿತ ನೀರಾವರಿ ಒದಗಿಸಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 15/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಹಾಕಿ."
        },
        "biological": {
          "en": "Spray Verticillium lecanii @ 5 g/L.",
          "kn": "ವರ್ಟಿಸಿಲಿಯಮ್ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Fipronil 5% SC",
          "tradeName": "Regent",
          "dosage": "1.5",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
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
          "name": "Neem Oil 10000 ppm",
          "dosage": "2 ml/L",
          "preparation": "Foliar spray.",
          "frequency": "Every 8 days"
        }
      ],
      "preventionMeasures": [
        "Clove treatment before planting",
        "Adequate soil moisture"
      ],
      "references": [
        "ICAR-DOGR",
        "UAS Dharwad"
      ],
      "cropId": "garlic",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Fipronil 5% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Regent"
          ],
          "dosagePerLitre": "1.5 ml/L",
          "dosagePerAcre": "300 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Add wetting agent for waxy foliage.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-DOGR",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (GARLIC)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Thrips tabaci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (GARLIC)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Thrips tabaci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "garlic_purple_blotch",
      "cropId": "garlic",
      "name": {
        "en": "Garlic Purple Blotch",
        "kn": "ಬೆಳ್ಳುಳ್ಳಿ ನೇರಳೆ ಮಚ್ಚೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Blotch",
      "scientificName": "Alternaria porri",
      "affectedParts": {
        "en": "Leaves and flower stalks",
        "kn": "ಎಲೆಗಳು"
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
        "en": "Small sunken whitish spots enlarging into oval purplish-brown blotches with concentric rings and yellow borders; leaf tips die back.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಚುಕ್ಕೆಗಳು ದೊಡ್ಡದಾಗಿ ನೇರಳೆ-ಕಂದು ಬಣ್ಣದ ಅಂಡಾಕಾರದ ಮಚ್ಚೆಗಳಾಗಿ ಎಲೆ ಒಣಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Purplish center with concentric zonation on tubular garlic/onion leaves.",
        "kn": "ನೇರಳೆ ಬಣ್ಣದ ಅಂಡಾಕಾರದ ಮಚ್ಚೆ."
      },
      "lifeCycle": {
        "en": "Survives in crop debris; wind-borne conidia.",
        "kn": "ಕಸಕಡ್ಡಿ ಮತ್ತು ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High humidity (>80%) and 21-30°C.",
        "kn": "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಮತ್ತು ಬೆಚ್ಚಗಿನ ಹವೆ."
      },
      "likelyCauses": {
        "en": "High humidity (>80%) and 21-30°C.",
        "kn": "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಮತ್ತು ಬೆಚ್ಚಗಿನ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Small sunken whitish spots enlarging into oval purplish-brown blotches with concentric rings and yellow borders; leaf tips die back.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಚುಕ್ಕೆಗಳು ದೊಡ್ಡದಾಗಿ ನೇರಳೆ-ಕಂದು ಬಣ್ಣದ ಅಂಡಾಕಾರದ ಮಚ್ಚೆಗಳಾಗಿ ಎಲೆ ಒಣಗುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Ensure good drainage; avoid excess nitrogen.",
        "kn": "ಬಸಿಗಾಲುವೆ ಸರಿಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "3-year crop rotation; wider spacing; healthy cloves for planting.",
          "kn": "3 ವರ್ಷ ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Remove and destroy infected crop residues.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Trichoderma viride or Pseudomonas fluorescens @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಅಥವಾ ಸೂಡೋಮೊನಾಸ್ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Alternaria porri diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cabbage": [
    {
      "id": "cabbage_diamondback_moth",
      "name": {
        "en": "Diamondback Moth (DBM)",
        "kn": "ಎಲೆಕೋಸಿನ ವಜ್ರ ಬೆನ್ನಿನ ಪತಂಗ (ಡಿಬಿಎಂ)"
      },
      "type": "pest",
      "pestCategory": "Foliar Defoliator",
      "scientificName": "Plutella xylostella",
      "affectedParts": {
        "en": "Leaves, curd/head, developing heart",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಕೋಸಿನ ಗಡ್ಡೆ"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "maturity"
      ],
      "symptoms": {
        "en": "Larvae bite small holes on underside of leaves leaving upper epidermis intact (window-paning); later make ragged irregular holes; head formation is prevented or heads riddled with tunnels and frass.",
        "kn": "ಹುಳುಗಳು ಎಲೆಯ ಕೆಳಭಾಗವನ್ನು ತಿಂದು ಕಿಟಕಿಯ ಗಾಜಿನಂತಹ ಪೊರೆಯನ್ನು ಉಳಿಸುತ್ತವೆ; ದೊಡ್ಡ ಹುಳುಗಳು ಎಲೆಗಳನ್ನು ಜರಡಿಯಂತೆ ಮಾಡಿ ಕೋಸು ಗಟ್ಟಿಯಾಗದಂತೆ ಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Small (8-10 mm) pale green caterpillar that wiggles backward and drops on a silken thread when disturbed. Adult moth has three diamond-shaped yellowish-white patches along back when wings are folded.",
        "kn": "ಮುಟ್ಟಿದರೆ ವೇಗವಾಗಿ ಹಿಂದಕ್ಕೆ ಸರಿಯುವ ಮತ್ತು ರೇಷ್ಮೆ ದಾರದಲ್ಲಿ ನೇತಾಡುವ ಸಣ್ಣ ಹಸಿರು ಹುಳು; ರೆಕ್ಕೆ ಮಡಚಿದಾಗ ಬೆನ್ನಿನ ಮೇಲೆ ವಜ್ರಾಕಾರದ ಮಚ್ಚೆಗಳುಳ್ಳ ಚಿಟ್ಟೆ."
      },
      "lifeCycle": {
        "en": "Lays tiny yellowish-white eggs singly along leaf veins. Rapid cycle of 14-21 days with over 15-20 generations per year.",
        "kn": "ಕೇವಲ ೨-೩ ವಾರಗಳಲ್ಲಿ ಜೀವನ ಚಕ್ರ ಮುಗಿಯುತ್ತದೆ; ವರ್ಷಕ್ಕೆ ೧೫ ಕ್ಕೂ ಹೆಚ್ಚು ಪೀಳಿಗೆಗಳು."
      },
      "favourableConditions": {
        "en": "Warm dry weather (25-30°C) with absence of heavy rains.",
        "kn": "ಬೆಚ್ಚಗಿನ ಒಣ ಹವೆ."
      },
      "season": {
        "en": "Post-monsoon and Rabi (October - March)",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಬೇಸಿಗೆ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Spinetoram 11.7% SC @ 0.8 ml/L or Bacillus thuringiensis @ 2 g/L with sticker.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಸ್ಪಿನೆಟೋರಮ್ ಜೊತೆಗೆ ಅಂಟು ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Grow mustard as trap crop: 2 rows of mustard for every 25 rows of cabbage (sown 15 days before cabbage).",
          "kn": "೨೫ ಸಾಲು ಕೋಸಿಗೆ ೨ ಸಾಲು ಸಾಸಿವೆಯನ್ನು ಆಕರ್ಷಕ ಬೆಳೆಯಾಗಿ ೧೫ ದಿನ ಮುಂಚಿತವಾಗಿ ಬಿತ್ತಿ."
        },
        "mechanical": {
          "en": "Install DBM pheromone traps @ 8-10/acre.",
          "kn": "ಡಿಬಿಎಂ ಫೆರಮೋನ್ ಬಲೆಗಳನ್ನು ಹಾಕಿ."
        },
        "biological": {
          "en": "Conserve larval parasitoids Diadegma semiclausum and Cotesia vestalis; spray Bt kurstaki @ 2 g/L.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ; ಬಿಟಿ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bacillus thuringiensis (Bt) kurstaki",
          "dosage": "2 g/L",
          "preparation": "Mix with 0.5 ml sticker per liter and spray in evening.",
          "frequency": "Every 7-10 days"
        }
      ],
      "preventionMeasures": [
        "Mustard paired trap cropping",
        "Destroy crop residues immediately after harvest"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "AVRDC Brassica IPM"
      ],
      "cropId": "cabbage",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Rotate with Spinetoram to prevent insecticide resistance.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (CABBAGE)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Plutella xylostella biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "AVRDC Brassica IPM",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (CABBAGE)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Plutella xylostella biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cabbage_black_rot",
      "cropId": "cabbage",
      "name": {
        "en": "Cabbage Black Rot",
        "kn": "ಎಲೆಕೋಸು ಕಪ್ಪು ಕೊಳೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "bacterial_disease",
      "pestCategory": "Bacterial Vascular Rot",
      "scientificName": "Xanthomonas campestris pv. campestris",
      "affectedParts": {
        "en": "Leaf margins, veins and head vascular ring",
        "kn": "ಎಲೆ ಅಂಚು, ನರಗಳು ಮತ್ತು ಕೋಸು ಗಡ್ಡೆ"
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
        "en": "Characteristic V-shaped yellow chlorotic lesions starting at leaf margins and progressing inward; leaf veins turn black.",
        "kn": "ಎಲೆಗಳ ಅಂಚಿನಿಂದ ಒಳಕ್ಕೆ V-ಆಕಾರದ ಹಳದಿ ಮಚ್ಚೆಗಳು ಮತ್ತು ಎಲೆಯ ನರಗಳು ಕಪ್ಪಾಗುವುದು."
      },
      "identification": {
        "en": "Diagnostic V-shaped yellow margin lesions with blackened vascular veins.",
        "kn": "V-ಆಕಾರದ ಹಳದಿ ಕಲೆ ಮತ್ತು ಕಪ್ಪು ನರಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and survives in crucifer debris; enters via hydathodes.",
        "kn": "ಬೀಜ ಮತ್ತು ಎಲೆಯ ರಂಧ್ರಗಳ ಮೂಲಕ ಪ್ರವೇಶಿಸುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (25-35°C) and overhead irrigation.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ."
      },
      "likelyCauses": {
        "en": "Warm humid weather (25-35°C) and overhead irrigation.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ."
      },
      "damageCharacteristics": {
        "en": "Characteristic V-shaped yellow chlorotic lesions starting at leaf margins and progressing inward; leaf veins turn black.",
        "kn": "ಎಲೆಗಳ ಅಂಚಿನಿಂದ ಒಳಕ್ಕೆ V-ಆಕಾರದ ಹಳದಿ ಮಚ್ಚೆಗಳು ಮತ್ತು ಎಲೆಯ ನರಗಳು ಕಪ್ಪಾಗುವುದು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Stop overhead irrigation; remove early affected leaves.",
        "kn": "ಮೇಲಿನಿಂದ ನೀರು ಸಿಂಪಡಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Hot-water seed treatment (50°C for 25 min); 3-year non-crucifer rotation.",
          "kn": "ಬಿಸಿನೀರಿನ ಬೀಜೋಪಚಾರ ಮತ್ತು ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Destroy infected stalks and cruciferous weeds.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಗಿಡಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Seed/root dip with Pseudomonas fluorescens @ 10 g/L.",
          "kn": "ಸೂಡೋಮೊನಾಸ್ ದ್ರಾವಣದಲ್ಲಿ ಬೀಜ/ಸಸಿ ಅದ್ದಿ."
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
          "supportedFacts": "Xanthomonas campestris pv. campestris diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cauliflower": [
    {
      "id": "cauliflower_dbm",
      "name": {
        "en": "Diamondback Moth in Cauliflower",
        "kn": "ಹೂಕೋಸಿನ ವಜ್ರ ಬೆನ್ನಿನ ಪತಂಗ"
      },
      "type": "pest",
      "pestCategory": "Foliar Defoliator",
      "scientificName": "Plutella xylostella",
      "affectedParts": {
        "en": "Leaves and young curd",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಹೂವಿನ ಗಡ್ಡೆ"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "maturity"
      ],
      "symptoms": {
        "en": "Perforated shot-hole leaves; larvae enter curd causing dirty frass contamination and yellow-brown curd decay.",
        "kn": "ಎಲೆಗಳನ್ನು ಜರಡಿಯಂತೆ ತಿನ್ನುತ್ತದೆ; ಹೂವಿನ ಗಡ್ಡೆಯೊಳಗೆ ತೂರಿ ಮಲ ವಿಸರ್ಜಿಸಿ ಕೊಳೆಯುವಂತೆ ಮಾಡುತ್ತದೆ."
      },
      "identification": {
        "en": "Pale green wiggling caterpillar, adult moth with diamond dorsal pattern.",
        "kn": "ತಿಳಿ ಹಸಿರು ಬಣ್ಣದ ಚುರುಕಾದ ಮರಿಹುಳು."
      },
      "lifeCycle": {
        "en": "Short cycle of 14-18 days in warm weather.",
        "kn": "೧೪-೧೮ ದಿನಗಳಲ್ಲಿ ಜೀವನ ಚಕ್ರ."
      },
      "favourableConditions": {
        "en": "Warm dry conditions.",
        "kn": "ಬೆಚ್ಚಗಿನ ಶುಷ್ಕ ಹವೆ."
      },
      "season": {
        "en": "Rabi season",
        "kn": "ಹಿಂಗಾರು ಹಂಗಾಮು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L with sticker.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಜೊತೆಗೆ ಅಂಟು ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Mustard trap crop (2 rows per 25 rows cauliflower).",
          "kn": "ಸಾಸಿವೆ ಆಕರ್ಷಕ ಬೆಳೆ ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Pheromone traps @ 10/acre.",
          "kn": "ಫೆರಮೋನ್ ಬಲೆ ಹಾಕಿ."
        },
        "biological": {
          "en": "Spray Bt @ 2 g/L in evening.",
          "kn": "ಬಿಟಿ ಜೈವಿಕ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Bt kurstaki",
          "dosage": "2 g/L",
          "preparation": "Foliar spray with sticker.",
          "frequency": "Every 8 days"
        }
      ],
      "preventionMeasures": [
        "Trap crop with mustard",
        "Pheromone monitoring"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Bengaluru"
      ],
      "cropId": "cauliflower",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Always add wetting agent.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for CAULIFLOWER",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Plutella xylostella biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (CAULIFLOWER)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Plutella xylostella biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cauliflower_alternaria_spot",
      "cropId": "cauliflower",
      "name": {
        "en": "Cauliflower Alternaria Leaf Spot",
        "kn": "ಹೂಕೋಸು ಆಲ್ಟರ್ನೇರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf & Curd Spot",
      "scientificName": "Alternaria brassicicola",
      "affectedParts": {
        "en": "Lower leaves and curds",
        "kn": "ಕೆಳಗಿನ ಎಲೆಗಳು ಮತ್ತು ಹೂಕೋಸು"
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
        "en": "Dark brown-to-black circular target spots on lower leaves and brown discoloration on developing white curds.",
        "kn": "ಕೆಳಗಿನ ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು-ಕಂದು ವೃತ್ತಾಕಾರದ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹೂಕೋಸಿನ ಮೇಲೆ ಕಂದು ಕಲೆಗಳು."
      },
      "identification": {
        "en": "Concentric dark circular leaf spots distinct from V-shaped yellow Black Rot.",
        "kn": "ವೃತ್ತಾಕಾರದ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and debris-borne conidia.",
        "kn": "ಬೀಜ ಮತ್ತು ಕಸಕಡ್ಡಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool damp weather and dense canopies.",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ."
      },
      "likelyCauses": {
        "en": "Cool damp weather and dense canopies.",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ."
      },
      "damageCharacteristics": {
        "en": "Dark brown-to-black circular target spots on lower leaves and brown discoloration on developing white curds.",
        "kn": "ಕೆಳಗಿನ ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು-ಕಂದು ವೃತ್ತಾಕಾರದ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಹೂಕೋಸಿನ ಮೇಲೆ ಕಂದು ಕಲೆಗಳು."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove heavily spotted lower leaves.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Hot-water seed treatment and 2-3 year crop rotation.",
          "kn": "ಬಿಸಿನೀರಿನ ಬೀಜೋಪಚಾರ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Destroy crop trash immediately after harvest.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ತ್ಯಾಜ್ಯ ಸುಡಿ."
        },
        "biological": {
          "en": "Spray Trichoderma viride @ 5 g/L.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Alternaria brassicicola diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "carrot": [
    {
      "id": "carrot_alternaria_blight",
      "name": {
        "en": "Carrot Alternaria Leaf Blight",
        "kn": "ಕ್ಯಾರೆಟ್ ಆಲ್ಟರ್ನೇರಿಯಾ ಎಲೆ ಕರಕಲು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Fungal Blight",
      "scientificName": "Alternaria dauci",
      "affectedParts": {
        "en": "Foliage, petioles, root crown",
        "kn": "ಎಲೆಗಳು, ತೊಟ್ಟು ಮತ್ತು ಗೆಡ್ಡೆಯ ಮೇಲ್ಭಾಗ"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "maturity"
      ],
      "symptoms": {
        "en": "Dark brown to black necrotic spots with yellow halos on leaf margins; leaves become bronze, curl and die; foliage breaks off when pulled during mechanical lifting.",
        "kn": "ಎಲೆಗಳ ಅಂಚಿನಲ್ಲಿ ಕಪ್ಪು-ಕಂದು ಚುಕ್ಕೆಗಳು ಮೂಡುತ್ತವೆ; ಎಲೆಗಳು ಸುಟ್ಟಂತಾಗಿ ಒಣಗುತ್ತವೆ; ಕ್ಯಾರೆಟ್ ಕೀಳುವಾಗ ಸೊಪ್ಪು ಮುರಿದುಬರುತ್ತದೆ."
      },
      "identification": {
        "en": "Irregular dark necrotic lesions on pinnate leaves, petiolar black streaks.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಕಪ್ಪು ಕರಕಲು ಕಲೆಗಳು."
      },
      "lifeCycle": {
        "en": "Seed-borne and debris-borne pathogen.",
        "kn": "ಬೀಜ ಮತ್ತು ಮಣ್ಣಿನ ಮೂಲಕ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm temperatures (25-28°C) with prolonged leaf wetness.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "season": {
        "en": "Rabi and Kharif",
        "kn": "ಹಿಂಗಾರು ಮತ್ತು ಮುಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Mancozeb 75% WP @ 2.5 g/L or Azoxystrobin 23% SC @ 1 ml/L.",
        "kn": "ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಅಜೋಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Crop rotation with non-umbelliferous crops; wide row spacing for canopy aeration.",
          "kn": "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ; ಸಸಿಗಳ ನಡುವೆ ಗಾಳಿಯಾಡುವಂತೆ ಅಂತರವಿರಲಿ."
        },
        "mechanical": {
          "en": "Destroy blighted foliage after harvest.",
          "kn": "ಕಟಾವಿನ ನಂತರ ಸೊಪ್ಪನ್ನು ಸುಟ್ಟುಹಾಕಿ."
        },
        "biological": {
          "en": "Seed treatment with Trichoderma viride @ 10 g/kg seed.",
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
          "phi": 15,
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
          "frequency": "Every 12 days"
        }
      ],
      "preventionMeasures": [
        "Hot water seed treatment at 50°C for 20 minutes",
        "Avoid overhead sprinkler irrigation"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Bengaluru"
      ],
      "cropId": "carrot",
      "problemType": "fungal_disease",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "maturity"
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "15 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Protective contact spray.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for CARROT",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Alternaria dauci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (CARROT)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Alternaria dauci biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "carrot_cutworm",
      "cropId": "carrot",
      "name": {
        "en": "Carrot Cutworm",
        "kn": "ಕ್ಯಾರೆಟ್ ಕತ್ತರಿಸುವ ಹುಳು (ಕಟ್‌ವರ್ಮ್)"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Noctuid Soil Caterpillar",
      "scientificName": "Agrotis ipsilon",
      "affectedParts": {
        "en": "Seedling stems at soil line and developing taproots",
        "kn": "ಬುಡದ ಕಾಂಡ ಮತ್ತು ಕ್ಯಾರೆಟ್ ಗೆಡ್ಡೆ"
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
        "en": "Night-feeding caterpillars cut young seedlings at ground level and chew shallow irregular pits on upper carrot roots.",
        "kn": "ರಾತ್ರಿ ವೇಳೆ ಹುಳುಗಳು ಸಸಿಗಳನ್ನು ಬುಡದಲ್ಲಿ ಕತ್ತರಿಸುತ್ತವೆ ಮತ್ತು ಕ್ಯಾರೆಟ್ ಗೆಡ್ಡೆಗಳಲ್ಲಿ ರಂಧ್ರ ಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Plump grey-brown caterpillars curled in a C-shape in soil near cut stems.",
        "kn": "ಮಣ್ಣಿನಲ್ಲಿ C-ಆಕಾರದಲ್ಲಿ ಸುತ್ತಿಕೊಂಡಿರುವ ಕಂದು ಹುಳು."
      },
      "lifeCycle": {
        "en": "Eggs laid on moist soil/weeds; larvae hide in soil by day and feed at night.",
        "kn": "ಹಗಲಿನಲ್ಲಿ ಮಣ್ಣಿನಲ್ಲಿ ಅಡಗಿ ರಾತ್ರಿ ತಿನ್ನುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Weedy fields and heavy organic mulch.",
        "kn": "ಕಳೆ ಹೆಚ್ಚಿರುವ ಹೊಲ."
      },
      "likelyCauses": {
        "en": "Weedy fields and heavy organic mulch.",
        "kn": "ಕಳೆ ಹೆಚ್ಚಿರುವ ಹೊಲ."
      },
      "damageCharacteristics": {
        "en": "Night-feeding caterpillars cut young seedlings at ground level and chew shallow irregular pits on upper carrot roots.",
        "kn": "ರಾತ್ರಿ ವೇಳೆ ಹುಳುಗಳು ಸಸಿಗಳನ್ನು ಬುಡದಲ್ಲಿ ಕತ್ತರಿಸುತ್ತವೆ ಮತ್ತು ಕ್ಯಾರೆಟ್ ಗೆಡ್ಡೆಗಳಲ್ಲಿ ರಂಧ್ರ ಮಾಡುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Hand-pick curled caterpillars from soil around freshly cut plants at dawn.",
        "kn": "ಬೆಳಿಗ್ಗೆ ಬಾಡಿದ ಸಸಿಯ ಬುಡದ ಮಣ್ಣಿನಿಂದ ಹುಳುಗಳನ್ನು ಆರಿಸಿ ನಾಶಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Deep summer ploughing to expose pupae; clean weeding.",
          "kn": "ಬೇಸಿಗೆಯಲ್ಲಿ ಆಳ ಉಳುಮೆ ಮತ್ತು ಕಳೆ ನಿಯಂತ್ರಣ."
        },
        "mechanical": {
          "en": "Flood irrigation where feasible to drive larvae to surface.",
          "kn": "ಅಗತ್ಯವಿದ್ದರೆ ನೀರು ಹಾಯಿಸಿ ಹುಳುಗಳನ್ನು ಹೊರತನ್ನಿ."
        },
        "biological": {
          "en": "Apply Steinernema entomopathogenic nematodes or Neem cake @ 100 kg/acre in soil.",
          "kn": "ಬೇವಿನ ಹಿಂಡಿ ಎಕರೆಗೆ 100 ಕೆಜಿ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ."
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
          "supportedFacts": "Agrotis ipsilon diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "radish": [
    {
      "id": "radish_mustard_sawfly",
      "name": {
        "en": "Mustard Sawfly on Radish",
        "kn": "ಮೂಲಂಗಿ ಗರಗಸ ನೊಣದ ಮರಿಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Foliar Defoliator",
      "scientificName": "Athalia lugens proxima",
      "affectedParts": {
        "en": "Seedling and vegetative leaves",
        "kn": "ಎಳೆಯ ಸಸಿಗಳು ಮತ್ತು ಎಲೆಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative"
      ],
      "symptoms": {
        "en": "Dark greenish-black caterpillars feed on tender leaves making numerous circular holes; skeletonize young radish plants leading to complete seedling loss in 3-5 days.",
        "kn": "ಕಪ್ಪು-ಹಸಿರು ಬಣ್ಣದ ಹುಳುಗಳು ಎಲೆಗಳನ್ನು ತಿಂದು ದುಂಡಗಿನ ರಂಧ್ರಗಳನ್ನು ಮಾಡುತ್ತವೆ; ಎಳೆಯ ಸಸಿಗಳನ್ನು ಸಂಪೂರ್ಣ ಬರಿದುಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Smooth, cylindrical, dark greenish-black larva resembling a caterpillar with 8 pairs of abdominal prolegs; curls into a loop and drops when shaken.",
        "kn": "ಕಪ್ಪು ಬಣ್ಣದ ನುಣುಪಾದ ಹುಳು; ಮುಟ್ಟಿದರೆ ಉಂಗುರದಂತೆ ಸುರುಳಿ ಸುತ್ತಿಕೊಳ್ಳುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Eggs inserted singly into leaf margins. Larval period 12-15 days. Pupates in soil.",
        "kn": "ಎಲೆಯ ಅಂಚಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool moist weather in early morning.",
        "kn": "ಮುಂಜಾನೆಯ ತಂಪು ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "Rabi and winter",
        "kn": "ಹಿಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Malathion 50% EC @ 1.5 ml/L or Quinalphos 25% EC @ 2 ml/L.",
        "kn": "ಮಲಾಥಿಯಾನ್ ಅಥವಾ ಕ್ವಿನಾಲ್‌ಫಾಸ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Summer ploughing; early morning collection of larvae.",
          "kn": "ಮುಂಜಾನೆ ವೇಳೆಯಲ್ಲಿ ಹುಳುಗಳನ್ನು ಕೈಯಿಂದ ಆಯ್ದು ನಾಶಮಾಡಿ."
        },
        "mechanical": {
          "en": "Handpick grubs in morning hours.",
          "kn": "ಕೈಯಿಂದ ಹೆಕ್ಕಿ ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory pentatomid bugs.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Malathion 50% EC",
          "tradeName": "Cythion",
          "dosage": "1.5",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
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
          "name": "5% Neem Seed Kernel Extract (NSKE)",
          "dosage": "50 ml/L",
          "preparation": "Spray at seedling stage.",
          "frequency": "Twice"
        }
      ],
      "preventionMeasures": [
        "Timely irrigation",
        "Soil stirring around seedlings"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Dharwad"
      ],
      "cropId": "radish",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Malathion 50% EC",
          "formulation": "EC",
          "exampleBrands": [
            "Cythion"
          ],
          "dosagePerLitre": "1.5 ml/L",
          "dosagePerAcre": "300 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Safe organophosphate with short residual life for root crops.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for RADISH",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Athalia lugens proxima biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (RADISH)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Athalia lugens proxima biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "radish_white_rust",
      "cropId": "radish",
      "name": {
        "en": "Radish White Rust",
        "kn": "ಮೂಲಂಗಿ ಬಿಳಿ ತುಕ್ಕು ರೋಗ"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete White Blister",
      "scientificName": "Albugo candida",
      "affectedParts": {
        "en": "Leaves and floral stalks",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಹೂ ದಂಟು"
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
        "en": "Raised shiny white chalky pustules (blisters) on lower leaf surface; floral shoots swell and twist (\"staghead\").",
        "kn": "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಹೊಳೆಯುವ ಗುಳ್ಳೆಗಳು ಕಾಣಿಸಿ ಹೂವಿನ ದಂಟು ತಿರುಚಿಕೊಳ್ಳುತ್ತದೆ."
      },
      "identification": {
        "en": "Porcelain-white raised blisters on abaxial leaf surface.",
        "kn": "ಎಲೆ ಹಿಂಭಾಗದಲ್ಲಿ ಬಿಳಿ ಗುಳ್ಳೆಗಳು."
      },
      "lifeCycle": {
        "en": "Oospores in soil and wind-borne sporangia.",
        "kn": "ಮಣ್ಣು ಮತ್ತು ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool moist weather (13-20°C).",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ."
      },
      "likelyCauses": {
        "en": "Cool moist weather (13-20°C).",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ."
      },
      "damageCharacteristics": {
        "en": "Raised shiny white chalky pustules (blisters) on lower leaf surface; floral shoots swell and twist (\"staghead\").",
        "kn": "ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಹೊಳೆಯುವ ಗುಳ್ಳೆಗಳು ಕಾಣಿಸಿ ಹೂವಿನ ದಂಟು ತಿರುಚಿಕೊಳ್ಳುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove infected lower leaves early.",
        "kn": "ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Crop rotation with non-crucifers and weed control.",
          "kn": "ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Destroy affected plants after harvest.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಗಿಡಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Apply Trichoderma harzianum in soil.",
          "kn": "ಮಣ್ಣಿನಲ್ಲಿ ಟ್ರೈಕೋಡರ್ಮಾ ಬಳಸಿ."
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
          "supportedFacts": "Albugo candida diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "beans": [
    {
      "id": "beans_pod_borer",
      "name": {
        "en": "Spotted Pod Borer",
        "kn": "ಹುರುಳಿಕಾಯಿ ಚುಕ್ಕೆ ಕಾಯಿ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Flower & Pod Borer",
      "scientificName": "Maruca vitrata",
      "affectedParts": {
        "en": "Flower buds, flowers, leaves, pods",
        "kn": "ಹೂಮೊಗ್ಗು, ಹೂವು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Webbed leaves, flower clusters and pods with silk and excreta; larvae feed inside webbed mass boring into pods and chewing developing seeds.",
        "kn": "ಹೂವು ಮತ್ತು ಕಾಯಿಗಳನ್ನು ಒಟ್ಟಿಗೆ ಸೇರಿಸಿ ಗೂಡು ಕಟ್ಟಿ ಒಳಗೆ ಇದ್ದು ತಿನ್ನುತ್ತದೆ; ಕಾಯಿಗಳಿಗೆ ರಂಧ್ರ ಮಾಡಿ ಕಾಳುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."
      },
      "identification": {
        "en": "Pale greenish-white larva with distinct double rows of dark brown spots along back.",
        "kn": "ಬೆನ್ನಿನ ಮೇಲೆ ಎರಡು ಸಾಲಿನ ಕಪ್ಪು ಚುಕ್ಕೆಗಳುಳ್ಳ ಬಿಳಿ-ಹಸಿರು ಹುಳು."
      },
      "lifeCycle": {
        "en": "Lays scale-like eggs on buds and flowers. Larval stage 10-14 days. Pupates in webbed debris.",
        "kn": "ಹೂವುಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಗೂಡಿನೊಳಗೇ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather with frequent light rains during flowering.",
        "kn": "ಮೋಡ ಕವಿದ ವಾತಾವರಣ ಮತ್ತು ತೇವಾಂಶ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಅಥವಾ ಎಮಾಮೆಕ್ಟಿನ್ ಬೆಂಜೊಯೇಟ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Avoid dense planting; intercrop with maize.",
          "kn": "ಸಸಿಗಳ ಸಾಂದ್ರತೆ ಹೆಚ್ಚಿರದಂತೆ ನೋಡಿಕೊಳ್ಳಿ."
        },
        "mechanical": {
          "en": "Remove and destroy webbed inflorescences and pods.",
          "kn": "ಗೂಡು ಕಟ್ಟಿದ ಹೂಗೊಂಚಲುಗಳನ್ನು ಮುರಿದು ನಾಶಮಾಡಿ."
        },
        "biological": {
          "en": "Spray Bacillus thuringiensis @ 2 g/L or 5% NSKE at flower initiation.",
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
          "phi": 3,
          "safetyNotes": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
          "cibrcApproved": true,
          "formulation": "SC",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Green Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "5% NSKE",
          "dosage": "50 ml/L",
          "preparation": "Spray at flower bud opening.",
          "frequency": "Every 8 days"
        }
      ],
      "preventionMeasures": [
        "Collect webbed clusters promptly",
        "Deep summer ploughing"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Bengaluru POP"
      ],
      "cropId": "beans",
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
          "dosagePerAcre": "60 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Target at first flower flush.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BEANS)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Maruca vitrata biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru POP",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BEANS)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Maruca vitrata biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "beans_rust",
      "cropId": "beans",
      "name": {
        "en": "French Bean Rust",
        "kn": "ಹುರುಳಿಕಾಯಿ ತುಕ್ಕು ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Rust",
      "scientificName": "Uromyces appendiculatus",
      "affectedParts": {
        "en": "Leaves and pods",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಕಾಯಿಗಳು"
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
        "en": "Small yellow spots on leaves turning into powdery reddish-brown pustules surrounded by yellow halos on leaf undersides.",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಹಳದಿ ಅಂಚಿನ ಕೆಂಪು-ಕಂದು ತುಕ್ಕು ಗುಳ್ಳೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "identification": {
        "en": "Reddish-brown dusty pustules on abaxial leaf surface.",
        "kn": "ಕೆಂಪು-ಕಂದು ತುಕ್ಕು ಪುಡಿ."
      },
      "lifeCycle": {
        "en": "Wind-borne urediniospores.",
        "kn": "ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Moderate temperatures (17-27°C) and prolonged leaf wetness.",
        "kn": "ಮಧ್ಯಮ ಉಷ್ಣಾಂಶ ಮತ್ತು ಎಲೆ ತೇವಾಂಶ."
      },
      "likelyCauses": {
        "en": "Moderate temperatures (17-27°C) and prolonged leaf wetness.",
        "kn": "ಮಧ್ಯಮ ಉಷ್ಣಾಂಶ ಮತ್ತು ಎಲೆ ತೇವಾಂಶ."
      },
      "damageCharacteristics": {
        "en": "Small yellow spots on leaves turning into powdery reddish-brown pustules surrounded by yellow halos on leaf undersides.",
        "kn": "ಎಲೆಯ ಹಿಂಭಾಗದಲ್ಲಿ ಹಳದಿ ಅಂಚಿನ ಕೆಂಪು-ಕಂದು ತುಕ್ಕು ಗುಳ್ಳೆಗಳು ಕಾಣಿಸುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Avoid working in wet foliage; consult KVK if spreading rapidly.",
        "kn": "ಒದ್ದೆ ಎಲೆಗಳ ನಡುವೆ ಓಡಾಡಬೇಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant resistant cultivars; 2-year crop rotation.",
          "kn": "ನಿರೋಧಕ ತಳಿಗಳು ಮತ್ತು ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Remove and compost/burn heavily infected vines.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಬಳ್ಳಿಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Preventive spray of Neem oil or Pseudomonas fluorescens.",
          "kn": "ಬೇವಿನ ಎಣ್ಣೆ ಅಥವಾ ಸೂಡೋಮೊನಾಸ್ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Uromyces appendiculatus diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "okra": [
    {
      "id": "okra_shoot_fruit_borer",
      "name": {
        "en": "Okra Shoot & Fruit Borer",
        "kn": "ಬೆಂಡೆಕಾಯಿ ಕುಡಿ ಮತ್ತು ಕಾಯಿ ಕೊರಕ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Borer Pest",
      "scientificName": "Earias vittella / E. insulana",
      "affectedParts": {
        "en": "Terminal vegetative shoots, flower buds, tender pods",
        "kn": "ಚಿಗುರು, ಮೊಗ್ಗು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Terminal shoots droop and wilt in vegetative stage; bored shoots dry and snap; caterpillars bore into pods making them deformed, bent, and unmarketable with holes plugged by dark excreta.",
        "kn": "ಬೆಳವಣಿಗೆ ಹಂತದಲ್ಲಿ ಚಿಗುರು ಬಾಡಿ ಜೋತುಬೀಳುತ್ತದೆ; ಕಾಯಿಗಳನ್ನು ಕೊರೆದು ಡೊಂಕಾಗಿಸುತ್ತದೆ, ರಂಧ್ರದಿಂದ ಕಪ್ಪನೆಯ ಹಿಕ್ಕೆಗಳು ಹೊರಬರುತ್ತವೆ."
      },
      "identification": {
        "en": "Spiny caterpillar, brownish-green with white longitudinal median band and orange spots. Adult moth has green forewings with a wedge-shaped white band.",
        "kn": "ಮೈಮೇಲೆ ಸಣ್ಣ ಮುಳ್ಳುಗಳಿರುವ ಕಂದು-ಹಸಿರು ಹುಳು; ಪ್ರೌಢ ಚಿಟ್ಟೆಯ ರೆಕ್ಕೆಗಳು ಹಸಿರಾಗಿದ್ದು ಬಿಳಿ ಪಟ್ಟಿ ಇರುತ್ತದೆ."
      },
      "lifeCycle": {
        "en": "Lays spherical blue-green crowned eggs singly on flower buds and leaves. Larvae develop in 10-16 days. Pupates in boat-shaped cocoon.",
        "kn": "ಮೊಗ್ಗುಗಳ ಮೇಲೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ದೋಣಿಯಾಕಾರದ ಗೂಡಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (26-32°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Clip and burn drooping shoots; install Ervitlure pheromone traps @ 8/acre; spray Chlorantraniliprole 18.5% SC @ 0.3 ml/L or Emamectin Benzoate 5% SG @ 0.4 g/L.",
        "kn": "ಬಾಡಿದ ಕುಡಿಗಳನ್ನು ಮುರಿದು ನಾಶಮಾಡಿ; ಫೆರಮೋನ್ ಬಲೆ ಹಾಕಿ; ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Clipping and destruction of affected shoots at 35-40 DAS; avoid ratoon crop.",
          "kn": "೩೫-೪೦ ನೇ ದಿನಕ್ಕೆ ಬಾಡಿದ ಕುಡಿಗಳನ್ನು ಕತ್ತರಿಸಿ ಸುಟ್ಟುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Install pheromone traps @ 10/ha; handpick damaged fruits.",
          "kn": "ಫೆರಮೋನ್ ಬಲೆ ಅಳವಡಿಸಿ."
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
          "waterVolume": "200 L/acre",
          "phi": 3,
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
          "preparation": "Apply at vegetative shoot emergence.",
          "frequency": "Every 8-10 days"
        }
      ],
      "preventionMeasures": [
        "Regular shoot clipping in vegetative phase",
        "Prompt destruction of old stalks"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad POP"
      ],
      "cropId": "okra",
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Harvest ripe pods before spraying; observe 3-day PHI.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (OKRA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Earias vittella / E. insulana biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (OKRA)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Earias vittella / E. insulana biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "okra_yellow_vein_mosaic",
      "name": {
        "en": "Yellow Vein Mosaic Virus (YVMV)",
        "kn": "ಬೆಂಡೆಕಾಯಿ ಹಳದಿ ನರ ನಂಜು ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Viral Disease (Whitefly Vector)",
      "scientificName": "Bhendi Yellow Vein Mosaic Virus (Vector: Bemisia tabaci)",
      "affectedParts": {
        "en": "Leaves, veins, pods",
        "kn": "ಎಲೆಗಳು, ನರಗಳು ಮತ್ತು ಕಾಯಿಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Homogeneous network of yellow veins standing out against green interveinal tissue; severe chlorosis of whole leaf; stunted plant growth with small, hard, pale yellow pods.",
        "kn": "ಎಲೆಯ ನರಗಳು ಹಳದಿಯಾಗಿ ಎದ್ದುಕಾಣುತ್ತವೆ; ಇಡೀ ಎಲೆ ಹಳದಿಯಾಗುತ್ತದೆ; ಕಾಯಿಗಳು ಹಳದಿಯಾಗಿ ಗಿಡ್ಡವಾಗಿ ಗಟ್ಟಿಯಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Diagnostic yellow network of veins; swarms of tiny whiteflies fluttering when foliage disturbed.",
        "kn": "ಎಲೆಗಳ ನರಗಳು ಹಳದಿಯಾಗುವುದು ಮತ್ತು ಬೆಳ್ಳನೆಯ ನೊಣಗಳು ಹಾರಾಡುವುದು."
      },
      "lifeCycle": {
        "en": "Transmitted persistently by whitefly Bemisia tabaci. Survives in malvaceous weeds (Abutilon indicum).",
        "kn": "ಬಿಳಿ ನೊಣಗಳ ಮೂಲಕ ಗಿಡದಿಂದ ಗಿಡಕ್ಕೆ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Hot dry weather favouring whitefly multiplication.",
        "kn": "ಬಿಸಿಲು ಮತ್ತು ಶುಷ್ಕ ಹವೆ."
      },
      "season": {
        "en": "Summer and late Kharif",
        "kn": "ಬೇಸಿಗೆ ಮತ್ತು ಮುಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Rogue out and bury infected plants immediately; spray Diafenthiuron 50% WP @ 1.2 g/L or Spiromesifen 22.9% SC @ 1 ml/L to control vector whiteflies.",
        "kn": "ರೋಗಪೀಡಿತ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ಹೂತುಹಾಕಿ; ಬಿಳಿ ನೊಣಗಳ ನಿಯಂತ್ರಣಕ್ಕೆ ಡಯಾಫೆಂಥಿಯುರಾನ್ ಅಥವಾ ಸ್ಪೈರೋಮೆಸಿಫೆನ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Plant YVMV-resistant varieties like Arka Anamika, Parbhani Kranti; destroy malvaceous weeds around borders.",
          "kn": "ರೋಗ ನಿರೋಧಕ ತಳಿಗಳಾದ ಅರ್ಕಾ ಅನಾಮಿಕಾ ಬೆಳೆಯಿರಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 15-20 traps/acre.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve predatory mirid bugs and spiders.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Diafenthiuron 50% WP",
          "tradeName": "Pegasus",
          "dosage": "1.2",
          "unit": "g/L",
          "waterVolume": "200 L/acre",
          "phi": 5,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "WP",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Neem Oil 10000 ppm",
          "dosage": "3 ml/L",
          "preparation": "Spray on underside of leaves.",
          "frequency": "Every 7 days"
        }
      ],
      "preventionMeasures": [
        "Seed treatment with Imidacloprid 70% WS @ 5 g/kg seed",
        "Yellow sticky traps at 15 DAS"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "okra",
      "problemType": "viral_disease",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Diafenthiuron 50% WP",
          "formulation": "WP",
          "exampleBrands": [
            "Pegasus"
          ],
          "dosagePerLitre": "1.2 g/L",
          "dosagePerAcre": "240 g in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "5 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Controls all whitefly nymph and adult stages.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (OKRA)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bhendi Yellow Vein Mosaic Virus (Vector: Bemisia tabaci) biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (OKRA)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Bhendi Yellow Vein Mosaic Virus (Vector: Bemisia tabaci) biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "cucumber": [
    {
      "id": "cucumber_fruit_fly",
      "name": {
        "en": "Melon Fruit Fly in Cucumber",
        "kn": "ಸೌತೆಕಾಯಿ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera cucurbitae",
      "affectedParts": {
        "en": "Ovary, young tender fruits",
        "kn": "ಎಳೆಯ ಸೌತೆಕಾಯಿಗಳು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Puncture marks with amber resinous drop on young fruit; fruit turns yellow, curves/deforms, rots internally with hundreds of wriggling maggots inside.",
        "kn": "ಕಾಯಿಯ ಮೇಲೆ ಸೂಜಿಯಿಂದ ಚುಚ್ಚಿದ ಗುರುತು ಮತ್ತು ಅಂಟು ಸೋರುವುದು; ಕಾಯಿ ಡೊಂಕಾಗಿ ಒಳಗಡೆ ಬಿಳಿ ಹುಳುಗಳು (ಮ್ಯಾಗಟ್ಸ್) ಕೊಳೆಯುವಂತೆ ಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Yellowish-brown fly with dark brown bands on wings and yellow spots on thorax. Maggots are legless creamy white.",
        "kn": "ರೆಕ್ಕೆಗಳ ಮೇಲೆ ಕಂದು ಪಟ್ಟೆಗಳುಳ್ಳ ಹಳದಿ ನೊಣ; ಕಾಲುಗಳಿಲ್ಲದ ಬಿಳಿ ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Eggs inserted 2-4 mm inside fruit skin. Maggots feed for 6-10 days. Pupates in soil 5-10 cm deep.",
        "kn": "ಕಾಯಿಯ ಚರ್ಮದೊಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (24-30°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶದ ಹವೆ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Cue-lure fruit fly traps @ 10-12/acre; apply bait spray of Jaggery (10 g) + Malathion 50% EC (2 ml) per liter on borders.",
        "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆಗಳನ್ನು ಹಾಕಿ; ಬೆಲ್ಲ ಮತ್ತು ಮಲಾಥಿಯಾನ್ ಬೆರೆಸಿ ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Collect and bury infested rotting fruits deep in soil (at least 60 cm).",
          "kn": "ಕೊಳೆತ ಕಾಯಿಗಳನ್ನು ಆಯ್ದು ಆಳವಾದ ಗುಂಡಿಯಲ್ಲಿ ಹೂತುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Install Cue-lure parapheromone traps @ 12 traps/ha; wrap young fruits with paper bags.",
          "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve Opius fletcheri larval parasitoids.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ನೊಣಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bait Spray: Jaggery 10 g + Malathion 50% EC 2 ml/L",
          "tradeName": "Poison Bait Spray",
          "dosage": "Spot spray on border foliage (not whole crop)",
          "unit": "ml/L",
          "waterVolume": "50 L/acre spot spray",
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
          "name": "Cue-lure Pheromone Traps",
          "dosage": "10 traps/acre",
          "preparation": "Commercial traps hung at trellis height.",
          "frequency": "Recharge lure every 45 days"
        }
      ],
      "preventionMeasures": [
        "Field sanitation: never leave dropped fruits on ground",
        "Plough field after crop harvest to kill pupae"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad POP"
      ],
      "cropId": "cucumber",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bait Spray: Jaggery 10 g + Malathion 50% EC 2 ml/L",
          "formulation": "EC",
          "exampleBrands": [
            "Poison Bait Spray"
          ],
          "dosagePerLitre": "Spot spray on border foliage (not whole crop) ml/L",
          "dosagePerAcre": "NaN ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spray as coarse droplets on lower surface of border rows only.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (CUCUMBER)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad POP",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (CUCUMBER)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "cucumber_downy_mildew",
      "name": {
        "en": "Cucumber Downy Mildew",
        "kn": "ಸೌತೆಕಾಯಿ ಬೂದಿ/ಡೌನಿ ಶಿಲೀಂಧ್ರ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Foliar Blight",
      "scientificName": "Pseudoperonospora cubensis",
      "affectedParts": {
        "en": "Leaves",
        "kn": "ಎಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Angular, pale green to yellow chlorotic lesions restricted by leaf veins on upper leaf surface; purple-gray downy fungal growth on corresponding lower surface; leaves scorch and collapse.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನರಗಳ ನಡುವೆ ಸೀಮಿತವಾದ ಹಳದಿ ಬಣ್ಣದ ಕೋನಾಕಾರದ ಚುಕ್ಕೆಗಳು; ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ಬಣ್ಣದ ಬೂಸ್ಟು ಬೆಳೆಯುವುದು."
      },
      "identification": {
        "en": "Angular yellow lesions strictly delimited by veins; grayish purplish sporulation below.",
        "kn": "ಕೋನಾಕಾರದ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಕೆಳಭಾಗದ ನೇರಳೆ ಬೂಸ್ಟು."
      },
      "lifeCycle": {
        "en": "Airborne sporangia spread long distances. Free water on leaf needed for infection.",
        "kn": "ಗಾಳಿಯ ಮೂಲಕ ಹರಡುತ್ತದೆ; ಎಲೆಯ ಮೇಲೆ ನೀರಿನ ಹನಿಗಳು ಬೇಕು."
      },
      "favourableConditions": {
        "en": "High relative humidity (>85%) and moderate temperatures (16-24°C) with morning dew.",
        "kn": "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "season": {
        "en": "Kharif and post-monsoon",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ನಂತರದ ಅವಧಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L or Dimethomorph 50% WP @ 1 g/L.",
        "kn": "ಸೈಮೊಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಡೈಮೆಥೊಮಾರ್ಫ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Trellis training for vertical aeration; avoid overhead sprinkler irrigation.",
          "kn": "ಬಳ್ಳಿಗಳನ್ನು ಚಪ್ಪರ ಅಥವಾ ತಂತಿಯ ಮೇಲೆ ಹಬ್ಬಿಸಿ; ತುಂತುರು ನೀರಾವರಿ ಬೇಡ."
        },
        "mechanical": {
          "en": "Prune infected lower senescent leaves.",
          "kn": "ಕೆಳಗಿನ ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Foliar spray of Trichoderma harzianum @ 10 g/L preventively.",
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
          "phi": 5,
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
          "preparation": "Apply preventively.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Drip irrigation under mulch",
        "Grow on trellises instead of ground trailing"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Bengaluru"
      ],
      "cropId": "cucumber",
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
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "5 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Spray both upper and lower leaf surfaces thoroughly.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for CUCUMBER",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Pseudoperonospora cubensis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (CUCUMBER)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Pseudoperonospora cubensis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "pumpkin": [
    {
      "id": "pumpkin_red_beetle",
      "name": {
        "en": "Red Pumpkin Beetle",
        "kn": "ಕುಂಬಳ ಕೆಂಪು ದುಂಬಿ"
      },
      "type": "pest",
      "pestCategory": "Foliar & Root Pest",
      "scientificName": "Aulacophora foveicollis",
      "affectedParts": {
        "en": "Cotyledons, tender leaves, roots and flowers",
        "kn": "ಮೊಳಕೆ ಎಲೆಗಳು, ಚಿಗುರು ಮತ್ತು ಬೇರುಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative",
        "flowering"
      ],
      "symptoms": {
        "en": "Adult beetles bite circular holes on leaves in vegetative stage; grubs feed on roots underground causing sudden wilting of vines; severe seedling mortality.",
        "kn": "ಕೆಂಪು ದುಂಬಿಗಳು ಎಲೆಗಳನ್ನು ತಿಂದು ದುಂಡಗಿನ ರಂಧ್ರಗಳನ್ನು ಮಾಡುತ್ತವೆ; ಮರಿಹುಳುಗಳು ಮಣ್ಣಿನಲ್ಲಿ ಬೇರುಗಳನ್ನು ತಿಂದು ಬಳ್ಳಿಯು ಹಠಾತ್ತನೆ ಬಾಡುವಂತೆ ಮಾಡುತ್ತವೆ."
      },
      "identification": {
        "en": "Oblong, bright orange-red shiny beetle (6-8 mm). Grubs are creamy white with brown head in soil.",
        "kn": "ಹೊಳೆಯುವ ಕಿತ್ತಳೆ-ಕೆಂಪು ಬಣ್ಣದ ದುಂಬಿ."
      },
      "lifeCycle": {
        "en": "Eggs laid in moist soil near plant base. Grubs live in soil 14-25 days feeding on roots. Pupation in soil.",
        "kn": "ಬುಡದ ಮಣ್ಣಿನಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಬೇರುಗಳನ್ನು ತಿನ್ನುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm sunny weather in spring and summer.",
        "kn": "ಬಿಸಿಲು ಮತ್ತು ಸಾಧಾರಣ ಉಷ್ಣತೆ."
      },
      "season": {
        "en": "Summer and Kharif",
        "kn": "ಬೇಸಿಗೆ ಮತ್ತು ಮುಂಗಾರು"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Dust wood ash mixed with kerosene on seedlings in morning, or spray Dichlorvos 76% EC @ 1 ml/L or Chlorpyrifos 20% EC @ 2 ml/L.",
        "kn": "ಬೂದಿಗೆ ಸೀಮೆಎಣ್ಣೆ ಬೆರೆಸಿ ಸಸಿಗಳ ಮೇಲೆ ಧೂಳೀಕರಿಸಿ ಅಥವಾ ಕ್ಲೋರ್ಫೈರಿಫಾಸ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Deep summer ploughing to destroy overwintering grubs and pupae; early morning hand collection.",
          "kn": "ಬೇಸಿಗೆ ಉಳುಮೆ ಮಾಡಿ; ಮುಂಜಾನೆ ದುಂಬಿಗಳನ್ನು ಆಯ್ದು ನಾಶಮಾಡಿ."
        },
        "mechanical": {
          "en": "Hand net collection in cool early morning when beetles are sluggish.",
          "kn": "ಬೆಳಗಿನ ಜಾವ ದುಂಬಿಗಳನ್ನು ಕೈಯಿಂದ ಹೆಕ್ಕಿ ಸೀಮೆಎಣ್ಣೆ ನೀರಿನಲ್ಲಿ ಹಾಕಿ."
        },
        "biological": {
          "en": "Conserve predatory carabid ground beetles.",
          "kn": "ನೆಲದ ಪರಭಕ್ಷಕ ದುಂಬಿಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorpyrifos 20% EC",
          "tradeName": "Dursban",
          "dosage": "2.0",
          "unit": "ml/L",
          "waterVolume": "200 L/acre (foliage and root drench)",
          "phi": 10,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
          "cibrcApproved": true,
          "formulation": "EC",
          "rei": "Not Applicable (Pre-sowing Seed Dressing)",
          "toxicityBand": "Blue Label"
        }
      ],
      "organicSolutions": [
        {
          "name": "Wood Ash + Neem Seed Powder dusting",
          "dosage": "5 kg ash + 1 kg neem powder / acre",
          "preparation": "Dust on wet foliage at dawn.",
          "frequency": "At seedling emergence"
        }
      ],
      "preventionMeasures": [
        "Dusting wood ash on young cotyledonary leaves",
        "Crop rotation"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "pumpkin",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative",
        "flowering"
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
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "10 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Apply around root zone to control subterranean grubs.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (PUMPKIN)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Aulacophora foveicollis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (PUMPKIN)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Aulacophora foveicollis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "pumpkin_powdery_mildew",
      "cropId": "pumpkin",
      "name": {
        "en": "Pumpkin Powdery Mildew",
        "kn": "ಕುಂಬಳಕಾಯಿ ಬೂದಿ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Powdery Mildew",
      "scientificName": "Podosphaera xanthii",
      "affectedParts": {
        "en": "Upper and lower leaf surfaces and petioles",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ತೊಟ್ಟುಗಳು"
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
        "en": "White powdery talcum-like patches on both leaf surfaces; leaves turn yellow, brittle and die prematurely.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಬೂದಿ ಪುಡಿಯಂತಹ ಪದರ ಕಾಣಿಸಿ ಎಲೆಗಳು ಒಣಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Superficial white powdery spots on upper leaf surface (unlike angular yellow Downy Mildew spots).",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂದಿ ಪುಡಿ."
      },
      "lifeCycle": {
        "en": "Airborne conidia thrive even without free leaf water.",
        "kn": "ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry days and humid nights (20-27°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಒಣ ಹಗಲು ಮತ್ತು ಆರ್ದ್ರ ರಾತ್ರಿ."
      },
      "likelyCauses": {
        "en": "Warm dry days and humid nights (20-27°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಒಣ ಹಗಲು ಮತ್ತು ಆರ್ದ್ರ ರಾತ್ರಿ."
      },
      "damageCharacteristics": {
        "en": "White powdery talcum-like patches on both leaf surfaces; leaves turn yellow, brittle and die prematurely.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಬಿಳಿ ಬೂದಿ ಪುಡಿಯಂತಹ ಪದರ ಕಾಣಿಸಿ ಎಲೆಗಳು ಒಣಗುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Remove old heavily infected lower leaves.",
        "kn": "ಹಳೆಯ ಬಾಧಿತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Adequate spacing and sunlight exposure.",
          "kn": "ಸರಿಯಾದ ಅಂತರ ಮತ್ತು ಸೂರ್ಯನ ಬೆಳಕು."
        },
        "mechanical": {
          "en": "Destroy cucurbit vines after harvest.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಬಳ್ಳಿಗಳನ್ನು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Spray Neem oil 3 ml/L or Bacillus subtilis.",
          "kn": "ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Podosphaera xanthii diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "bitter_gourd": [
    {
      "id": "bitter_gourd_fruit_fly",
      "name": {
        "en": "Melon Fruit Fly in Bitter Gourd",
        "kn": "ಹಾಗಲಕಾಯಿ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera cucurbitae",
      "affectedParts": {
        "en": "Ovary, developing fruits",
        "kn": "ಹೂವಿನ ಅಂಡಾಶಯ ಮತ್ತು ಎಳೆಯ ಹಾಗಲಕಾಯಿಗಳು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Brown puncture marks oozing resin; infested bitter gourds turn yellow prematurely, curve at puncture site, rot internally with white maggots.",
        "kn": "ಕಾಯಿಯ ಮೇಲೆ ಚುಚ್ಚಿದ ಗುರುತು, ಕಾಯಿ ಹಳದಿಯಾಗಿ ಡೊಂಕಾಗುವುದು ಮತ್ತು ಒಳಗಡೆ ಬಿಳಿ ಹುಳುಗಳು ತುಂಬಿ ಕೊಳೆಯುವುದು."
      },
      "identification": {
        "en": "Yellow-brown fly with banded wings; creamy white legless maggots.",
        "kn": "ರೆಕ್ಕೆಗಳಲ್ಲಿ ಕಂದು ಪಟ್ಟೆಗಳುಳ್ಳ ಹಳದಿ ನೊಣ."
      },
      "lifeCycle": {
        "en": "Eggs laid under skin; maggots develop in 6-9 days; pupates in soil.",
        "kn": "ಕಾಯಿಯ ಒಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid conditions.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Cue-lure traps @ 10/acre; spot bait spray with Jaggery (10 g) + Malathion (2 ml/L) on border trellis posts.",
        "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆಗಳನ್ನು ಹಾಕಿ; ಬೆಲ್ಲ ಮತ್ತು ಮಲಾಥಿಯಾನ್ ಬೆರೆಸಿ ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Collect and bury fallen fruits in deep pits (minimum 2 feet).",
          "kn": "ಉದುರಿದ ಕಾಯಿಗಳನ್ನು ಆಳವಾದ ಗುಂಡಿಯಲ್ಲಿ ಹೂತುಹಾಕಿ."
        },
        "mechanical": {
          "en": "Bagging individual fruits with butter paper/polythene immediately after flower drop.",
          "kn": "ಹೂವು ಉದುರಿದ ತಕ್ಷಣ ಎಳೆಯ ಕಾಯಿಗಳಿಗೆ ಕಾಗದದ ಚೀಲ ಕಟ್ಟಿ."
        },
        "biological": {
          "en": "Conserve larval parasitoids.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ನೊಣಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bait Spray: Jaggery 10 g + Malathion 50% EC 2 ml/L",
          "tradeName": "Bait spray",
          "dosage": "Spot spray on border posts and non-crop leaves",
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
          "name": "Fruit Bagging + Cue-lure traps",
          "dosage": "10 traps/acre",
          "preparation": "Cover young fruits with breathable sleeves.",
          "frequency": "Throughout fruiting"
        }
      ],
      "preventionMeasures": [
        "Individual fruit bagging prevents 100% fly attacks",
        "Clean field sanitation"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "bitter_gourd",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bait Spray: Jaggery 10 g + Malathion 50% EC 2 ml/L",
          "formulation": "EC",
          "exampleBrands": [
            "Bait spray"
          ],
          "dosagePerLitre": "Spot spray on border posts and non-crop leaves ml/L",
          "dosagePerAcre": "NaN ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spot application only.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BITTER_GOURD)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (BITTER_GOURD)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "bitter_gourd_downy_mildew",
      "cropId": "bitter_gourd",
      "name": {
        "en": "Bitter Gourd Downy Mildew",
        "kn": "ಹಾಗಲಕಾಯಿ ತುಪ್ಪಳ ರೋಗ (ಡೌನಿ ಮಿಲ್ಡ್ಯೂ)"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Downy Mildew",
      "scientificName": "Pseudoperonospora cubensis",
      "affectedParts": {
        "en": "Leaves",
        "kn": "ಎಲೆಗಳು"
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
        "en": "Angular pale green to yellow spots bounded by leaf veins on upper surface; purplish-grey downy growth on leaf underside.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ತುಪ್ಪಳ."
      },
      "identification": {
        "en": "Vein-delimited angular yellow mosaic-like spots with grey-purple abaxial fuzz.",
        "kn": "ನರಗಳ ನಡುವಿನ ಹಳದಿ ಕಲೆ ಮತ್ತು ಹಿಂಭಾಗದ ತುಪ್ಪಳ."
      },
      "lifeCycle": {
        "en": "Airborne sporangia spread rapidly during cool wet nights.",
        "kn": "ತಂಪಾದ ರಾತ್ರಿಗಳಲ್ಲಿ ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "High humidity, dew, and 15-22°C nights.",
        "kn": "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "likelyCauses": {
        "en": "High humidity, dew, and 15-22°C nights.",
        "kn": "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "damageCharacteristics": {
        "en": "Angular pale green to yellow spots bounded by leaf veins on upper surface; purplish-grey downy growth on leaf underside.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ತುಪ್ಪಳ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Improve air circulation on trellises; avoid evening overhead watering.",
        "kn": "ಚಪ್ಪರದ ಮೇಲೆ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Train vines on raised pandal/trellis; drip irrigation.",
          "kn": "ಚಪ್ಪರ ಮತ್ತು ಹನಿ ನೀರಾವರಿ ಬಳಸಿ."
        },
        "mechanical": {
          "en": "Prune severely infected lower leaves.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಕೆಳಗಿನ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ."
        },
        "biological": {
          "en": "Preventive Trichoderma / Pseudomonas spray.",
          "kn": "ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Pseudoperonospora cubensis diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "bottle_gourd": [
    {
      "id": "bottle_gourd_fruit_fly",
      "name": {
        "en": "Bottle Gourd Fruit Fly",
        "kn": "ಸೋರೆಕಾಯಿ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Fruit Boring Maggot",
      "scientificName": "Bactrocera cucurbitae",
      "affectedParts": {
        "en": "Tender developing fruits",
        "kn": "ಎಳೆಯ ಸೋರೆಕಾಯಿಗಳು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Stunted distorted gourds with gum exuding from sting punctures; internal rotting with creamy maggots.",
        "kn": "ಚುಚ್ಚಿದ ಜಾಗದಲ್ಲಿ ಅಂಟು ಸೋರುವುದು; ಕಾಯಿ ಡೊಂಕಾಗಿ ಒಳಗಡೆ ಬಿಳಿ ಹುಳುಗಳು ತುಂಬಿ ಕೊಳೆಯುವುದು."
      },
      "identification": {
        "en": "Banded-wing fruit fly and headless maggots.",
        "kn": "ಹಳದಿ ನೊಣ ಮತ್ತು ಬಿಳಿ ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Egg to adult in 14-20 days.",
        "kn": "೧೫-೨೦ ದಿನಗಳಲ್ಲಿ ಜೀವನ ಚಕ್ರ."
      },
      "favourableConditions": {
        "en": "Warm humid spells.",
        "kn": "ಬೆಚ್ಚಗಿನ ತೇವಾಂಶ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Install Cue-lure traps @ 10/acre; spot spray jaggery + malathion bait.",
        "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆ ಹಾಕಿ; ಬೆಲ್ಲದ ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Deep ploughing after harvest to expose pupae to solar heat.",
          "kn": "ಕಟಾವಿನ ನಂತರ ಆಳವಾಗಿ ಉಳುಮೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Cue-lure parapheromone traps @ 10-12/acre.",
          "kn": "ಕ್ಯೂ-ಲೂರ್ ಬಲೆ ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve eulophid and braconid parasitoids.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Bait Spray (Malathion 50% EC 2 ml + Jaggery 10 g/L)",
          "tradeName": "Poison Bait",
          "dosage": "Spot spray",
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
          "preparation": "Hang at trellis canopy height.",
          "frequency": "Recharge every 45 days"
        }
      ],
      "preventionMeasures": [
        "Bury infested fruits immediately",
        "Wrap fruits with paper sleeves"
      ],
      "references": [
        "ICAR-IIHR",
        "UAS Bengaluru"
      ],
      "cropId": "bottle_gourd",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Bait Spray (Malathion 50% EC 2 ml + Jaggery 10 g/L)",
          "formulation": "EC",
          "exampleBrands": [
            "Poison Bait"
          ],
          "dosagePerLitre": "Spot spray ml/L",
          "dosagePerAcre": "NaN ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Blue Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Spot spray on border poles only.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR",
          "documentTitle": "ICAR-IIHR Diagnostic & Protection Guidelines for BOTTLE_GOURD",
          "sourceUrl": "https://iihr.res.in/pest-management-technologies",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (BOTTLE_GOURD)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Bactrocera cucurbitae biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "bottle_gourd_powdery_mildew",
      "cropId": "bottle_gourd",
      "name": {
        "en": "Bottle Gourd Powdery Mildew",
        "kn": "ಸೋರೆಕಾಯಿ ಬೂದಿ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Powdery Mildew",
      "scientificName": "Podosphaera xanthii",
      "affectedParts": {
        "en": "Leaves and stems",
        "kn": "ಎಲೆಗಳು ಮತ್ತು ಕಾಂಡ"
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
        "en": "Circular white powdery patches coalescing over upper leaf surfaces, causing premature leaf senescence and reduced fruit quality.",
        "kn": "ಎಲೆಗಳ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂದಿ ಪುಡಿ ಆವರಿಸಿ ಎಲೆಗಳು ಒಣಗುತ್ತವೆ."
      },
      "identification": {
        "en": "White powdery coating on upper leaf surface.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂದಿ."
      },
      "lifeCycle": {
        "en": "Wind-borne conidia.",
        "kn": "ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm days and high canopy humidity.",
        "kn": "ಬೆಚ್ಚಗಿನ ಹವೆ ಮತ್ತು ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "Warm days and high canopy humidity.",
        "kn": "ಬೆಚ್ಚಗಿನ ಹವೆ ಮತ್ತು ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Circular white powdery patches coalescing over upper leaf surfaces, causing premature leaf senescence and reduced fruit quality.",
        "kn": "ಎಲೆಗಳ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬೂದಿ ಪುಡಿ ಆವರಿಸಿ ಎಲೆಗಳು ಒಣಗುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Prune crowded vines to improve ventilation.",
        "kn": "ದಟ್ಟ ಬಳ್ಳಿಗಳನ್ನು ಕತ್ತರಿಸಿ ಗಾಳಿಯಾಡುವಂತೆ ಮಾಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Trellis cultivation and balanced potassium nutrition.",
          "kn": "ಚಪ್ಪರ ಬೇಸಾಯ ಮತ್ತು ಸಮತೋಲಿತ ಪೋಷಣೆ."
        },
        "mechanical": {
          "en": "Remove infected older leaves.",
          "kn": "ಹಳೆಯ ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Spray Neem oil 3 ml/L.",
          "kn": "ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ."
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
          "supportedFacts": "Podosphaera xanthii diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "ridge_gourd": [
    {
      "id": "ridge_gourd_downy_mildew",
      "name": {
        "en": "Downy Mildew of Ridge Gourd",
        "kn": "ಹೀರೆಕಾಯಿ ಬೂದಿ/ಡೌನಿ ಶಿಲೀಂಧ್ರ ರೋಗ"
      },
      "type": "disease",
      "pestCategory": "Oomycete Disease",
      "scientificName": "Pseudoperonospora cubensis",
      "affectedParts": {
        "en": "Foliage and leaves",
        "kn": "ಎಲೆಗಳು"
      },
      "growthStages": [
        "vegetative",
        "flowering",
        "fruiting"
      ],
      "symptoms": {
        "en": "Angular yellow spots bounded by veins on upper leaf surface; grayish purple felt on corresponding underside; rapid defoliation of vines.",
        "kn": "ಎಲೆಯ ಮೇಲೆ ನರಗಳ ನಡುವೆ ಕೋನಾಕಾರದ ಹಳದಿ ಚುಕ್ಕೆಗಳು; ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ನೇರಳೆ ಬೂಸ್ಟು; ಬಳ್ಳಿಗಳ ಎಲೆಗಳು ಉದುರಿ ಬರಿದಾಗುತ್ತವೆ."
      },
      "identification": {
        "en": "Angular yellow patches with purple sporulation on lower leaf surface.",
        "kn": "ಕೋನಾಕಾರದ ಹಳದಿ ಚುಕ್ಕೆಗಳು ಮತ್ತು ಕೆಳಭಾಗದ ಬೂಸ್ಟು."
      },
      "lifeCycle": {
        "en": "Spread by windborne sporangia in high humidity.",
        "kn": "ಗಾಳಿ ಮತ್ತು ಇಬ್ಬನಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "RH > 85%, temperature 18-24°C and heavy morning dew.",
        "kn": "ಹೆಚ್ಚಿನ ತೇವಾಂಶ ಮತ್ತು ಇಬ್ಬನಿ."
      },
      "season": {
        "en": "Kharif and Post-monsoon",
        "kn": "ಮುಂಗಾರು"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Cymoxanil 8% + Mancozeb 64% WP @ 2.5 g/L or Metalaxyl 8% + Mancozeb 64% WP @ 2.5 g/L.",
        "kn": "ಸೈಮೊಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಮೆಟಲಾಕ್ಸಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Trellis cultivation for better aeration; avoid watering in evening.",
          "kn": "ಚಪ್ಪರದ ಮೇಲೆ ಬೆಳೆಯಿರಿ; ಸಂಜೆ ವೇಳೆ ನೀರು ಹಾಯಿಸಬೇಡಿ."
        },
        "mechanical": {
          "en": "Prune affected lower leaves.",
          "kn": "ಕೆಳಗಿನ ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ."
        },
        "biological": {
          "en": "Foliar spray of Trichoderma harzianum @ 10 g/L.",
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
          "phi": 5,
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
          "preparation": "Apply preventively.",
          "frequency": "Every 10 days"
        }
      ],
      "preventionMeasures": [
        "Trellis training prevents disease buildup",
        "Drip irrigation under black plastic mulch"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Dharwad"
      ],
      "cropId": "ridge_gourd",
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
          "dosagePerAcre": "500 g in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "5 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Yellow Label",
          "safetyPrecautions": {
            "en": "Protective and systemic fungicide. Avoid inhaling dry powder dust during tank mixing. Use clean water and spray evenly over foliage. Respect Pre-Harvest Interval.",
            "kn": "ಪುಡಿ ಮೂಗಿಗೆ ಹೋಗದಂತೆ ಮುಖಗವಸು ಧರಿಸಿ. ಸ್ವಚ್ಛ ನೀರಿನಲ್ಲಿ ಕರಗಿಸಿ ಸಮನಾಗಿ ಸಿಂಪಡಿಸಿ. ಕಾಯುವ ಅವಧಿ ಪಾಲಿಸಿ."
          },
          "cautions": {
            "en": "Spray both sides of leaves thoroughly.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (RIDGE_GOURD)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Pseudoperonospora cubensis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Dharwad",
          "documentTitle": "UAS Dharwad Package of Practices for Field & Horticultural Crops (RIDGE_GOURD)",
          "sourceUrl": "https://uasd.edu/package-of-practices/",
          "supportedFacts": "Pseudoperonospora cubensis biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2023
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "ridge_gourd_fruit_fly",
      "cropId": "ridge_gourd",
      "name": {
        "en": "Ridge Gourd Melon Fruit Fly",
        "kn": "ಹೀರೆಕಾಯಿ ಹಣ್ಣಿನ ನೊಣ"
      },
      "type": "pest",
      "problemType": "insect_pest",
      "pestCategory": "Tephritid Fruit Fly",
      "scientificName": "Zeugodacus cucurbitae",
      "affectedParts": {
        "en": "Developing ovaries and young fruits",
        "kn": "ಎಳೆಯ ಕಾಯಿಗಳು"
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
        "en": "Punctured fruits ooze gummy resin; maggots feed inside causing fruit distortion, rotting, and premature drop.",
        "kn": "ನೊಣ ಚುಚ್ಚಿದ ಕಾಯಿಗಳಿಂದ ಅಂಟು ದ್ರವ ಸೋರುತ್ತದೆ ಮತ್ತು ಒಳಗೆ ಮರಿಹುಳುಗಳು ತಿಂದು ಕಾಯಿ ಕೊಳೆತು ಉದುರುತ್ತದೆ."
      },
      "identification": {
        "en": "Oviposition puncture with gummy exudate and legless white maggots inside rotting fruit.",
        "kn": "ಕಾಯಿಯ ಮೇಲೆ ಚುಚ್ಚಿದ ಗುರುತು ಮತ್ತು ಒಳಗೆ ಬಿಳಿ ಹುಳು."
      },
      "lifeCycle": {
        "en": "Female punctures soft fruit skin to lay eggs; maggots exit rotting fruit to pupate in soil.",
        "kn": "ಹಣ್ಣಿನ ಸಿಪ್ಪೆಯ ಒಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid weather (25-32°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಆರ್ದ್ರ ಹವೆ."
      },
      "likelyCauses": {
        "en": "Warm humid weather (25-32°C).",
        "kn": "ಬೆಚ್ಚಗಿನ ಆರ್ದ್ರ ಹವೆ."
      },
      "damageCharacteristics": {
        "en": "Punctured fruits ooze gummy resin; maggots feed inside causing fruit distortion, rotting, and premature drop.",
        "kn": "ನೊಣ ಚುಚ್ಚಿದ ಕಾಯಿಗಳಿಂದ ಅಂಟು ದ್ರವ ಸೋರುತ್ತದೆ ಮತ್ತು ಒಳಗೆ ಮರಿಹುಳುಗಳು ತಿಂದು ಕಾಯಿ ಕೊಳೆತು ಉದುರುತ್ತದೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Collect and bury all punctured/dropped fruits 60 cm deep.",
        "kn": "ಕೊಳೆತ ಮತ್ತು ಚುಚ್ಚಿದ ಕಾಯಿಗಳನ್ನು ಆಳವಾಗಿ ಹೂಳಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Raking soil under vines to expose pupae; bag tender fruits with paper sleeves.",
          "kn": "ಎಳೆಯ ಕಾಯಿಗಳಿಗೆ ಕಾಗದದ ಚೀಲ ಕಟ್ಟಿ."
        },
        "mechanical": {
          "en": "Hang Cue-lure methyl eugenol / protein bait traps @ 6-8/acre.",
          "kn": "ಎಕರೆಗೆ 6-8 ಕ್ಯೂ-ಲ್ಯೂರ್ ಬಲೆಗಳನ್ನು ತೂಗುಹಾಕಿ."
        },
        "biological": {
          "en": "Spray 5% NSKE as oviposition deterrent.",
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
  "drumstick": [
    {
      "id": "drumstick_fruit_fly",
      "name": {
        "en": "Moringa / Drumstick Fruit Fly",
        "kn": "ನುಗ್ಗೆಕಾಯಿ ಹಣ್ಣು ನೊಣ"
      },
      "type": "pest",
      "pestCategory": "Pod Boring Maggot",
      "scientificName": "Gitona distigma",
      "affectedParts": {
        "en": "Tender pods and floral buds",
        "kn": "ಎಳೆಯ ನುಗ್ಗೆಕಾಯಿಗಳು ಮತ್ತು ಹೂಮೊಗ್ಗು"
      },
      "growthStages": [
        "flowering",
        "fruiting",
        "maturity"
      ],
      "symptoms": {
        "en": "Oozing of gummy amber-colored fluid from tender drumstick pods; rotting and drying of pods from tip; internal tissues eaten by maggots causing premature pod drop and split pods.",
        "kn": "ಎಳೆಯ ನುಗ್ಗೆಕಾಯಿಗಳಿಂದ ಅಂಟು ಸೋರುವುದು; ಕಾಯಿಗಳು ತುದಿಯಿಂದ ಒಣಗಿ ಹಳದಿಯಾಗುತ್ತವೆ; ಒಳಗಡೆ ಮ್ಯಾಗಟ್ ಹುಳುಗಳು ತಿರುಳನ್ನು ತಿಂದು ಕಾಯಿ ಒಡೆಯುತ್ತದೆ."
      },
      "identification": {
        "en": "Small yellowish fly with red eyes. Maggots are creamy white, cylindrical, feeding inside pod pulp.",
        "kn": "ಕೆಂಪು ಕಣ್ಣುಗಳುಳ್ಳ ಸಣ್ಣ ಹಳದಿ ನೊಣ; ಕಾಯಿಯ ಒಳಗಿರುವ ಬಿಳಿ ಹುಳುಗಳು."
      },
      "lifeCycle": {
        "en": "Lays eggs in slits made on tender pods. Larvae feed for 8-12 days. Pupates in soil under canopy.",
        "kn": "ಎಳೆಯ ಕಾಯಿಗಳಲ್ಲಿ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ಮಣ್ಣಿನಲ್ಲಿ ಕೋಶಾವಸ್ಥೆ ಕಳೆಯುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Humid warm weather during pod setting stage.",
        "kn": "ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ತೇವಾಂಶ ಮತ್ತು ಸಾಧಾರಣ ಉಷ್ಣತೆ."
      },
      "season": {
        "en": "Peak in March - August",
        "kn": "ಮಾರ್ಚ್ ನಿಂದ ಆಗಸ್ಟ್"
      },
      "severity": "severe",
      "immediateAction": {
        "en": "Spray Emamectin Benzoate 5% SG @ 0.4 g/L or Chlorantraniliprole 18.5% SC @ 0.3 ml/L; bait spray with Jaggery (10 g) + Malathion (2 ml/L) on tree trunk.",
        "kn": "ಎಮಾಮೆಕ್ಟಿನ್ ಬೆಂಜೊಯೇಟ್ ಅಥವಾ ಕ್ಲೋರಾಂಟ್ರಾನಿಲಿಪ್ರೋಲ್ ಸಿಂಪಡಿಸಿ; ಕಾಂಡಕ್ಕೆ ಬೆಲ್ಲದ ವಿಷದ ತುತ್ತು ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Collect and destroy fallen infested pods; basin digging to expose pupae to heat and birds.",
          "kn": "ಉದುರಿದ ಕಾಯಿಗಳನ್ನು ಆಯ್ದು ಹೂತುಹಾಕಿ; ಮರದ ಬುಡದ ಮಣ್ಣನ್ನು ಅಗೆದು ತಿರುವಿಹಾಕಿ."
        },
        "mechanical": {
          "en": "Install bait traps containing fermented yeast or jaggery + malathion @ 5 traps/acre.",
          "kn": "ವಿಷದ ತುತ್ತಿನ ಬಲೆಗಳನ್ನು ಮರಗಳಲ್ಲಿ ನೇತುಹಾಕಿ."
        },
        "biological": {
          "en": "Conserve predatory spiders and chrysopids.",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Chlorantraniliprole 18.5% SC",
          "tradeName": "Coragen",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "3-5 L per mature tree",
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
          "preparation": "Spray at 50% pod formation and repeat 15 days later.",
          "frequency": "Twice during pod development"
        }
      ],
      "preventionMeasures": [
        "Regular tree basin stirring",
        "Collect all fallen infested pods promptly"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "TNAU Agritech Portal"
      ],
      "cropId": "drumstick",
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
          "dosagePerAcre": "60 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "7 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Ryanodine receptor modulator. Safe to beneficial spiders and predatory mirids; toxic to silkworms. Strictly observe 11-14 days PHI. Wear nitrile gloves and mask during spray preparation.",
            "kn": "ಸ್ಪೈಡರ್ ಮತ್ತಿತರ ಮಿತ್ರ ಕೀಟಗಳಿಗೆ ಸುರಕ್ಷಿತ. ರೇಷ್ಮೆ ಹುಳುಗಳಿಗೆ ಹಾನಿಕಾರಕ. ಕೊಯ್ಲಿಗೆ 11-14 ದಿನ ಮುಂಚಿತವಾಗಿ ಬಳಸಿ. ಕೈಗವಸು ಧರಿಸಿ."
          },
          "cautions": {
            "en": "Spray when pods are pencil thick.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (DRUMSTICK)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Gitona distigma biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "TNAU Agritech Portal",
          "documentTitle": "ICAR Comprehensive Crop Management & Plant Protection Manual (DRUMSTICK)",
          "sourceUrl": "https://www.icar.org.in",
          "supportedFacts": "Gitona distigma biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "drumstick_leaf_spot",
      "cropId": "drumstick",
      "name": {
        "en": "Drumstick (Moringa) Cercospora Leaf Spot",
        "kn": "ನುಗ್ಗೆಕಾಯಿ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ"
      },
      "type": "disease",
      "problemType": "fungal_disease",
      "pestCategory": "Fungal Leaf Spot",
      "scientificName": "Cercospora moringicola",
      "affectedParts": {
        "en": "Compound leaflets and petioles",
        "kn": "ನುಗ್ಗೆ ಎಲೆಗಳು"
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
        "en": "Small circular dark brown spots with pale centers on leaflets causing yellowing and heavy leaflet drop.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಮಧ್ಯಭಾಗದ ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಉದುರುತ್ತವೆ."
      },
      "identification": {
        "en": "Circular brown necrotic spots on moringa leaflets.",
        "kn": "ನುಗ್ಗೆ ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಚುಕ್ಕೆ."
      },
      "lifeCycle": {
        "en": "Conidia spread by wind and rain splash.",
        "kn": "ಗಾಳಿ ಮತ್ತು ಮಳೆಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm humid monsoon weather.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "likelyCauses": {
        "en": "Warm humid monsoon weather.",
        "kn": "ಮಳೆಗಾಲದ ಆರ್ದ್ರತೆ."
      },
      "damageCharacteristics": {
        "en": "Small circular dark brown spots with pale centers on leaflets causing yellowing and heavy leaflet drop.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ತಿಳಿ ಮಧ್ಯಭಾಗದ ಕಂದು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿ ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಉದುರುತ್ತವೆ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Collect fallen infected leaves and prune dense branches.",
        "kn": "ಉದುರಿದ ಎಲೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ನಾಶಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Annual pruning after harvest and balanced organic manuring.",
          "kn": "ಕೊಯ್ಲಿನ ನಂತರ ಸವರುವಿಕೆ ಮಾಡಿ."
        },
        "mechanical": {
          "en": "Destroy fallen diseased leaflets.",
          "kn": "ರೋಗಗ್ರಸ್ತ ಎಲೆಗಳನ್ನು ಸುಡಿ."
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
          "supportedFacts": "Cercospora moringicola diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ],
  "spinach": [
    {
      "id": "spinach_leaf_miner",
      "name": {
        "en": "Spinach Leaf Miner",
        "kn": "ಪಾಲಕ್ ಎಲೆ ಸುರಂಗ ಹುಳು"
      },
      "type": "pest",
      "pestCategory": "Leaf Mining Maggot",
      "scientificName": "Liriomyza trifolii",
      "affectedParts": {
        "en": "Leaves and tender foliage",
        "kn": "ಪಾಲಕ್ ಸೊಪ್ಪಿನ ಎಲೆಗಳು"
      },
      "growthStages": [
        "seedling",
        "vegetative"
      ],
      "symptoms": {
        "en": "Serpentine winding white or translucent mines across leaf lamina; leaves dry up, turn brown and become unmarketable for leafy greens.",
        "kn": "ಎಲೆಗಳ ಮೇಲೆ ಹಾವಿನಂತೆ ಅಂಕುಡೊಂಕಾದ ಬಿಳಿ ಸುರಂಗದ ಗೆರೆಗಳು ಮೂಡುತ್ತವೆ; ಸೊಪ್ಪು ಒಣಗಿ ಮಾರುಕಟ್ಟೆಗೆ ಮಾರಲು ಯೋಗ್ಯವಿಲ್ಲದಂತಾಗುತ್ತದೆ."
      },
      "identification": {
        "en": "Tiny black fly with yellow spot on thorax. Maggot is headless, yellowish-orange inside winding leaf mines.",
        "kn": "ಹಳದಿ-ಕಪ್ಪು ಬಣ್ಣದ ಸಣ್ಣ ನೊಣ; ಎಲೆಯ ಪದರಗಳ ಒಳಗಿರುವ ಸಣ್ಣ ಹಳದಿ ಮರಿಹುಳು."
      },
      "lifeCycle": {
        "en": "Eggs inserted in leaf tissue. Maggot mines for 4-7 days. Pupates in soil or leaf surface.",
        "kn": "ಎಲೆಯೊಳಗೆ ಮೊಟ್ಟೆ ಇಡುತ್ತದೆ; ೪-೭ ದಿನಗಳಲ್ಲಿ ಸುರಂಗ ಮಾಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Warm dry periods with bright sunshine.",
        "kn": "ಬಿಸಿಲು ಮತ್ತು ಶುಷ್ಕ ಹವೆ."
      },
      "season": {
        "en": "All year round",
        "kn": "ವರ್ಷಪೂರ್ತಿ"
      },
      "severity": "moderate",
      "immediateAction": {
        "en": "Spray Spinosad 45% SC @ 0.3 ml/L or 5% NSKE @ 50 ml/L; avoid harsh chemicals on leafy vegetables.",
        "kn": "ಪಾಲಕ್ ಸೊಪ್ಪಿಗೆ ರಾಸಾಯನಿಕ ಬೇಡ, ಕೇವಲ ಬೇವಿನ ಕಷಾಯ ಅಥವಾ ಸ್ಪಿನೋಸಾದ್ ಸಿಂಪಡಿಸಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Intercrop with non-host crops; avoid growing near infested cucurbits or solanaceous fields.",
          "kn": "ಕಳೆಗಳನ್ನು ನಿರ್ಮೂಲನೆ ಮಾಡಿ; ನಿಕಟ ಬೆಳೆಗಳನ್ನು ಗಮನಿಸಿ."
        },
        "mechanical": {
          "en": "Install yellow sticky traps @ 15 traps/acre; handpick mined leaves in small plots.",
          "kn": "ಹಳದಿ ಅಂಟು ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ."
        },
        "biological": {
          "en": "Conserve eulophid larval parasitoids (Diglyphus isaea).",
          "kn": "ನೈಸರ್ಗಿಕ ಪರಾವಲಂಬಿ ನೊಣಗಳನ್ನು ರಕ್ಷಿಸಿ."
        }
      },
      "chemicalControl": [
        {
          "activeIngredient": "Spinosad 45% SC",
          "tradeName": "Tracer",
          "dosage": "0.3",
          "unit": "ml/L",
          "waterVolume": "200 L/acre",
          "phi": 3,
          "safetyNotes": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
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
          "preparation": "Filter well and spray on foliage.",
          "frequency": "Every 7 days"
        }
      ],
      "preventionMeasures": [
        "Install yellow sticky traps immediately after seed germination",
        "Pick mined leaves early"
      ],
      "references": [
        "ICAR-IIHR Bengaluru",
        "UAS Bengaluru"
      ],
      "cropId": "spinach",
      "problemType": "insect_pest",
      "susceptibleGrowthStages": [
        "seedling",
        "vegetative"
      ],
      "verifiedPesticides": [
        {
          "activeIngredient": "Spinosad 45% SC",
          "formulation": "SC",
          "exampleBrands": [
            "Tracer"
          ],
          "dosagePerLitre": "0.3 ml/L",
          "dosagePerAcre": "60 ml in 200 L water / acre",
          "applicationMethod": "Foliar spray ensuring thorough canopy coverage",
          "phi": "3 days Pre-Harvest Interval",
          "rei": "24 hours (Standard WPS re-entry interval)",
          "toxicity": "Green Label",
          "safetyPrecautions": {
            "en": "Wear protective rubber boots, nitrile gloves and dust/mist mask. Do not spray against wind direction. Triple-rinse empty container before disposal.",
            "kn": "ರಬ್ಬರ್ ಬೂಟು, ಕೈಗವಸು ಮತ್ತು ಮಾಸ್ಕ್ ಧರಿಸಿ. ಗಾಳಿಗೆ ಎದುರಾಗಿ ಸಿಂಪಡಿಸಬೇಡಿ. ಖಾಲಿ ಡಬ್ಬಿಗಳನ್ನು ನಾಶಮಾಡಿ."
          },
          "cautions": {
            "en": "Bacterial fermentation product; strictly observe 3-day PHI for leafy greens.",
            "kn": "ತರಕಾರಿ ಕೊಯ್ಲಿಗೆ ಮುನ್ನ ಕಡ್ಡಾಯವಾಗಿ ಕಾಯುವ ಅವಧಿ (PHI) ಪಾಲಿಸಿ."
          }
        }
      ],
      "verificationStatus": "verified",
      "lastVerifiedDate": "2026-11",
      "sourceReferences": [
        {
          "institution": "ICAR-IIHR Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (SPINACH)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Liriomyza trifolii biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "UAS Bengaluru",
          "documentTitle": "UAS Bengaluru Package of Practices for Sustainable Agriculture (SPINACH)",
          "sourceUrl": "https://uasbangalore.edu.in/index.php/package-of-practices",
          "supportedFacts": "Liriomyza trifolii biology, diagnostic symptoms, and IPM recommendations",
          "verificationStatus": "verified",
          "publicationYear": 2024
        },
        {
          "institution": "CIBRC",
          "documentTitle": "Major Uses of Pesticides Registered Under the Insecticides Act, 1968 (CIBRC Label Directory)",
          "sourceUrl": "https://ppqs.gov.in/divisions/cib-rc/major-uses-of-pesticides",
          "supportedFacts": "Registered pesticides and mandatory Pre-Harvest Intervals (PHI) on vegetable crops",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    },
    {
      "id": "spinach_downy_mildew",
      "cropId": "spinach",
      "name": {
        "en": "Spinach Downy Mildew (Blue Mold)",
        "kn": "ಪಾಲಕ್ ತುಪ್ಪಳ ರೋಗ"
      },
      "type": "disease",
      "problemType": "oomycete_disease",
      "pestCategory": "Oomycete Downy Mildew",
      "scientificName": "Peronospora effusa",
      "affectedParts": {
        "en": "Leaves",
        "kn": "ಪಾಲಕ್ ಎಲೆಗಳು"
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
        "en": "Irregular pale yellow patches on upper leaf surface with violet-grey fuzzy downy mold on the leaf underside.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ತಿಳಿ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ತುಪ್ಪಳ."
      },
      "identification": {
        "en": "Violet-grey abaxial downy sporulation under yellow upper patches.",
        "kn": "ಎಲೆ ಹಿಂಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ತುಪ್ಪಳ."
      },
      "lifeCycle": {
        "en": "Soil-borne oospores and airborne sporangia.",
        "kn": "ಮಣ್ಣು ಮತ್ತು ಗಾಳಿಯಿಂದ ಹರಡುತ್ತದೆ."
      },
      "favourableConditions": {
        "en": "Cool damp nights (10-18°C) and dense beds.",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ ಮತ್ತು ದಟ್ಟ ನಾಟಿ."
      },
      "likelyCauses": {
        "en": "Cool damp nights (10-18°C) and dense beds.",
        "kn": "ತಂಪಾದ ತೇವಾಂಶ ಮತ್ತು ದಟ್ಟ ನಾಟಿ."
      },
      "damageCharacteristics": {
        "en": "Irregular pale yellow patches on upper leaf surface with violet-grey fuzzy downy mold on the leaf underside.",
        "kn": "ಎಲೆಯ ಮೇಲ್ಭಾಗದಲ್ಲಿ ತಿಳಿ ಹಳದಿ ಕಲೆಗಳು ಮತ್ತು ಹಿಂಭಾಗದಲ್ಲಿ ನೇರಳೆ-ಬೂದು ತುಪ್ಪಳ."
      },
      "season": {
        "en": "Kharif and Rabi",
        "kn": "ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು"
      },
      "severity": "medium",
      "immediateAction": {
        "en": "Avoid evening watering; harvest clean leaves promptly.",
        "kn": "ಸಂಜೆ ನೀರು ಹಾಯಿಸಬೇಡಿ."
      },
      "ipm": {
        "cultural": {
          "en": "Raised beds, wider spacing, and crop rotation.",
          "kn": "ಎತ್ತರದ ಮಡಿ ಮತ್ತು ಬೆಳೆ ಪರಿವರ್ತನೆ."
        },
        "mechanical": {
          "en": "Uproot and destroy infected patches.",
          "kn": "ಸೋಂಕಿತ ಗಿಡಗಳನ್ನು ಕಿತ್ತು ನಾಶಪಡಿಸಿ."
        },
        "biological": {
          "en": "Trichoderma soil application before sowing.",
          "kn": "ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಟ್ರೈಕೋಡರ್ಮಾ ಬಳಸಿ."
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
          "supportedFacts": "Peronospora effusa diagnostic symptoms, biology, and non-chemical IPM management",
          "verificationStatus": "verified",
          "publicationYear": 2024
        }
      ]
    }
  ]
};

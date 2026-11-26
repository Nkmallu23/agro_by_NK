/**
 * AgroGuide Smart Scanner 2.5 — Hybrid AI Diagnostic Engine (Phase 8)
 * 
 * 10-Stage Diagnostic Pipeline:
 *  1. Image Quality Verification (resolution, degradation, byte size)
 *  2. Agricultural Subject Verification (gatekeeping non-ag vs ag)
 *  3. Crop Species Identification (contextual or inferred)
 *  4. Visible Symptom Extraction (separating physical pixels from inferred diagnoses)
 *  5. Candidate Disease & Pest Identification (hypotheses formulation)
 *  6. Verified Agricultural Reference Matching (cross-checking catalog & CIBRC)
 *  7. Differential Diagnosis (evidence-based contrast of confusable conditions)
 *  8. Evidence Consistency Verification (cross-verifying symptoms across multi-image submissions)
 *  9. Uncertainty Assessment (distinguishing certainty from ambiguity; absence of symptoms != disease freedom)
 * 10. Safe Advisory Generation (0 chemicals on healthy/uncertain/observational; CIBRC adherence)
 */

const { CROP_PROBLEMS, getPestProfileForCrop } = require('../data/cropProtectionCatalog');
const ALL_CROPS = require('../data/crops');

// Canonical Problem Types
const PROBLEM_TYPES = [
  'insect_pest',
  'mite',
  'fungal_disease',
  'bacterial_disease',
  'viral_disease',
  'phytoplasma_disease',
  'nutrient_deficiency',
  'physiological_disorder',
  'nematode',
  'healthy'
];

// Multi-image slot definitions with bilingual guidance
const MULTI_IMAGE_SLOTS = [
  {
    slot: 'leaf_close_up',
    required: true,
    en: { name: 'Affected Leaf Close-up', instruction: 'Capture a sharp, well-lit macro photo of a single damaged leaf showing lesions or discoloration.' },
    kn: { name: 'ಬಾಧಿತ ಎಲೆಯ ಹತ್ತಿರದ ನೋಟ', instruction: 'ರೋಗ ಲಕ್ಷಣ ಅಥವಾ ಚುಕ್ಕೆಗಳಿರುವ ಒಂದೇ ಎಲೆಯ ಸ್ಪಷ್ಟ ಹಾಗೂ ಬೆಳಕಿರುವ ಹತ್ತಿರದ ಫೋಟೋ ತೆಗೆಯಿರಿ.' }
  },
  {
    slot: 'leaf_underside',
    required: false,
    en: { name: 'Leaf Underside', instruction: 'Turn the leaf over to inspect for sucking mites, whiteflies, aphids, fungal sporulation, or webbing.' },
    kn: { name: 'ಎಲೆಯ ಹಿಂಭಾಗ', instruction: 'ನುಸಿ, ನುಸಿ ಬಲೆ, ಬಿಳಿ ನೊಣ ಅಥವಾ ಶಿಲೀಂಧ್ರದ ಬೆಳವಣಿಗೆಯನ್ನು ಪರೀಕ್ಷಿಸಲು ಎಲೆಯ ಹಿಂಭಾಗದ ಫೋಟೋ ತೆಗೆಯಿರಿ.' }
  },
  {
    slot: 'entire_plant',
    required: false,
    en: { name: 'Entire Plant / Canopy', instruction: 'Step back 1-2 meters to photograph the entire plant structure to evaluate wilting, stunting, or canopy pattern.' },
    kn: { name: 'ಸಂಪೂರ್ಣ ಗಿಡ / ಮೇಲಾವರಣ', instruction: 'ಗಿಡದ ಒಟ್ಟಾರೆ ಬೆಳವಣಿಗೆ, ಕುಂಠಿತ ಅಥವಾ ಬಾಡುವಿಕೆಯನ್ನು ಪರೀಕ್ಷಿಸಲು 1-2 ಮೀಟರ್ ದೂರದಿಂದ ಪೂರ್ಣ ಗಿಡದ ಫೋಟೋ ತೆಗೆಯಿರಿ.' }
  },
  {
    slot: 'stem_or_fruit',
    required: false,
    en: { name: 'Affected Stem, Fruit or Pod', instruction: 'If damage is present on the stem, fruit, pod, or collar region, provide a close-up photo of the affected area.' },
    kn: { name: 'ಕಾಂಡ, ಹಣ್ಣು ಅಥವಾ ಕಾಯಿ', instruction: 'ಕಾಂಡ, ಹಣ್ಣು ಅಥವಾ ಕಾಯಿಯಲ್ಲಿ ಕೊರೆದ ರಂಧ್ರ ಅಥವಾ ಕಲೆಗಳಿದ್ದರೆ ಆ ನಿರ್ದಿಷ್ಟ ಭಾಗದ ಫೋಟೋ ತೆಗೆಯಿರಿ.' }
  }
];

/**
 * Stage 1: Image Quality Verification
 */
function verifyImageQuality(images) {
  if (!images || !images.length) {
    return { valid: false, errorType: 'MISSING_IMAGE', message: 'At least one image is required.' };
  }

  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    const byteSize = Buffer.byteLength(img.base64Data, 'base64');
    if (byteSize < 64) {
      return {
        valid: false,
        errorType: 'DEGENERATE_IMAGE',
        rejectionCategory: 'UNCERTAIN',
        message: 'Image data is empty, corrupted, or below 64 bytes.'
      };
    }
    if (byteSize > 10 * 1024 * 1024) {
      return {
        valid: false,
        errorType: 'PAYLOAD_TOO_LARGE',
        message: 'Image exceeds maximum allowed size of 10MB.'
      };
    }
  }

  return { valid: true };
}

/**
 * Stage 3: Crop Species Identification & Context Resolution
 */
function resolveCropContext(cropId) {
  if (!cropId) return null;
  const found = ALL_CROPS.find(c => c.id === cropId || c.id === cropId.toLowerCase());
  if (found) {
    return {
      id: found.id,
      name: found.name,
      scientificName: found.scientificName,
      category: found.category
    };
  }
  return null;
}

/**
 * Build Multimodal Hybrid Diagnostic Prompt
 */
function buildHybridDiagnosticPrompt(options = {}) {
  const {
    category = 'plant',
    cropContext = null,
    plantPart = 'leaf',
    isMultiImage = false,
    slotsProvided = ['leaf_close_up'],
    language = 'kn'
  } = options;

  let cropDirective = '';
  if (cropContext && cropContext.name) {
    cropDirective = `
TARGET CROP CONTEXT:
The farmer selected crop: "${cropContext.name.en || cropContext.name}" (${cropContext.scientificName || cropContext.id || ''}).
Prioritize diseases, pests, nutrient deficiencies, and physiological disorders known to affect this crop under Indian / Karnataka field conditions.`;
  }

  let multiImageDirective = '';
  if (isMultiImage) {
    multiImageDirective = `
MULTI-IMAGE SUBMISSION (${slotsProvided.length} perspectives provided: ${slotsProvided.join(', ')}):
Evaluate and synthesize evidence across all provided image perspectives:
- Check for cross-image consistency: Does the leaf close-up agree with the leaf underside or plant canopy?
- Explicitly identify any contradictory observations between angles (e.g. upper leaf surface shows curling, but underside confirms presence/absence of mite webbing or sucking colonies).
- If one perspective is ambiguous but another provides definitive symptoms, base the primary diagnosis on the clearest diagnostic features.`;
  }

  return `You are "AgroGuide Smart Scanner", Senior Plant Pathologist & Agricultural Entomologist for Indian Agriculture (ICAR, UAS Bangalore, UAS Dharwad, CIBRC).
Execute a rigorous 10-stage hybrid diagnostic evaluation on the submitted agricultural imagery.
${cropDirective}
${multiImageDirective}

TARGET PLANT PART: "${plantPart.toUpperCase()}"

================================================================================
CRITICAL PATHOLOGY & ENTOMOLOGY RULES (PHYSICAL EVIDENCE OVER INFERENCE):
================================================================================
1. Distinguish Physical Evidence from Inferred Hypotheses:
   * Do NOT invent microscopic symptoms that cannot be confirmed from the visible pixels.
   * State specifically what physical patterns are visible: color, spot diameter, margin regularity, halos, pustules, stippling, webbing, or frass.
2. Sucking Mites vs. Glandular Leaf Trichomes vs. Viral Leaf Curl:
   * Spider Mites (Tetranychus urticae): Hallmark is TRUE chlorotic stippling (thousands of microscopic coalescing pale-yellow or whitish feeding punctures across the leaf blade, bronzing, or fine silk webbing).
   * Mite feeding causes secondary upward leaf rolling/cupping from transpiration stress; when chlorotic stippling punctures, flecking, or bronzing are present, diagnose as Two-Spotted Spider Mite Damage under problemType "mite", NOT viral leaf curl!
   * Healthy Tomato Trichomes & Lighting Glare: Natural glandular leaf trichomes (hairs) and specular lighting reflections on healthy tomato leaves must NOT be misidentified as chlorotic stippling punctures or pest damage! When the leaf is green with natural trichomes and lacks genuine stippling, bronzing, or webbing, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" under problemType "healthy".
3. Viral Disease Differentiation: Tomato Mosaic Virus (ToMV) vs. Tomato Yellow Leaf Curl Virus (TYLCV):
   * Tomato Leaf Curl Virus (TYLCV / Begomovirus): Hallmark is severe upward or downward leaf rolling/cupping, stunted dwarf leaflets, and thickened/swollen veins without mosaic color patches.
   * Tomato Mosaic Virus (ToMV): Hallmark is distinctive mottled mosaic coloration (alternating patches of light-green/yellow and dark-green across the lamina) accompanied by interveinal blistering.
   * Do NOT diagnose Tomato Mosaic Virus without visible mottled light/dark green patches, and do NOT diagnose Tomato Leaf Curl Virus without distinct upward/downward curling and vein thickening. If symptoms are ambiguous between the two, return UNCERTAIN.
4. Bacterial Spot (Xanthomonas) vs. Fungal Spots (Cercospora, Early Blight):
   * Bacterial Spot (Xanthomonas campestris): Produces minute (0.5mm - 2mm) angular, water-soaked dark brown specks, often vein-delimited.
   * Cercospora Leaf Spot (Cercospora capsici / Cercospora spp.): Produces distinctly circular spots with pale grey-to-white centers and dark brown/black borders (frog-eye pattern). Fungal Cercospora is NOT Bacterial Spot!
   * Early Blight (Alternaria solani): Produces dark brown spots with concentric target-board rings and chlorotic halos.
   * Small / Faint Lesions: If lesions in the image are extremely tiny (<1mm), faint, or lack distinct diagnostic halos, do NOT declare the plant healthy and do NOT guess bacterial spot without clear evidence; return category UNCERTAIN with identifiedName "Unable to identify reliably" and request a closer macro photograph.
5. Monocot Foliage & Maize Downy Mildew vs. Healthy Leaf:
   * Healthy maize naturally displays longitudinal, parallel veins and specular flash reflections.
   * Do NOT mistake normal parallel venation, leaf ribs, or camera glare for Downy Mildew or chlorotic striping!
   * Downy Mildew requires distinct chlorotic bleaching stripes with visible downy fungal conidiophores. If only uniform green blade with normal parallel veins/glare is visible, diagnose conservatively as "No visible symptoms detected (Possible healthy appearance)" under problemType "healthy".
6. Absence of Visible Symptoms is NOT Proof of Disease Freedom:
   * When foliage is completely green and uniform without visible lesions, spots, wilting, frass or discoloration, diagnose conservatively as:
     problemName: { en: "No visible symptoms detected (Possible healthy appearance)", kn: "ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ)" }
     problemType: "healthy", confidence: 0.75 - 0.85.
   * Early systemic infections or microscopic pathogens may not be visible. Never issue chemical pesticides on healthy foliage.
7. Gatekeeping:
   * Non-agricultural subjects (cars, electronics, pets, humans, indoor items) -> category "NON_AGRICULTURAL", status "NON_AGRICULTURAL".
   * Blurry, dark, distant, or ambiguous images -> category "UNCERTAIN", status "UNCERTAIN", identifiedName: "Unable to identify reliably", diagnosticEvidence: "Visual symptoms are unclear. Please capture a closer macro photograph."

================================================================================
EXACT JSON SCHEMA TO RETURN:
================================================================================
{
  "category": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
  "identifiedName": { "en": "string", "kn": "string" },
  "confidence": number,
  "validation": {
    "status": "VALID_AGRICULTURAL" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "detectedCategory": "PLANT" | "SOIL" | "FERTILIZER_PRODUCT" | "SEED" | "NON_AGRICULTURAL" | "UNCERTAIN",
    "confidence": number
  },
  "identification": {
    "commonName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial",
    "cropName": { "en": "string", "kn": "string" },
    "plantPart": "${plantPart}"
  },
  "diagnosis": {
    "problemName": { "en": "string", "kn": "string" },
    "scientificName": "Latin binomial or N/A",
    "problemType": "insect_pest" | "mite" | "fungal_disease" | "bacterial_disease" | "viral_disease" | "nutrient_deficiency" | "physiological_disorder" | "healthy",
    "confidence": number,
    "severity": "Low" | "Medium" | "High" | "Critical",
    "affectedPlantParts": ["${plantPart}"],
    "visibleSymptoms": [ { "en": "string", "kn": "string" } ],
    "diagnosticEvidence": { "en": "string", "kn": "string" },
    "differentialDiagnoses": [
      {
        "problemName": { "en": "string", "kn": "string" },
        "scientificName": "string",
        "confidence": number,
        "distinguishingFeatures": { "en": "string", "kn": "string" }
      }
    ],
    "multiImageSynthesis": {
      "contradictionsFound": false,
      "synthesisNotes": { "en": "string", "kn": "string" }
    }
  }
}`;
}

/**
 * Stage 6 & 10: Verified Agricultural Reference Matching & Safe Advisory Generation
 */
function matchAndGenerateAdvisory(diagnosis, userCropId, plantPart) {
  if (!diagnosis) return null;

  const predProblem = (diagnosis.problemName?.en || diagnosis.problemName || '').toLowerCase();
  const predSci = (diagnosis.scientificName || '').toLowerCase();
  const predType = (diagnosis.problemType || '').toLowerCase();
  const confidence = Number(diagnosis.confidence || 0);

  // Status key determination
  let statusKey = 'AI_OBSERVATIONAL';
  let diagnosticLabel = {
    en: 'Possible disease detected (AI observational diagnosis)',
    kn: 'ಸಂಭಾವ್ಯ ರೋಗ ಪತ್ತೆಯಾಗಿದೆ (AI ವೀಕ್ಷಣಾ ವರದಿ)'
  };

  if (predType === 'healthy' || predProblem.includes('healthy') || predProblem.includes('no visible symptoms')) {
    statusKey = 'NO_VISIBLE_SYMPTOMS';
    diagnosticLabel = {
      en: 'No visible symptoms detected (Possible healthy appearance)',
      kn: 'ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ)'
    };
  } else if (confidence < 0.60) {
    statusKey = 'UNCERTAIN';
    diagnosticLabel = {
      en: 'Unable to identify reliably (Low confidence / ambiguous symptoms)',
      kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ (ಕಡಿಮೆ ಖಚಿತತೆ / ಅಸ್ಪಷ್ಟ ಲಕ್ಷಣಗಳು)'
    };
  }

  // Cross-check catalog
  let matchedProblem = null;
  const cropCatalogProblems = userCropId && CROP_PROBLEMS[userCropId] ? CROP_PROBLEMS[userCropId] : [];
  const universalDisorders = Array.isArray(CROP_PROBLEMS.universal) ? CROP_PROBLEMS.universal : [];
  const allProblems = [...cropCatalogProblems, ...universalDisorders];

  for (const prob of allProblems) {
    const probEn = (prob.name?.en || prob.name || '').toLowerCase();
    const probSci = (prob.scientificName || '').toLowerCase();

    const nameMatch = probEn && (predProblem.includes(probEn) || probEn.includes(predProblem));
    const sciMatch = probSci && predSci && probSci !== 'n/a' && (probSci.includes(predSci) || predSci.includes(probSci));

    if (nameMatch || sciMatch) {
      matchedProblem = prob;
      break;
    }
  }

  const isDatabaseVerified = Boolean(matchedProblem && confidence >= 0.60 && statusKey !== 'UNCERTAIN' && statusKey !== 'NO_VISIBLE_SYMPTOMS');
  if (isDatabaseVerified) {
    statusKey = 'MATCHED_REFERENCE';
    diagnosticLabel = {
      en: 'Matched to AgroGuide verified reference database',
      kn: 'ಅಗ್ರೋಗೈಡ್ ಅಧಿಕೃತ ದತ್ತಸಂಚಯಕ್ಕೆ ತಾಳೆಯಾಗಿದೆ'
    };
  }

  // Generate safe chemical controls
  let chemicalControls = [];
  if (statusKey === 'MATCHED_REFERENCE' && matchedProblem && matchedProblem.verifiedPesticides && confidence >= 0.65) {
    chemicalControls = matchedProblem.verifiedPesticides.map(p => ({
      activeIngredient: p.activeIngredient,
      formulation: p.formulation,
      tradeName: p.exampleBrands ? p.exampleBrands.join(', ') : 'Registered Formulations',
      dosage: p.dosagePerLitre || p.dosagePerAcre || 'Follow CIBRC label',
      applicationMethod: p.applicationMethod || 'Foliar Spray',
      phi: p.phi || 'Refer CIBRC label',
      rei: p.rei || '24 hours',
      toxicityBand: p.toxicity || 'Green Label',
      safetyNotes: p.safetyPrecautions?.en || 'Wear nitrile gloves, mask, and goggles during preparation.',
      cibrcApproved: true
    }));
  }

  // Safety advisories
  let safetyAdvisory = null;
  if (statusKey === 'UNCERTAIN') {
    chemicalControls = [];
    safetyAdvisory = {
      en: 'Unable to identify reliably. Visual symptoms are unclear or ambiguous. Chemical pesticide recommendations are strictly withheld for crop safety. Please capture a closer, well-lit photograph.',
      kn: 'ವಿಶ್ವಾಸಾರ್ಹವಾಗಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ರೋಗ ಲಕ್ಷಣಗಳು ಅಸ್ಪಷ್ಟವಾಗಿವೆ. ಸುರಕ್ಷತೆಯ ದೃಷ್ಟಿಯಿಂದ ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಬಾಧಿತ ಭಾಗದ ಹತ್ತಿರದಿಂದ ಸ್ಪಷ್ಟ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ.'
    };
  } else if (statusKey === 'AI_OBSERVATIONAL') {
    chemicalControls = [];
    safetyAdvisory = {
      en: 'AI observational diagnosis. No exact matching registered formulation found in AgroGuide verified CIBRC database for this specific crop. Chemical recommendations are strictly suppressed. Consult your local Krishi Vigyan Kendra (KVK) before applying any chemical.',
      kn: 'AI ವೀಕ್ಷಣಾ ವರದಿ. ಈ ನಿರ್ದಿಷ್ಟ ಬೆಳೆಗೆ ಅಗ್ರೋಗೈಡ್‌ನ ಅಧಿಕೃತ CIBRC ದತ್ತಸಂಚಯದಲ್ಲಿ ಅನುಮೋದಿತ ರಾಸಾಯನಿಕ ಸೂತ್ರೀಕರಣ ತಾಳೆಯಾಗಿಲ್ಲ. ರಾಸಾಯನಿಕ ಶಿಫಾರಸುಗಳನ್ನು ತಡೆಹಿಡಿಯಲಾಗಿದೆ. ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರವನ್ನು (KVK) ಸಂಪರ್ಕಿಸಿ.'
    };
  } else if (statusKey === 'NO_VISIBLE_SYMPTOMS') {
    chemicalControls = [];
    safetyAdvisory = {
      en: 'No visible symptoms detected on examined foliage (Possible healthy appearance). A lack of detected disease is not definitive proof of disease freedom (early systemic infections or microscopic pathogens may not be visible). Zero chemical pesticides recommended.',
      kn: 'ಪರಿಶೀಲಿಸಿದ ಎಲೆಗಳಲ್ಲಿ ಯಾವುದೇ ಸ್ಪಷ್ಟ ರೋಗ ಲಕ್ಷಣಗಳು ಕಂಡುಬಂದಿಲ್ಲ (ಆರೋಗ್ಯಕರವಾಗಿ ಕಾಣುತ್ತಿದೆ). ರೋಗ ಲಕ್ಷಣಗಳು ಕಾಣಿಸದಿರುವುದು ರೋಗ ಮುಕ್ತತೆಯ ಸಂಪೂರ್ಣ ದೃಢೀಕರಣವಲ್ಲ. ಯಾವುದೇ ರಾಸಾಯನಿಕ ಸಿಂಪಡಣೆ ಅಗತ್ಯವಿಲ್ಲ.'
    };
  }

  return {
    databaseVerified: isDatabaseVerified,
    statusKey,
    diagnosticLabel,
    safetyAdvisory,
    chemicalControls,
    ipmPractices: matchedProblem?.ipm || {
      cultural: { en: 'Maintain field sanitation, proper spacing, and balanced fertilizer dosage.', kn: 'ಹೊಲದ ನೈರ್ಮಲ್ಯ ಕಾಪಾಡಿ, ಶಿಫಾರಸು ಮಾಡಿದ ಅಂತರ ಮತ್ತು ಸಮತೋಲಿತ ಗೊಬ್ಬರ ಬಳಸಿ.' },
      biological: { en: 'Conserve beneficial natural predators like ladybird beetles and spiders.', kn: 'ನೈಸರ್ಗಿಕ ಪರಭಕ್ಷಕ ಕೀಟಗಳನ್ನು ಸಂರಕ್ಷಿಸಿ.' },
      organic: { en: 'Apply 5% Neem Seed Kernel Extract (NSKE) as preventative botanical deterrent.', kn: 'ಮುನ್ನೆಚ್ಚರಿಕೆಯಾಗಿ ಶೇ.5 ಬೇವಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ.' }
    }
  };
}

module.exports = {
  PROBLEM_TYPES,
  MULTI_IMAGE_SLOTS,
  verifyImageQuality,
  resolveCropContext,
  buildHybridDiagnosticPrompt,
  matchAndGenerateAdvisory
};

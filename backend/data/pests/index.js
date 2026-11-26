/**
 * Master Index of Comprehensive Crop Pests & Diseases Database for AgroGuide
 * Aggregates all 75 crops across Cereals, Millets, Pulses, Oilseeds, Commercial, Vegetables, Fruits, and Spices.
 */

const cerealsMillets = require('./cerealsMilletsPests');
const CEREALS_MILLETS_PESTS = cerealsMillets.CEREALS_MILLETS_PESTS || cerealsMillets;

const pulses = require('./pulsesPests');
const PULSES_PESTS = pulses.PULSES_PESTS || pulses;

const oilseeds = require('./oilseedsPests');
const OILSEEDS_PESTS = oilseeds.OILSEEDS_PESTS || oilseeds;

const commercial = require('./commercialPests');
const COMMERCIAL_PESTS = commercial.COMMERCIAL_PESTS || commercial;

const vegetables = require('./vegetablesPests');
const VEGETABLES_PESTS = vegetables.VEGETABLES_PESTS || vegetables;

const fruits = require('./fruitsPests');
const FRUITS_PESTS = fruits.FRUITS_PESTS || fruits;

const spices = require('./spicesPests');
const SPICES_PESTS = spices.SPICES_PESTS || spices;

const rawPests = {
  ...CEREALS_MILLETS_PESTS,
  ...PULSES_PESTS,
  ...OILSEEDS_PESTS,
  ...COMMERCIAL_PESTS,
  ...VEGETABLES_PESTS,
  ...FRUITS_PESTS,
  ...SPICES_PESTS
};

// Filter out category container objects to ensure ALL_CROP_PESTS strictly maps cropId -> Array of problem definitions
const ALL_CROP_PESTS = {};
for (const [key, val] of Object.entries(rawPests)) {
  if (Array.isArray(val)) {
    ALL_CROP_PESTS[key] = val;
  }
}

/**
 * Get all verified pests for a given crop id
 * @param {string} cropId
 * @returns {Array} Array of pest/disease problem definitions
 */
function getCropPests(cropId) {
  return ALL_CROP_PESTS[cropId] || [];
}

module.exports = {
  ALL_CROP_PESTS,
  getCropPests
};

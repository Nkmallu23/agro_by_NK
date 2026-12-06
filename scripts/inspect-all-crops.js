const crops = require('../backend/data/crops');

console.log(`Total crops in catalog: ${crops.length}`);
const byCat = {};
crops.forEach((c) => {
  byCat[c.category] = (byCat[c.category] || 0) + 1;
});
console.log('By category:', byCat);

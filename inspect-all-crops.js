const crops = require('./backend/data/crops');
console.log('Total crops:', crops.length);
crops.forEach((c, i) => {
  console.log(`${i+1}. [${c.category}] id: ${c.id} | en: ${c.name?.en} | kn: ${c.name?.kn}`);
});

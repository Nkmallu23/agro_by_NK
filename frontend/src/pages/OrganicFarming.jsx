import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import Card from '../components/Card';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const TOPICS = [
  {
    id: 'intro',
    emoji: '🌱',
    color: 'green',
    title: { en: 'Introduction to Organic Farming', kn: 'ಸಾವಯವ ಕೃಷಿಯ ಪರಿಚಯ' },
    summary: {
      en: 'Learn what organic farming is and why it matters for sustainable agriculture.',
      kn: 'ಸಾವಯವ ಕೃಷಿ ಎಂದರೇನು ಮತ್ತು ಸುಸ್ಥಿರ ಕೃಷಿಗೆ ಅದು ಏಕೆ ಮುಖ್ಯ ಎಂಬುದನ್ನು ತಿಳಿಯಿರಿ.',
    },
    content: {
      en: `Organic farming is a holistic production management system that promotes and enhances agro-ecosystem health, including biodiversity, biological cycles, and soil biological activity.

**Key Principles:**
• Avoid synthetic chemicals – no chemical fertilizers, pesticides, or herbicides
• Build healthy soil through composting, cover cropping, and crop rotation
• Promote biodiversity – grow multiple crops, encourage beneficial insects
• Use natural pest management techniques
• Conserve water and protect natural resources

**Why It Matters:**
• Produces healthier, chemical-free food
• Protects farmer health from pesticide exposure
• Improves soil fertility over the long term
• Reduces water pollution and environmental damage
• Commands premium prices in the market (20-30% higher)
• Eligible for government subsidies under Paramparagat Krishi Vikas Yojana (PKVY)`,
      kn: `ಸಾವಯವ ಕೃಷಿಯು ಜೈವಿಕ ವೈವಿಧ್ಯ, ಜೈವಿಕ ಚಕ್ರಗಳು ಮತ್ತು ಮಣ್ಣಿನ ಜೈವಿಕ ಚಟುವಟಿಕೆ ಸೇರಿದಂತೆ ಕೃಷಿ-ಪರಿಸರ ಆರೋಗ್ಯವನ್ನು ಉತ್ತೇಜಿಸುವ ಸಮಗ್ರ ಉತ್ಪಾದನಾ ನಿರ್ವಹಣಾ ವ್ಯವಸ್ಥೆಯಾಗಿದೆ.

**ಪ್ರಮುಖ ತತ್ವಗಳು:**
• ಸಂಶ್ಲೇಷಿತ ರಾಸಾಯನಿಕಗಳನ್ನು ತಪ್ಪಿಸಿ
• ಕಾಂಪೋಸ್ಟಿಂಗ್ ಮೂಲಕ ಆರೋಗ್ಯಕರ ಮಣ್ಣನ್ನು ನಿರ್ಮಿಸಿ
• ಜೈವಿಕ ವೈವಿಧ್ಯವನ್ನು ಉತ್ತೇಜಿಸಿ
• ನೈಸರ್ಗಿಕ ಕೀಟ ನಿರ್ವಹಣೆ ತಂತ್ರಗಳನ್ನು ಬಳಸಿ
• ನೀರನ್ನು ಸಂರಕ್ಷಿಸಿ`,
    },
  },
  {
    id: 'vermicompost',
    emoji: '🪱',
    color: 'amber',
    title: { en: 'Vermicompost Preparation', kn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಕೆ' },
    summary: {
      en: 'Step-by-step guide to making nutrient-rich vermicompost using earthworms.',
      kn: 'ಎರೆಹುಳುಗಳನ್ನು ಬಳಸಿ ಪೋಷಕಾಂಶ-ಸಮೃದ್ಧ ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಸಲು ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ.',
    },
    content: {
      en: `**Materials Needed:**
• Earthworms (Eisenia fetida – Red wigglers recommended)
• Cow dung (partially decomposed)
• Agricultural waste – crop residues, vegetable peels
• Cement rings or brick tank (3ft × 3ft × 3ft)
• Gunny bags or shade net

**Step-by-Step Process:**

🔹 **Stage 1 – Setup (Day 1)**
Prepare a shaded pit or tank. Add a 3-inch layer of broken bricks or gravel for drainage.

🔹 **Stage 2 – Bedding (Day 1-3)**
Layer 6 inches of partially decomposed cow dung mixed with dry leaves. Moisten with water (40-50% moisture).

🔹 **Stage 3 – Add Worms (Day 3-5)**
Introduce 1,000-1,500 earthworms per square meter. Cover with gunny bags.

🔹 **Stage 4 – Feeding (Week 2-6)**
Add vegetable waste and crop residues in thin layers every week. Keep moist but not waterlogged.

🔹 **Stage 5 – Harvesting (Week 6-8)**
Stop watering 2-3 days before harvest. Scrape top layer – worms migrate downward. Sieve the dark, crumbly compost.

**Yield:** 300-400 kg from one tank per cycle
**NPK Value:** N: 1.5-2%, P: 1-1.5%, K: 1-1.5%`,
      kn: `**ಅಗತ್ಯ ಸಾಮಗ್ರಿಗಳು:**
• ಎರೆಹುಳುಗಳು (ಕೆಂಪು ಎರೆಹುಳು ಶಿಫಾರಸು)
• ಹಸುವಿನ ಸಗಣಿ
• ಕೃಷಿ ತ್ಯಾಜ್ಯ
• ಸಿಮೆಂಟ್ ಉಂಗುರಗಳು ಅಥವಾ ಇಟ್ಟಿಗೆ ತೊಟ್ಟಿ

**ಹಂತ ಹಂತದ ಪ್ರಕ್ರಿಯೆ:**
🔹 ಹಂತ 1 – ಸೆಟಪ್
🔹 ಹಂತ 2 – ಹಾಸಿಗೆ
🔹 ಹಂತ 3 – ಹುಳುಗಳನ್ನು ಸೇರಿಸಿ
🔹 ಹಂತ 4 – ಆಹಾರ
🔹 ಹಂತ 5 – ಕೊಯ್ಲು`,
    },
  },
  {
    id: 'compost',
    emoji: '🍂',
    color: 'yellow',
    title: { en: 'Compost Preparation', kn: 'ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಕೆ' },
    summary: {
      en: 'How to make farm-grade compost from agricultural waste and kitchen scraps.',
      kn: 'ಕೃಷಿ ತ್ಯಾಜ್ಯ ಮತ್ತು ಅಡುಗೆ ತ್ಯಾಜ್ಯದಿಂದ ಕಾಂಪೋಸ್ಟ್ ತಯಾರಿಸುವ ವಿಧಾನ.',
    },
    content: {
      en: `**Materials Needed:**
• Green matter: Fresh crop residues, vegetable waste, green leaves
• Brown matter: Dry leaves, straw, sawdust, coconut husk
• Cow dung or animal manure
• Water

**NADEP Composting Method (Recommended for Indian Farms):**

📦 **Pit Size:** 12ft × 5ft × 3ft (brick-lined)

**Layering Process:**
1. Bottom layer (6 inches): Dry crop residues and straw
2. Second layer (3 inches): Fresh green materials
3. Third layer (2 inches): Cow dung slurry mixed with soil
4. Repeat layers until pit is 1 foot above ground level
5. Cover with mud plaster, leaving holes for aeration

**Timeline:**
• Week 1-2: Temperature rises (thermophilic stage) – 60-70°C
• Week 3-4: First turning – mix and re-pile
• Week 6-8: Second turning
• Week 10-12: Compost ready – dark brown, earthy smell

**Tips:**
• Maintain 50-60% moisture
• Turn every 2-3 weeks for aeration
• C:N ratio should be 25-30:1
• Ready compost has no foul smell

**Yield:** 2-3 tonnes per pit cycle`,
      kn: `**ಅಗತ್ಯ ಸಾಮಗ್ರಿಗಳು:**
• ಹಸಿರು ವಸ್ತುಗಳು: ತಾಜಾ ಬೆಳೆ ಅವಶೇಷಗಳು
• ಕಂದು ವಸ್ತುಗಳು: ಒಣ ಎಲೆಗಳು, ಹುಲ್ಲು
• ಹಸುವಿನ ಸಗಣಿ
• ನೀರು

**NADEP ಕಾಂಪೋಸ್ಟಿಂಗ್ ವಿಧಾನ:**
ಇಟ್ಟಿಗೆ ಕಟ್ಟಿದ ಗುಂಡಿಯಲ್ಲಿ ಪದರಗಳಲ್ಲಿ ಸೇರಿಸಿ. 10-12 ವಾರಗಳಲ್ಲಿ ಸಿದ್ಧ.`,
    },
  },
  {
    id: 'pest-natural',
    emoji: '🐞',
    color: 'red',
    title: { en: 'Natural Pest Management', kn: 'ನೈಸರ್ಗಿಕ ಕೀಟ ನಿರ್ವಹಣೆ' },
    summary: {
      en: 'Control pests naturally with beneficial insects, companion planting, and traps.',
      kn: 'ಪ್ರಯೋಜನಕಾರಿ ಕೀಟಗಳು, ಸಂಗಾತಿ ನೆಡುವಿಕೆ ಮತ್ತು ಬಲೆಗಳೊಂದಿಗೆ ನೈಸರ್ಗಿಕವಾಗಿ ಕೀಟಗಳನ್ನು ನಿಯಂತ್ರಿಸಿ.',
    },
    content: {
      en: `**🐞 Beneficial Insects:**
• Ladybugs – eat aphids (up to 50/day)
• Lacewings – consume whiteflies, mealybugs
• Trichogramma wasps – parasitize moth eggs
• Spiders – general predators

**🌻 Companion Planting:**
• Marigold with tomatoes → repels whiteflies
• Basil with peppers → repels aphids
• Garlic with roses → repels beetles
• Sunflower borders → attract beneficial insects away from crops

**🪤 Natural Traps:**
• Yellow sticky traps for whiteflies and aphids
• Pheromone traps for fruit borers and bollworms
• Light traps for moths and flying insects
• Beer traps for slugs and snails

**🧪 Homemade Sprays:**
• Garlic-chili spray: 100g garlic + 50g chili + 1L water → strain → spray
• Tobacco decoction: Soak 500g tobacco in 5L water for 24hrs
• Buttermilk spray: 1L buttermilk in 10L water → for powdery mildew

**🌿 Cultural Practices:**
• Remove and destroy infected plant parts
• Maintain field hygiene
• Use healthy, disease-free seeds
• Practice crop rotation to break pest cycles`,
      kn: `**ಪ್ರಯೋಜನಕಾರಿ ಕೀಟಗಳು:**
• ಲೇಡಿಬಗ್‌ಗಳು – ಹೇನುಗಳನ್ನು ತಿನ್ನುತ್ತವೆ
• ಲೇಸ್‌ವಿಂಗ್‌ಗಳು – ಬಿಳಿನೊಣಗಳನ್ನು ಬಳಸುತ್ತವೆ

**ಸಂಗಾತಿ ನೆಡುವಿಕೆ:**
• ಟೊಮೆಟೊದೊಂದಿಗೆ ಚೆಂಡು ಹೂವು
• ಮೆಣಸಿನಕಾಯಿಯೊಂದಿಗೆ ತುಳಸಿ`,
    },
  },
  {
    id: 'neem',
    emoji: '🌿',
    color: 'teal',
    title: { en: 'Neem-based Pest Management', kn: 'ಬೇವಿನ ಆಧಾರಿತ ಕೀಟ ನಿರ್ವಹಣೆ' },
    summary: {
      en: 'Use neem oil, neem cake, and preparations for effective pest control.',
      kn: 'ಪರಿಣಾಮಕಾರಿ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಬೇವಿನ ಎಣ್ಣೆ, ಬೇವಿನ ಹಿಂಡಿ ಬಳಸಿ.',
    },
    content: {
      en: `**Why Neem?**
Neem (Azadirachta indica) contains Azadirachtin, a natural insecticide that disrupts insect feeding, growth, and reproduction. It's safe for humans, animals, and beneficial insects when used correctly.

**🫒 Neem Oil Spray:**
• Mix 5ml neem oil + 1ml liquid soap in 1L water
• Shake well and spray on affected plants
• Best applied in early morning or late evening
• Effective against: aphids, whiteflies, mites, caterpillars

**🧱 Neem Cake Application:**
• Apply 250 kg/hectare to soil before planting
• Acts as both fertilizer and pest deterrent
• Controls soil-borne pests: nematodes, grubs, termites
• Slowly releases nutrients (NPK: 5-1-2)

**🍃 Neem Leaf Extract:**
• Crush 1 kg fresh neem leaves in 5L water
• Soak for 3 days, strain through cloth
• Dilute 1:5 with water before spraying
• Effective for: leaf miners, stem borers

**📋 Neem Seed Kernel Extract (NSKE 5%):**
• Crush 500g neem seed kernels
• Soak in 10L water overnight
• Filter and spray – most potent neem preparation
• Controls 200+ pest species`,
      kn: `**ಏಕೆ ಬೇವು?**
ಬೇವು ಅಜಾಡಿರಾಕ್ಟಿನ್ ಅನ್ನು ಹೊಂದಿದೆ, ಇದು ನೈಸರ್ಗಿಕ ಕೀಟನಾಶಕ.

**ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪರಣೆ:**
• 5ml ಬೇವಿನ ಎಣ್ಣೆ + 1ml ಸೋಪ್ 1L ನೀರಿನಲ್ಲಿ

**ಬೇವಿನ ಹಿಂಡಿ:**
• ನಾಟಿ ಮಾಡುವ ಮೊದಲು ಮಣ್ಣಿಗೆ ಹಾಕಿ`,
    },
  },
  {
    id: 'crop-rotation',
    emoji: '🔄',
    color: 'blue',
    title: { en: 'Crop Rotation', kn: 'ಬೆಳೆ ಸರದಿ' },
    summary: {
      en: 'Maintain soil health and break pest cycles with smart crop rotation plans.',
      kn: 'ಬುದ್ಧಿವಂತ ಬೆಳೆ ಸರದಿ ಯೋಜನೆಗಳೊಂದಿಗೆ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾಪಾಡಿ.',
    },
    content: {
      en: `**Benefits of Crop Rotation:**
• Breaks pest and disease cycles
• Improves soil structure and fertility
• Reduces weed pressure
• Better nutrient utilization
• Higher overall yield

**Example Rotations for Karnataka:**

🌾 **Rice-based (Irrigated):**
Season 1 (Kharif): Rice → Season 2 (Rabi): Pulses/Groundnut → Season 3 (Summer): Green manure/Sunflower

🌽 **Dryland Rotation:**
Year 1: Jowar/Ragi → Year 2: Groundnut/Redgram → Year 3: Sunflower + Intercrop pulses

🥬 **Vegetable Rotation:**
Plot A: Tomato/Brinjal → Plot B: Beans/Peas → Plot C: Leafy greens → Plot D: Root vegetables → Rotate yearly

**Rules of Thumb:**
• Alternate deep-rooted and shallow-rooted crops
• Follow a heavy feeder with a light feeder or nitrogen fixer
• Don't plant same family crops consecutively (e.g., tomato after brinjal)
• Include a legume in every rotation cycle`,
      kn: `**ಬೆಳೆ ಸರದಿಯ ಪ್ರಯೋಜನಗಳು:**
• ಕೀಟ ಮತ್ತು ರೋಗ ಚಕ್ರಗಳನ್ನು ಮುರಿಯುತ್ತದೆ
• ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಸುಧಾರಿಸುತ್ತದೆ

**ಕರ್ನಾಟಕಕ್ಕೆ ಉದಾಹರಣೆ:**
ಭತ್ತ → ಬೇಳೆಕಾಳುಗಳು → ಹಸಿರೆಲೆ ಗೊಬ್ಬರ`,
    },
  },
  {
    id: 'intercropping',
    emoji: '🌾',
    color: 'lime',
    title: { en: 'Intercropping', kn: 'ಅಂತರ ಬೆಳೆ' },
    summary: {
      en: 'Grow compatible crops together for maximum land use and natural pest control.',
      kn: 'ಗರಿಷ್ಠ ಭೂಬಳಕೆ ಮತ್ತು ನೈಸರ್ಗಿಕ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಹೊಂದಿಕೊಳ್ಳುವ ಬೆಳೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಬೆಳೆಸಿ.',
    },
    content: {
      en: `**What is Intercropping?**
Growing two or more crops simultaneously in the same field for better use of resources.

**Compatible Crop Pairs for Karnataka:**
🌽 Maize + Redgram (Tur dal) – 4:2 row ratio
🥜 Groundnut + Sunflower – 6:1 row ratio
🌾 Ragi + Field beans (Avare) – 8:1 row ratio
🫘 Sugarcane + Soybean – early stage intercrop
🍅 Tomato + Marigold – pest repellent border

**Spacing Guidelines:**
• Main crop at normal spacing
• Intercrop in between rows
• Maintain 30-45cm between crop rows
• Ensure taller crop doesn't shade shorter one excessively

**Benefits:**
• 30-50% more yield per unit area compared to monocropping
• Natural pest management through biodiversity
• Risk reduction – if one crop fails, other provides income
• Better soil cover reduces erosion
• Legume intercrops fix nitrogen for the main crop`,
      kn: `**ಅಂತರ ಬೆಳೆ ಎಂದರೇನು?**
ಸಂಪನ್ಮೂಲಗಳ ಉತ್ತಮ ಬಳಕೆಗಾಗಿ ಒಂದೇ ಹೊಲದಲ್ಲಿ ಎರಡು ಅಥವಾ ಹೆಚ್ಚು ಬೆಳೆಗಳನ್ನು ಏಕಕಾಲದಲ್ಲಿ ಬೆಳೆಸುವುದು.

**ಹೊಂದಿಕೊಳ್ಳುವ ಬೆಳೆ ಜೋಡಿಗಳು:**
• ಮೆಕ್ಕೆಜೋಳ + ತೊಗರಿ
• ಕಡಲೆಕಾಯಿ + ಸೂರ್ಯಕಾಂತಿ
• ರಾಗಿ + ಅವರೆಕಾಳು`,
    },
  },
  {
    id: 'soil-health',
    emoji: '🪨',
    color: 'stone',
    title: { en: 'Soil Health', kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ' },
    summary: {
      en: 'Test, improve, and maintain your soil for best crop performance.',
      kn: 'ಉತ್ತಮ ಬೆಳೆ ಕಾರ್ಯಕ್ಷಮತೆಗಾಗಿ ನಿಮ್ಮ ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ ಮತ್ತು ಸುಧಾರಿಸಿ.',
    },
    content: {
      en: `**🔬 Soil Testing:**
• Get soil tested at nearest Krishi Vigyan Kendra (KVK) or Soil Testing Lab
• Test for: pH, NPK, organic carbon, micronutrients
• Ideal pH for most crops: 6.0-7.5
• Test every 2-3 years, before planting season

**🌱 Soil Improvement Techniques:**

**Green Manure:**
• Grow Dhaincha (Sesbania), Sunhemp, or Cowpea
• Incorporate at flowering stage (45-60 days)
• Adds 20-30 kg N/hectare naturally

**Mulching:**
• Apply 5-10 cm layer of crop residues, dry leaves, or straw
• Reduces water evaporation by 30-40%
• Suppresses weeds and moderates soil temperature
• Adds organic matter as it decomposes

**Farmyard Manure (FYM):**
• Apply 10-15 tonnes/hectare annually
• Mix well into top 15cm of soil
• Best applied 2-3 weeks before sowing

**Bio-fertilizers:**
• Rhizobium for legumes (pulses, groundnut)
• Azospirillum for cereals (rice, ragi, maize)
• Phosphate Solubilizing Bacteria (PSB) for phosphorus availability
• Apply as seed treatment: 25g per kg of seed`,
      kn: `**ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ:**
• ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ನಲ್ಲಿ ಮಣ್ಣು ಪರೀಕ್ಷಿಸಿ
• pH, NPK, ಸಾವಯವ ಕಾರ್ಬನ್ ಪರೀಕ್ಷಿಸಿ

**ಹಸಿರೆಲೆ ಗೊಬ್ಬರ:**
• ಡೈಂಚಾ ಅಥವಾ ಸಣಹೆಂಪ್ ಬೆಳೆಸಿ
• ಹೂಬಿಡುವ ಹಂತದಲ್ಲಿ ಮಣ್ಣಿಗೆ ಸೇರಿಸಿ`,
    },
  },
  {
    id: 'benefits',
    emoji: '✨',
    color: 'emerald',
    title: { en: 'Benefits of Organic Farming', kn: 'ಸಾವಯವ ಕೃಷಿಯ ಪ್ರಯೋಜನಗಳು' },
    summary: {
      en: 'Health, environmental, and economic advantages of going organic.',
      kn: 'ಸಾವಯವಕ್ಕೆ ಹೋಗುವ ಆರೋಗ್ಯ, ಪರಿಸರ ಮತ್ತು ಆರ್ಥಿಕ ಪ್ರಯೋಜನಗಳು.',
    },
    content: {
      en: `**🏥 Health Benefits:**
• Chemical-free, nutritious food for family
• Reduced risk of cancer and chronic diseases from pesticide exposure
• Higher antioxidant content (up to 60% more)
• Better taste and longer shelf life
• Safe working conditions for farmers

**🌍 Environmental Benefits:**
• 30-50% less energy consumption than conventional farming
• Reduced water pollution – no chemical runoff
• Increased biodiversity – more birds, insects, soil organisms
• Better carbon sequestration – fights climate change
• Healthier soil ecosystem – more earthworms and microbes

**💰 Economic Benefits:**
• Premium prices: 20-30% higher than conventional produce
• Lower input costs – no expensive chemicals
• Government subsidies: ₹50,000/hectare under PKVY over 3 years
• Growing market demand – organic food market growing 25% annually in India
• Export potential – India is world's largest organic producer by farmer count

**📜 Certification:**
• PGS (Participatory Guarantee System) – group certification, free
• Third-party certification: NPOP, USDA Organic, EU Organic
• Transition period: 2-3 years from conventional to certified organic`,
      kn: `**ಆರೋಗ್ಯ ಪ್ರಯೋಜನಗಳು:**
• ರಾಸಾಯನಿಕ-ಮುಕ್ತ ಆಹಾರ
• ಕ್ಯಾನ್ಸರ್ ಅಪಾಯ ಕಡಿಮೆ

**ಆರ್ಥಿಕ ಪ್ರಯೋಜನಗಳು:**
• ಪ್ರೀಮಿಯಂ ಬೆಲೆಗಳು: 20-30% ಹೆಚ್ಚು
• PKVY ಅಡಿಯಲ್ಲಿ ₹50,000/ಹೆಕ್ಟೇರ್ ಸಹಾಯಧನ`,
    },
  },
];

const colorMap = {
  green: { bg: 'bg-green-50', border: 'border-green-200', header: 'bg-green-600', text: 'text-green-700', ring: 'ring-green-300' },
  amber: { bg: 'bg-amber-50', border: 'border-amber-200', header: 'bg-amber-600', text: 'text-amber-700', ring: 'ring-amber-300' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', header: 'bg-yellow-600', text: 'text-yellow-700', ring: 'ring-yellow-300' },
  red: { bg: 'bg-red-50', border: 'border-red-200', header: 'bg-red-600', text: 'text-red-700', ring: 'ring-red-300' },
  teal: { bg: 'bg-teal-50', border: 'border-teal-200', header: 'bg-teal-600', text: 'text-teal-700', ring: 'ring-teal-300' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', header: 'bg-blue-600', text: 'text-blue-700', ring: 'ring-blue-300' },
  lime: { bg: 'bg-lime-50', border: 'border-lime-200', header: 'bg-lime-600', text: 'text-lime-700', ring: 'ring-lime-300' },
  stone: { bg: 'bg-stone-50', border: 'border-stone-200', header: 'bg-stone-600', text: 'text-stone-700', ring: 'ring-stone-300' },
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-200', header: 'bg-emerald-600', text: 'text-emerald-700', ring: 'ring-emerald-300' },
};

export default function OrganicFarming() {
  const { t, language } = useLanguage();
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const filtered = TOPICS.filter((topic) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      topic.title.en.toLowerCase().includes(q) ||
      topic.title.kn.includes(q) ||
      topic.summary.en.toLowerCase().includes(q)
    );
  });

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-green-700 via-green-600 to-emerald-600 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-8 text-8xl">🌱</div>
          <div className="absolute top-12 right-16 text-7xl">🌿</div>
          <div className="absolute bottom-4 left-1/3 text-6xl">🍃</div>
          <div className="absolute bottom-8 right-8 text-8xl">🌻</div>
        </div>
        <div className="relative max-w-5xl mx-auto px-4 py-12 sm:py-16 text-center">
          <div className="text-6xl mb-4">🌾</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
            {language === 'kn' ? 'ಸಾವಯವ ಕೃಷಿ ಅನ್ವೇಷಿಸಿ' : 'Discover Organic Farming'}
          </h1>
          <p className="text-lg sm:text-xl text-green-100 max-w-2xl mx-auto mb-6">
            {language === 'kn'
              ? 'ಆರೋಗ್ಯಕರ ಆಹಾರ, ಆರೋಗ್ಯಕರ ಭೂಮಿ, ಉತ್ತಮ ಜೀವನ'
              : 'Healthy food, healthy land, better living — your complete guide to organic farming'}
          </p>
          <div className="flex flex-wrap gap-3 justify-center text-sm">
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🌱 {language === 'kn' ? '9 ವಿಷಯಗಳು' : '9 Topics'}</span>
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🎧 {language === 'kn' ? 'ಧ್ವನಿ ಬೆಂಬಲ' : 'Voice Support'}</span>
            <span className="bg-white/20 backdrop-blur px-4 py-1.5 rounded-full">🌐 {language === 'kn' ? 'ಕನ್ನಡ + English' : 'English + ಕನ್ನಡ'}</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-lg p-4">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder={language === 'kn' ? 'ವಿಷಯಗಳನ್ನು ಹುಡುಕಿ...' : 'Search topics...'}
          />
        </div>
      </div>

      {/* Topics Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-lg">{language === 'kn' ? 'ಯಾವುದೇ ವಿಷಯಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No topics found'}</p>
            <p className="text-sm mt-1">{language === 'kn' ? 'ನಿಮ್ಮ ಹುಡುಕಾಟವನ್ನು ಬದಲಿಸಿ ಪ್ರಯತ್ನಿಸಿ' : 'Try adjusting your search'}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((topic) => {
              const colors = colorMap[topic.color] || colorMap.green;
              const isExpanded = expandedId === topic.id;

              return (
                <div
                  key={topic.id}
                  className={`col-span-1 ${isExpanded ? 'sm:col-span-2 lg:col-span-3' : ''}`}
                >
                  <div
                    className={`rounded-2xl border-2 ${colors.border} ${colors.bg} overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${
                      isExpanded ? 'ring-2 ' + colors.ring : ''
                    }`}
                  >
                    {/* Card Header */}
                    <button
                      onClick={() => toggleExpand(topic.id)}
                      className="w-full text-left p-5 focus:outline-none focus:ring-2 focus:ring-green-400 rounded-t-2xl"
                    >
                      <div className="flex items-start gap-3">
                        <span className="text-3xl flex-shrink-0">{topic.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <h3 className={`font-bold text-lg ${colors.text}`}>
                            {topic.title[language]}
                          </h3>
                          <p className="text-gray-600 text-sm mt-1 line-clamp-2">
                            {topic.summary[language]}
                          </p>
                        </div>
                        <svg
                          className={`w-5 h-5 mt-1 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>

                    {/* Expanded Content */}
                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-5 pb-5 border-t border-gray-200/50">
                        <div className="flex items-center justify-between mt-4 mb-3">
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors.header} text-white`}>
                            {topic.emoji} {language === 'kn' ? 'ವಿವರವಾದ ಮಾರ್ಗದರ್ಶಿ' : 'Detailed Guide'}
                          </span>
                          <VoiceButton text={topic.content[language]} lang={language === 'kn' ? 'kn-IN' : 'en-IN'} />
                        </div>
                        <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-line leading-relaxed">
                          {topic.content[language]}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-green-100 to-emerald-100 rounded-2xl p-8">
          <div className="text-4xl mb-3">🌍</div>
          <h3 className="text-xl font-bold text-green-800 mb-2">
            {language === 'kn' ? 'ಸಾವಯವ ಕೃಷಿ ಪ್ರಾರಂಭಿಸಿ!' : 'Start Your Organic Journey!'}
          </h3>
          <p className="text-green-700 max-w-lg mx-auto">
            {language === 'kn'
              ? 'ನಿಮ್ಮ ಹತ್ತಿರದ ಕೃಷಿ ವಿಜ್ಞಾನ ಕೇಂದ್ರ (KVK) ಅನ್ನು ಸಂಪರ್ಕಿಸಿ ಉಚಿತ ತರಬೇತಿ ಪಡೆಯಿರಿ.'
              : 'Contact your nearest Krishi Vigyan Kendra (KVK) for free training on organic farming practices.'}
          </p>
        </div>
      </div>
    </div>
  );
}

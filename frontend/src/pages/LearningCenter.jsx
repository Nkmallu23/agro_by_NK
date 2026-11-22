import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFarmer } from '../context/FarmerContext';
import Card from '../components/Card';
import Modal from '../components/Modal';
import SearchBar from '../components/SearchBar';
import VoiceButton from '../components/VoiceButton';
import LoadingSpinner from '../components/LoadingSpinner';

const sampleArticles = [
  { id: 1, title: 'Introduction to Organic Farming', titleKn: 'ಸಾವಯವ ಕೃಷಿಯ ಪರಿಚಯ', category: 'Organic Farming', excerpt: 'Learn the basics of organic farming practices that improve soil health and yield.', excerptKn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಮತ್ತು ಇಳುವರಿಯನ್ನು ಸುಧಾರಿಸುವ ಸಾವಯವ ಕೃಷಿ ಅಭ್ಯಾಸಗಳ ಮೂಲಭೂತ ಅಂಶಗಳನ್ನು ಕಲಿಯಿರಿ.', content: 'Organic farming is a method of crop production that involves growing and nurturing crops without the use of synthetic fertilizers or pesticides. It relies on ecologically balanced agricultural principles like crop rotation, green manure, organic waste, biological pest control, mineral and rock additives. Organic farming makes use of cover crops, compost and biological pest control to maintain soil productivity. The benefits include better soil health, reduced environmental pollution, and healthier food production.', contentKn: 'ಸಾವಯವ ಕೃಷಿ ಎಂದರೆ ಸಂಶ್ಲೇಷಿತ ರಸಗೊಬ್ಬರಗಳು ಅಥವಾ ಕೀಟನಾಶಕಗಳ ಬಳಕೆಯಿಲ್ಲದೆ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಸುವ ಮತ್ತು ಪೋಷಿಸುವ ಬೆಳೆ ಉತ್ಪಾದನಾ ವಿಧಾನ.', readTime: 5 },
  { id: 2, title: 'Safe Pesticide Application', titleKn: 'ಸುರಕ್ಷಿತ ಕೀಟನಾಶಕ ಅನ್ವಯ', category: 'Pesticide Safety', excerpt: 'Guidelines for safe and effective pesticide application to protect crops and health.', excerptKn: 'ಬೆಳೆಗಳು ಮತ್ತು ಆರೋಗ್ಯವನ್ನು ರಕ್ಷಿಸಲು ಸುರಕ್ಷಿತ ಮತ್ತು ಪರಿಣಾಮಕಾರಿ ಕೀಟನಾಶಕ ಅನ್ವಯಕ್ಕಾಗಿ ಮಾರ್ಗಸೂಚಿಗಳು.', content: 'Pesticide safety involves proper handling, storage, and application of chemical agents used to control pests. Always wear protective equipment including gloves, masks, and long-sleeved clothing. Never spray against the wind. Store pesticides in original labeled containers away from food and water. Follow recommended dosage strictly. Dispose of empty containers properly. Keep children and animals away during and after application.', contentKn: 'ಕೀಟನಾಶಕ ಸುರಕ್ಷತೆಯು ಕೀಟಗಳನ್ನು ನಿಯಂತ್ರಿಸಲು ಬಳಸುವ ರಾಸಾಯನಿಕಗಳ ಸರಿಯಾದ ನಿರ್ವಹಣೆ, ಸಂಗ್ರಹಣೆ ಮತ್ತು ಅನ್ವಯವನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ.', readTime: 4 },
  { id: 3, title: 'Crop Rotation Techniques', titleKn: 'ಬೆಳೆ ಸರದಿ ತಂತ್ರಗಳು', category: 'Crop Management', excerpt: 'How crop rotation improves soil fertility and reduces pest problems naturally.', excerptKn: 'ಬೆಳೆ ಸರದಿ ಮಣ್ಣಿನ ಫಲವತ್ತತೆಯನ್ನು ಹೇಗೆ ಸುಧಾರಿಸುತ್ತದೆ ಮತ್ತು ಕೀಟ ಸಮಸ್ಯೆಗಳನ್ನು ನೈಸರ್ಗಿಕವಾಗಿ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.', content: 'Crop rotation is the practice of planting different crops sequentially on the same plot of land to improve soil health, optimize nutrients, and combat pest and weed pressure. A simple rotation might involve alternating between nitrogen-fixing legumes and nitrogen-demanding cereals. Benefits include improved soil structure, better nutrient cycling, reduced erosion, and natural pest management. Plan rotations based on crop families and nutrient requirements.', contentKn: 'ಬೆಳೆ ಸರದಿ ಎಂದರೆ ಮಣ್ಣಿನ ಆರೋಗ್ಯವನ್ನು ಸುಧಾರಿಸಲು ಒಂದೇ ಭೂಮಿಯಲ್ಲಿ ವಿವಿಧ ಬೆಳೆಗಳನ್ನು ಅನುಕ್ರಮವಾಗಿ ಬೆಳೆಸುವ ಅಭ್ಯಾಸ.', readTime: 6 },
  { id: 4, title: 'Water Management in Agriculture', titleKn: 'ಕೃಷಿಯಲ್ಲಿ ನೀರಿನ ನಿರ್ವಹಣೆ', category: 'Crop Management', excerpt: 'Efficient irrigation methods and water conservation techniques for farmers.', excerptKn: 'ರೈತರಿಗಾಗಿ ಸಮರ್ಥ ನೀರಾವರಿ ವಿಧಾನಗಳು ಮತ್ತು ನೀರಿನ ಸಂರಕ್ಷಣೆ ತಂತ್ರಗಳು.', content: 'Efficient water management is critical for sustainable agriculture. Drip irrigation delivers water directly to plant roots, reducing waste by up to 60%. Mulching conserves soil moisture. Rainwater harvesting collects and stores rainwater for dry periods. Scheduling irrigation based on crop growth stages optimizes water use. Soil moisture sensors help determine when irrigation is needed.', contentKn: 'ಸಮರ್ಥ ನೀರಿನ ನಿರ್ವಹಣೆ ಸಮರ್ಥನೀಯ ಕೃಷಿಗೆ ನಿರ್ಣಾಯಕ.', readTime: 5 },
  { id: 5, title: 'Vermicomposting Guide', titleKn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಕೆ ಮಾರ್ಗದರ್ಶಿ', category: 'Organic Farming', excerpt: 'Step-by-step guide to producing high-quality vermicompost for your farm.', excerptKn: 'ನಿಮ್ಮ ಕೃಷಿಗಾಗಿ ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಎರೆಹುಳು ಗೊಬ್ಬರವನ್ನು ತಯಾರಿಸಲು ಹಂತ ಹಂತದ ಮಾರ್ಗದರ್ಶಿ.', content: 'Vermicomposting uses earthworms to convert organic waste into nutrient-rich compost. Set up a vermicompost bed using bricks or cement rings. Add a layer of soil, then organic waste like crop residues, cow dung, and kitchen waste. Introduce red wiggler worms (Eisenia fetida). Keep the bed moist but not waterlogged. Harvest compost after 45-60 days when material turns dark and crumbly.', contentKn: 'ಎರೆಹುಳು ಗೊಬ್ಬರ ತಯಾರಿಕೆ ಸಾವಯವ ತ್ಯಾಜ್ಯವನ್ನು ಪೋಷಕಾಂಶ-ಭರಿತ ಗೊಬ್ಬರವಾಗಿ ಪರಿವರ್ತಿಸಲು ಎರೆಹುಳುಗಳನ್ನು ಬಳಸುತ್ತದೆ.', readTime: 7 },
  { id: 6, title: 'Integrated Pest Management', titleKn: 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ', category: 'Pesticide Safety', excerpt: 'Combining biological, cultural, and chemical tools for sustainable pest control.', excerptKn: 'ಸುಸ್ಥಿರ ಕೀಟ ನಿಯಂತ್ರಣಕ್ಕಾಗಿ ಜೈವಿಕ, ಸಾಂಸ್ಕೃತಿಕ ಮತ್ತು ರಾಸಾಯನಿಕ ಸಾಧನಗಳನ್ನು ಸಂಯೋಜಿಸುವುದು.', content: 'Integrated Pest Management (IPM) is an ecosystem-based strategy that focuses on long-term prevention of pests through a combination of techniques. These include biological control using natural predators, habitat manipulation, modification of cultural practices, and use of resistant crop varieties. Chemical pesticides are used only as a last resort and in the least toxic formulations.', contentKn: 'ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ (IPM) ತಂತ್ರಗಳ ಸಂಯೋಜನೆಯ ಮೂಲಕ ಕೀಟಗಳ ದೀರ್ಘಾವಧಿ ತಡೆಗಟ್ಟುವಿಕೆಯ ಮೇಲೆ ಕೇಂದ್ರೀಕರಿಸುವ ಪರಿಸರ ವ್ಯವಸ್ಥೆ ಆಧಾರಿತ ಕಾರ್ಯತಂತ್ರ.', readTime: 6 },
  { id: 7, title: 'Soil Health Testing', titleKn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಪರೀಕ್ಷೆ', category: 'Crop Management', excerpt: 'Why regular soil testing is essential and how to interpret results.', excerptKn: 'ನಿಯಮಿತ ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಏಕೆ ಅತ್ಯಗತ್ಯ ಮತ್ತು ಫಲಿತಾಂಶಗಳನ್ನು ಹೇಗೆ ಅರ್ಥೈಸಿಕೊಳ್ಳುವುದು.', content: 'Soil testing is the analysis of a soil sample to determine nutrient content, composition, and other characteristics such as pH level. Regular testing helps farmers make informed decisions about fertilizer use. Collect soil samples from multiple spots at 6-8 inch depth, mix them, and send to a testing lab. Key parameters include pH, nitrogen, phosphorus, potassium, organic carbon, and micronutrients.', contentKn: 'ಮಣ್ಣಿನ ಪರೀಕ್ಷೆ ಪೋಷಕಾಂಶ, ಸಂಯೋಜನೆ ಮತ್ತು pH ಮಟ್ಟ ಮುಂತಾದ ಗುಣಲಕ್ಷಣಗಳನ್ನು ನಿರ್ಧರಿಸಲು ಮಣ್ಣಿನ ಮಾದರಿಯ ವಿಶ್ಲೇಷಣೆ.', readTime: 4 },
  { id: 8, title: 'Natural Fertilizer Preparation', titleKn: 'ನೈಸರ್ಗಿಕ ಗೊಬ್ಬರ ತಯಾರಿಕೆ', category: 'Organic Farming', excerpt: 'How to prepare jeevamrutha, panchagavya, and other natural fertilizers at home.', excerptKn: 'ಮನೆಯಲ್ಲಿ ಜೀವಾಮೃತ, ಪಂಚಗವ್ಯ ಮತ್ತು ಇತರ ನೈಸರ್ಗಿಕ ಗೊಬ್ಬರಗಳನ್ನು ಹೇಗೆ ತಯಾರಿಸುವುದು.', content: 'Jeevamrutha is prepared by mixing 10 kg cow dung, 10 liters cow urine, 2 kg jaggery, 2 kg pulse flour, and a handful of soil in 200 liters of water. Ferment for 48 hours. Panchagavya combines cow dung, urine, milk, curd, and ghee. These natural inputs boost microbial activity and plant immunity. Apply every 15 days for best results.', contentKn: 'ಜೀವಾಮೃತವನ್ನು 10 ಕೆಜಿ ಹಸುವಿನ ಸಗಣಿ, 10 ಲೀಟರ್ ಹಸುವಿನ ಮೂತ್ರ, ಬೆಲ್ಲ ಮತ್ತು ಕಾಳಿನ ಹಿಟ್ಟನ್ನು ಬೆರೆಸಿ ತಯಾರಿಸಲಾಗುತ್ತದೆ.', readTime: 5 },
];

const faqs = [
  { q: 'What is the best time to sow ragi?', qKn: 'ರಾಗಿ ಬಿತ್ತಲು ಉತ್ತಮ ಸಮಯ ಯಾವುದು?', a: 'Ragi is best sown during June-July (Kharif season) when monsoon rains begin. For irrigated crops, January-February sowing is also suitable.', aKn: 'ರಾಗಿಯನ್ನು ಜೂನ್-ಜುಲೈ (ಖಾರಿಫ್ ಋತು) ನಲ್ಲಿ ಮಳೆಗಾಲ ಪ್ರಾರಂಭವಾದಾಗ ಬಿತ್ತುವುದು ಉತ್ತಮ.' },
  { q: 'How to identify nitrogen deficiency in crops?', qKn: 'ಬೆಳೆಗಳಲ್ಲಿ ಸಾರಜನಕ ಕೊರತೆಯನ್ನು ಹೇಗೆ ಗುರುತಿಸುವುದು?', a: 'Nitrogen deficiency shows as yellowing of older leaves first, stunted growth, and reduced tillering. Leaves become pale green to yellow from the tip.', aKn: 'ಸಾರಜನಕ ಕೊರತೆ ಹಳೆಯ ಎಲೆಗಳ ಹಳದಿ ಬಣ್ಣ, ಕುಂಠಿತ ಬೆಳವಣಿಗೆ ಮತ್ತು ಕಡಿಮೆ ಕವಲೊಡೆಯುವಿಕೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.' },
  { q: 'What organic methods control stem borers?', qKn: 'ಕಾಂಡ ಕೊರಕವನ್ನು ನಿಯಂತ್ರಿಸಲು ಯಾವ ಸಾವಯವ ವಿಧಾನಗಳಿವೆ?', a: 'Use neem oil spray, release Trichogramma parasitoid wasps, install pheromone traps, and practice light trapping. Remove and destroy affected plant parts.', aKn: 'ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ, ಟ್ರೈಕೋಗ್ರಾಮ ಕಣಜಗಳನ್ನು ಬಿಡಿ, ಫೆರೋಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ.' },
  { q: 'When should I apply fertilizer to paddy?', qKn: 'ಭತ್ತಕ್ಕೆ ಗೊಬ್ಬರ ಯಾವಾಗ ಹಾಕಬೇಕು?', a: 'Apply basal dose at transplanting, first top dressing at 21 days (tillering), and second top dressing at 45 days (panicle initiation).', aKn: 'ನಾಟಿ ಸಮಯದಲ್ಲಿ ಮೂಲ ಡೋಸ್, 21 ದಿನಗಳಲ್ಲಿ ಮೊದಲ ಮೇಲ್ಗೊಬ್ಬರ, 45 ದಿನಗಳಲ್ಲಿ ಎರಡನೇ ಮೇಲ್ಗೊಬ್ಬರ.' },
  { q: 'How to prepare land for sugarcane?', qKn: 'ಕಬ್ಬಿಗಾಗಿ ಭೂಮಿಯನ್ನು ಹೇಗೆ ತಯಾರಿಸುವುದು?', a: 'Deep plough 2-3 times, apply 25 tonnes FYM per hectare, make furrows at 90cm spacing, ensure proper drainage, and treat setts with fungicide before planting.', aKn: '2-3 ಬಾರಿ ಆಳವಾಗಿ ಉಳುಮೆ ಮಾಡಿ, ಪ್ರತಿ ಹೆಕ್ಟೇರಿಗೆ 25 ಟನ್ FYM ಹಾಕಿ.' },
  { q: 'What is the ideal pH for most crops?', qKn: 'ಹೆಚ್ಚಿನ ಬೆಳೆಗಳಿಗೆ ಸೂಕ್ತ pH ಎಷ್ಟು?', a: 'Most crops grow best in slightly acidic to neutral soil with pH 6.0 to 7.5. Rice tolerates pH 5.0-6.5, while legumes prefer pH 6.5-7.5.', aKn: 'ಹೆಚ್ಚಿನ ಬೆಳೆಗಳು pH 6.0 ರಿಂದ 7.5 ರಲ್ಲಿ ಉತ್ತಮವಾಗಿ ಬೆಳೆಯುತ್ತವೆ.' },
  { q: 'How to store harvested grains properly?', qKn: 'ಕೊಯ್ಲು ಮಾಡಿದ ಧಾನ್ಯಗಳನ್ನು ಸರಿಯಾಗಿ ಹೇಗೆ ಸಂಗ್ರಹಿಸುವುದು?', a: 'Dry grains to 12-14% moisture, use clean and dry storage bins, treat with neem leaves or Actellic dust, ensure proper ventilation, and check regularly for pest damage.', aKn: 'ಧಾನ್ಯಗಳನ್ನು 12-14% ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ, ಸ್ವಚ್ಛ ಮತ್ತು ಒಣ ಸಂಗ್ರಹ ಪಾತ್ರೆಗಳನ್ನು ಬಳಸಿ.' },
  { q: 'What are the benefits of drip irrigation?', qKn: 'ಹನಿ ನೀರಾವರಿಯ ಪ್ರಯೋಜನಗಳೇನು?', a: 'Drip irrigation saves 30-60% water, reduces weed growth, allows fertigation, provides uniform water distribution, and increases crop yield by 20-30%.', aKn: 'ಹನಿ ನೀರಾವರಿ 30-60% ನೀರನ್ನು ಉಳಿಸುತ್ತದೆ, ಕಳೆ ಬೆಳವಣಿಗೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.' },
  { q: 'How to control fruit fly in mango?', qKn: 'ಮಾವಿನಲ್ಲಿ ಹಣ್ಣಿನ ನೊಣವನ್ನು ಹೇಗೆ ನಿಯಂತ್ರಿಸುವುದು?', a: 'Use methyl eugenol traps, collect and destroy fallen fruits, apply bait spray with malathion and jaggery, bag fruits, and maintain orchard hygiene.', aKn: 'ಮೀಥೈಲ್ ಯುಜಿನಾಲ್ ಬಲೆಗಳನ್ನು ಬಳಸಿ, ಉದುರಿದ ಹಣ್ಣುಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ ನಾಶಮಾಡಿ.' },
  { q: 'What government schemes support organic farming?', qKn: 'ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಸಾವಯವ ಕೃಷಿಗೆ ಬೆಂಬಲ ನೀಡುತ್ತವೆ?', a: 'Paramparagat Krishi Vikas Yojana (PKVY), Mission Organic Value Chain Development (MOVCD), and Rashtriya Krishi Vikas Yojana (RKVY) support organic farming with subsidies and training.', aKn: 'ಪರಂಪರಾಗತ ಕೃಷಿ ವಿಕಾಸ ಯೋಜನೆ (PKVY), MOVCD, ಮತ್ತು RKVY ಸಬ್ಸಿಡಿ ಮತ್ತು ತರಬೇತಿಯೊಂದಿಗೆ ಸಾವಯವ ಕೃಷಿಗೆ ಬೆಂಬಲ ನೀಡುತ್ತವೆ.' },
  { q: 'How to make neem oil spray at home?', qKn: 'ಮನೆಯಲ್ಲಿ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಕವನ್ನು ಹೇಗೆ ತಯಾರಿಸುವುದು?', a: 'Mix 5ml neem oil with 1ml liquid soap per liter of water. Shake well and spray on affected plants in the evening. Repeat every 7-10 days.', aKn: 'ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ 5ml ಬೇವಿನ ಎಣ್ಣೆ ಮತ್ತು 1ml ದ್ರವ ಸೋಪ್ ಬೆರೆಸಿ. ಚೆನ್ನಾಗಿ ಅಲ್ಲಾಡಿಸಿ ಸಂಜೆ ಹೊತ್ತು ಸಿಂಪಡಿಸಿ.' },
];

const categories = ['All', 'Organic Farming', 'Pesticide Safety', 'Crop Management', 'FAQs'];

const LearningCenter = () => {
  const { t, language } = useLanguage();
  const { farmer } = useFarmer();
  const [articles, setArticles] = useState(sampleArticles);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [readArticles, setReadArticles] = useState(() => {
    try { return JSON.parse(localStorage.getItem('agroguide_read_articles') || '[]'); } catch { return []; }
  });

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const res = await fetch('/api/articles');
        if (res.ok) {
          const data = await res.json();
          if (data.length) setArticles(data);
        }
      } catch {
        // use sample data
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const markAsRead = (id) => {
    if (!readArticles.includes(id)) {
      const updated = [...readArticles, id];
      setReadArticles(updated);
      localStorage.setItem('agroguide_read_articles', JSON.stringify(updated));
    }
  };

  const openArticle = (article) => {
    setSelectedArticle(article);
    markAsRead(article.id);
  };

  const filteredArticles = articles.filter((a) => {
    const matchCategory = activeCategory === 'All' || a.category === activeCategory;
    const title = language === 'kn' ? (a.titleKn || a.title) : a.title;
    const excerpt = language === 'kn' ? (a.excerptKn || a.excerpt) : a.excerpt;
    const matchSearch = !searchQuery || title.toLowerCase().includes(searchQuery.toLowerCase()) || excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  const progressPercent = articles.length > 0 ? Math.round((readArticles.filter((id) => articles.some((a) => a.id === id)).length / articles.length) * 100) : 0;

  if (loading) return <div className="flex justify-center items-center min-h-[60vh]"><LoadingSpinner /></div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-br from-green-700 via-green-600 to-emerald-500 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-5xl mb-4">📚</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            {language === 'kn' ? 'ಕಲಿಯಿರಿ ಮತ್ತು ಬೆಳೆಯಿರಿ' : 'Learn & Grow'}
          </h1>
          <p className="text-green-100 text-lg max-w-2xl mx-auto">
            {language === 'kn' ? 'ಆಧುನಿಕ ಕೃಷಿ ಅಭ್ಯಾಸಗಳನ್ನು ಕಲಿಯಿರಿ, ತಜ್ಞರ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಿರಿ' : 'Explore modern farming practices, expert tips, and agricultural knowledge'}
          </p>
          {/* Progress */}
          <div className="mt-6 max-w-md mx-auto">
            <div className="flex justify-between text-sm text-green-100 mb-1">
              <span>{language === 'kn' ? 'ಕಲಿಕೆ ಪ್ರಗತಿ' : 'Learning Progress'}</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="w-full bg-green-800 rounded-full h-3">
              <div className="bg-lime-400 h-3 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
            </div>
            <p className="text-xs text-green-200 mt-1">
              {readArticles.filter((id) => articles.some((a) => a.id === id)).length} / {articles.length} {language === 'kn' ? 'ಲೇಖನಗಳು ಓದಲಾಗಿದೆ' : 'articles read'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search & Filters */}
        <div className="mb-6">
          <SearchBar value={searchQuery} onChange={setSearchQuery} placeholder={language === 'kn' ? 'ಲೇಖನಗಳನ್ನು ಹುಡುಕಿ...' : 'Search articles...'} />
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-green-700 text-white shadow-md'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-green-300 hover:text-green-700'
              }`}
            >
              {cat === 'All' ? (language === 'kn' ? 'ಎಲ್ಲಾ' : 'All') : cat === 'FAQs' ? (language === 'kn' ? 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು' : 'FAQs') : cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {activeCategory !== 'FAQs' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredArticles.map((article) => {
              const isRead = readArticles.includes(article.id);
              return (
                <div key={article.id} className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-l-4 ${isRead ? 'border-green-500' : 'border-gray-200'} overflow-hidden`}>
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{article.category}</span>
                      <div className="flex items-center gap-2">
                        {isRead && <span className="text-xs text-green-600 font-medium">✓ {language === 'kn' ? 'ಓದಲಾಗಿದೆ' : 'Read'}</span>}
                        <span className="text-xs text-gray-400">🕐 {article.readTime} min</span>
                      </div>
                    </div>
                    <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2">
                      {language === 'kn' ? (article.titleKn || article.title) : article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                      {language === 'kn' ? (article.excerptKn || article.excerpt) : article.excerpt}
                    </p>
                    <div className="flex items-center gap-2">
                      <button onClick={() => openArticle(article)} className="flex-1 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                        {language === 'kn' ? 'ಮತ್ತಷ್ಟು ಓದಿ' : 'Read More'}
                      </button>
                      <VoiceButton text={language === 'kn' ? (article.excerptKn || article.excerpt) : article.excerpt} lang={language === 'kn' ? 'kn-IN' : 'en-US'} />
                    </div>
                  </div>
                </div>
              );
            })}
            {filteredArticles.length === 0 && (
              <div className="col-span-full text-center py-12 text-gray-500">
                <div className="text-4xl mb-3">🔍</div>
                <p>{language === 'kn' ? 'ಯಾವುದೇ ಲೇಖನಗಳು ಕಂಡುಬಂದಿಲ್ಲ' : 'No articles found'}</p>
              </div>
            )}
          </div>
        )}

        {/* FAQ Section */}
        {(activeCategory === 'All' || activeCategory === 'FAQs') && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span>❓</span>
              {language === 'kn' ? 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು' : 'Frequently Asked Questions'}
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full text-left px-5 py-4 flex items-center justify-between hover:bg-green-50 transition-colors"
                  >
                    <span className="font-medium text-gray-800 pr-4">
                      {language === 'kn' ? (faq.qKn || faq.q) : faq.q}
                    </span>
                    <svg className={`w-5 h-5 text-green-600 flex-shrink-0 transform transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {expandedFaq === idx && (
                    <div className="px-5 pb-4 border-t border-gray-100">
                      <p className="text-gray-600 pt-3 leading-relaxed">
                        {language === 'kn' ? (faq.aKn || faq.a) : faq.a}
                      </p>
                      <div className="mt-2">
                        <VoiceButton text={language === 'kn' ? (faq.aKn || faq.a) : faq.a} lang={language === 'kn' ? 'kn-IN' : 'en-US'} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Article Detail Modal */}
      <Modal isOpen={!!selectedArticle} onClose={() => setSelectedArticle(null)} title={selectedArticle ? (language === 'kn' ? (selectedArticle.titleKn || selectedArticle.title) : selectedArticle.title) : ''}>
        {selectedArticle && (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700">{selectedArticle.category}</span>
              <span className="text-xs text-gray-400">🕐 {selectedArticle.readTime} min read</span>
            </div>
            <div className="prose max-w-none text-gray-700 leading-relaxed mb-6">
              <p>{language === 'kn' ? (selectedArticle.contentKn || selectedArticle.content) : selectedArticle.content}</p>
            </div>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <VoiceButton text={language === 'kn' ? (selectedArticle.contentKn || selectedArticle.content) : selectedArticle.content} lang={language === 'kn' ? 'kn-IN' : 'en-US'} />
              <span className="text-sm text-gray-500">{language === 'kn' ? 'ಲೇಖನವನ್ನು ಕೇಳಿ' : 'Listen to article'}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default LearningCenter;

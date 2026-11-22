const weatherData = {
  isSampleData: true,
  notice: {
    en: 'PROTOTYPE DEMONSTRATION DATA: Real-time weather API integration ready. Displaying authentic Karnataka regional seasonal weather patterns for demonstration.',
    kn: 'ಮಾದರಿ ಪ್ರಾತ್ಯಕ್ಷಿಕೆ ಮಾಹಿತಿ: ಹವಾಮಾನ API ಸಂಪರ್ಕಿಸಲು ಸಿದ್ಧವಾಗಿದೆ. ಪ್ರಾತ್ಯಕ್ಷಿಕೆಗಾಗಿ ಕರ್ನಾಟಕದ ನೈಜ ಋತುಮಾನ ಹವಾಮಾನ ಮಾದರಿಯನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ.'
  },
  current: {
    location: { en: 'Bengaluru / Mandya Belt, Karnataka', kn: 'ಬೆಂಗಳೂರು / ಮಂಡ್ಯ ವಲಯ, ಕರ್ನಾಟಕ' },
    temperature: 29,
    humidity: 68,
    rainfallChance: '70% in next 36 hrs',
    windSpeed: '14 km/h SW',
    conditions: { en: 'Scattered Monsoon Showers', kn: 'ಚದುರಿದ ಮುಂಗಾರು ಮಳೆ' },
    icon: '🌧️'
  },
  forecast: [
    { day: { en: 'Today', kn: 'ಇಂದು' }, tempMax: 30, tempMin: 21, rain: '40%', condition: { en: 'Cloudy with light drizzle', kn: 'ಮೋಡ ಕವಿದ ವಾತಾವರಣ, ಜಿಟಿಜಿಟಿ ಮಳೆ' }, icon: '🌦️' },
    { day: { en: 'Tomorrow', kn: 'ನಾಳೆ' }, tempMax: 27, tempMin: 20, rain: '85%', condition: { en: 'Heavy showers expected', kn: 'ಭಾರೀ ಮಳೆ ನಿರೀಕ್ಷೆ' }, icon: '🌧️' },
    { day: { en: 'Day 3', kn: 'ದಿನ ೩' }, tempMax: 28, tempMin: 19, rain: '60%', condition: { en: 'Moderate afternoon rain', kn: 'ಮಧ್ಯಾಹ್ನ ಸಾಧಾರಣ ಮಳೆ' }, icon: '🌧️' },
    { day: { en: 'Day 4', kn: 'ದಿನ ೪' }, tempMax: 31, tempMin: 21, rain: '20%', condition: { en: 'Partly sunny and humid', kn: 'ಭಾಗಶಃ ಬಿಸಿಲು ಮತ್ತು ತೇವಾಂಶ' }, icon: '⛅' },
    { day: { en: 'Day 5', kn: 'ದಿನ ೫' }, tempMax: 32, tempMin: 22, rain: '10%', condition: { en: 'Bright sunshine', kn: 'ಪ್ರಖರ ಬಿಸಿಲು' }, icon: '☀️' }
  ],
  farmingPrecautions: [
    {
      type: 'Rain Alert (ಮಳೆ ಎಚ್ಚರಿಕೆ)',
      icon: '🌧️',
      alertClass: 'danger',
      title: { en: 'Heavy Rain Precaution: Immediate Spraying Halt', kn: 'ಭಾರೀ ಮಳೆ ಮುನ್ನೆಚ್ಚರಿಕೆ: ಸಿಂಪಡಣೆ ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ' },
      guidance: {
        en: 'Do NOT apply any chemical fertilizers or foliar pesticides today or tomorrow. High rainfall causes chemical runoff into nearby streams, wasting money and causing environmental contamination. Ensure open drainage channels in tomato, chilli, and cotton fields to prevent root waterlogging.',
        kn: 'ಇಂದು ಮತ್ತು ನಾಳೆ ಯಾವುದೇ ರಾಸಾಯನಿಕ ಗೊಬ್ಬರ ಅಥವಾ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಬೇಡಿ. ಮಳೆಯಿಂದಾಗಿ ಔಷಧಿ ಕೊಚ್ಚಿಹೋಗಿ ಹಣ ನಷ್ಟ ಮತ್ತು ನೀರಿನ ಮೂಲಗಳ ಕಲುಷಿತವಾಗುತ್ತದೆ. ಟೊಮೇಟೊ ಮತ್ತು ಹತ್ತಿ ಹೊಲದಲ್ಲಿ ನೀರು ನಿಲ್ಲದಂತೆ ಬಸಿಗಾಲುವೆಗಳನ್ನು ತೆರೆಯಿರಿ.'
      }
    },
    {
      type: 'High Humidity Alert (ಹೆಚ್ಚಿನ ತೇವಾಂಶ)',
      icon: '🌫️',
      alertClass: 'warning',
      title: { en: 'Fungal Disease Alert', kn: 'ಶಿಲೀಂಧ್ರ ರೋಗಗಳ ಮುನ್ನೆಚ್ಚರಿಕೆ' },
      guidance: {
        en: 'Continuous high humidity (above 85%) favors blast in paddy and ragi, as well as late blight in tomato. Inspect crops daily for initial leaf lesions. Apply biological Trichoderma or Sour Buttermilk spray once the rains clear.',
        kn: 'ಶೇ.85 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ತೇವಾಂಶವು ಭತ್ತ ಮತ್ತು ರಾಗಿಯಲ್ಲಿ ಬೆಂಕಿ ರೋಗಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ. ಮಳೆ ನಿಂತ ನಂತರ ಮುಂಜಾಗ್ರತೆಯಾಗಿ ಹುಳಿ ಮಜ್ಜಿಗೆ ಅಥವಾ ಜೈವಿಕ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ.'
      }
    },
    {
      type: 'Wind Warning (ಗಾಳಿ ಎಚ್ಚರಿಕೆ)',
      icon: '💨',
      alertClass: 'info',
      title: { en: 'Drift Hazard Precautions', kn: 'ಗಾಳಿ ಬೀಸುವ ಸಮಯದಲ್ಲಿ ಎಚ್ಚರ' },
      guidance: {
        en: 'Never spray pesticides when wind speed exceeds 15 km/h. Wind drift carries toxic aerosols onto non-target crops, domestic animals, and human dwellings.',
        kn: 'ಗಾಳಿಯ ವೇಗ ಗಂಟೆಗೆ 15 ಕಿ.ಮೀ ಗಿಂತ ಹೆಚ್ಚಿದ್ದಾಗ ಕೀಟನಾಶಕ ಸಿಂಪಡಿಸಬೇಡಿ. ಗಾಳಿಗೆ ಹಾರಿ ಪಕ್ಕದ ಬೆಳೆಗಳು, ಜಾನುವಾರು ಮತ್ತು ಮನೆಗಳ ಮೇಲೆ ವಿಷ ಹರಡುತ್ತದೆ.'
      }
    }
  ]
};

module.exports = weatherData;


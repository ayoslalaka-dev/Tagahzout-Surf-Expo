async function fetchConditions() {
  const weatherContent = document.getElementById('weather-content');
  const lat = 30.5410;
  const lon = -9.8750;
  const apiKey = '930554cf6afd00da9e4ae5eb99f92d68'; // Clé API OpenWeatherMap

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=fr&appid=${apiKey}`
    );
    const data = await response.json();

    const temperature = data.main.temp.toFixed(1);
    const description = data.weather[0].description;
    const wind = data.wind.speed;
    const humidity = data.main.humidity;

    const html = `
      <strong>${new Date().toLocaleDateString('fr-FR')}</strong><br>
      🌡️ Température : ${temperature} °C<br>
      💨 Vent : ${wind} m/s<br>
      💧 Humidité : ${humidity}%<br>
      🌤️ Ciel : ${description}
    `;

    weatherContent.innerHTML = html;

  } catch (err) {
    console.error('Erreur météo :', err);
    weatherContent.innerHTML = 'Erreur de chargement des données météo.';
  }
}

fetchConditions();

// ---------- Helpers ----------
  const $ = (id) => document.getElementById(id);

  const CODES = {
    0: ["☀️", "Clear sky", "clear"], 1: ["🌤️", "Mostly clear", "clear"],
    2: ["⛅", "Partly cloudy", "cloudy"], 3: ["☁️", "Overcast", "cloudy"],
    45: ["🌫️", "Fog", "cloudy"], 48: ["🌫️", "Fog", "cloudy"],
    51: ["🌦️", "Light drizzle", "rain"], 53: ["🌦️", "Drizzle", "rain"], 55: ["🌧️", "Heavy drizzle", "rain"],
    61: ["🌧️", "Light rain", "rain"], 63: ["🌧️", "Rain", "rain"], 65: ["🌧️", "Heavy rain", "rain"],
    71: ["🌨️", "Light snow", "snow"], 73: ["🌨️", "Snow", "snow"], 75: ["❄️", "Heavy snow", "snow"],
    80: ["🌦️", "Rain showers", "rain"], 81: ["🌧️", "Rain showers", "rain"], 82: ["⛈️", "Violent showers", "storm"],
    95: ["⛈️", "Thunderstorm", "storm"], 96: ["⛈️", "Thunderstorm with hail", "storm"], 99: ["⛈️", "Thunderstorm with hail", "storm"]
  };
  const describe = (code) => CODES[code] || ["🌡️", "Unknown", "cloudy"];

  function setStatus(msg) {
    $("status").textContent = msg;
    $("status").hidden = !msg;
  }

  // ---------- Promise-based functions using fetch ----------

  // 1) City name -> coordinates (returns a Promise)
  function getCoordinates(city) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    return fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Could not reach the location service.");
        return response.json();
      })
      .then((data) => {
        if (!data.results || data.results.length === 0) {
          throw new Error(`No city found for "${city}". Check the spelling and try again.`);
        }
        const { latitude, longitude, name, country } = data.results[0];
        return { latitude, longitude, label: `${name}, ${country}` };
      });
  }

  // 2) Coordinates -> weather (returns a Promise)
  function getWeather({ latitude, longitude, label }) {
    const url = "https://api.open-meteo.com/v1/forecast" +
      `?latitude=${latitude}&longitude=${longitude}` +
      "&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
      "&timezone=auto&forecast_days=5";
    return fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error("Could not load the forecast.");
        return response.json();
      })
      .then((data) => ({ ...data, label }));
  }

  // 3) Wrap the browser's callback-based geolocation in a custom Promise
  function getUserPosition() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation is not supported by this browser."));
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {resolve({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          label: "Your location"
        });console.log(pos)},
        () => reject(new Error("Location access was denied. Search for a city instead."))
      );
    });
  }

  // ---------- Rendering ----------
  function render(data) {
    const [icon, text, theme] = describe(data.current.weather_code);
    document.body.className = theme;

    const days = data.daily.time.map((date, i) => {
      const [dIcon] = describe(data.daily.weather_code[i]);
      const name = new Date(date + "T00:00").toLocaleDateString("en", { weekday: "short" });
      return `<div class="d">${name}<span>${dIcon}</span>
        ${Math.round(data.daily.temperature_2m_max[i])}° / ${Math.round(data.daily.temperature_2m_min[i])}°</div>`;
    }).join("");

    $("result").innerHTML = `
      <div class="card current">
        <h1>${data.label}</h1>
        <div class="icon">${icon}</div>
        <div class="temp">${Math.round(data.current.temperature_2m)}°C</div>
        <p>${text}</p>
        <div class="meta">
          <div>💧 ${data.current.relative_humidity_2m}%</div>
          <div>💨 ${data.current.wind_speed_10m} km/h</div>
        </div>
      </div>
      <div class="days">${days}</div>`;
    $("result").hidden = false;
    setStatus("");
  }

  // ---------- Wire it together with promise chains ----------
  function showWeather(promise) {
    setStatus("Loading…");
    $("result").hidden = true;
    promise
      .then(getWeather)          // each .then waits for the previous Promise
      .then(render)
      .catch((error) => setStatus(error.message))   // one place handles all errors
      .finally(() => console.log("Request finished"));
  }

  $("search").addEventListener("submit", (event) => {
    event.preventDefault();
    showWeather(getCoordinates($("city").value.trim()));
  });

  $("locate").addEventListener("click", () => showWeather(getUserPosition()));

  // Load a default city on start
  showWeather(getCoordinates("Cairo"));
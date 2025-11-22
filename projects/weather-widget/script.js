// ===============================
// CLOCK
// ===============================
function updateClock() {
  const now = new Date();
  document.getElementById("time").textContent = now.toLocaleTimeString("en-US", { hour12: false });
  document.getElementById("date").textContent = now.toDateString();
}
setInterval(updateClock, 1000);
updateClock();


// =====================================
// PREMIUM WEATHER GEO + WEATHER API FIX
// =====================================

const apiKey = "f2c266c32554dd36c0962c9ea46e63b8";

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value.trim();
  if (city) getCoordinates(city);
});


// STEP 1 → FIND COORDINATES BY CITY NAME
async function getCoordinates(city) {
  const geoURL = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

  try {
    const res = await fetch(geoURL);
    const data = await res.json();

    if (!data || data.length === 0) return showNotFound();

    const { lat, lon, name } = data[0];
    getWeather(lat, lon, name);

  } catch (err) {
    showNotFound();
  }
}


// STEP 2 → GET WEATHER BY LAT + LON
async function getWeather(lat, lon, cityName) {
  const weatherURL = 
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  try {
    const res = await fetch(weatherURL);
    const data = await res.json();

    if (data.cod !== 200) return showNotFound();

    // Update UI
    document.getElementById("cityName").textContent = cityName;
    document.getElementById("temp").textContent = Math.round(data.main.temp) + "°C";
    document.getElementById("weatherDesc").textContent = data.weather[0].description;

    // ⭐ WEATHER ICON FIX
    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

  } catch (err) {
    showNotFound();
  }
}


// ERROR HANDLER
function showNotFound() {
  document.getElementById("cityName").textContent = "City Not Found";
  document.getElementById("temp").textContent = "--";
  document.getElementById("weatherDesc").textContent = "";
  document.getElementById("weatherIcon").src = "https://openweathermap.org/img/wn/${iconCode}@2x.png";
}

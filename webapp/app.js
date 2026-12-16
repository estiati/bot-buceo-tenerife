const diveSpots = [
  { name: "Bajamar", lat: 28.5552, lon: -16.3456, vertiente: "Norte" },
  { name: "Benijo", lat: 28.5762, lon: -16.1859, vertiente: "Norte" },
  { name: "Buenavista del Norte", lat: 28.3733, lon: -16.8504, vertiente: "Norte" },
  { name: "El Bollullo", lat: 28.4192, lon: -16.5208, vertiente: "Norte" },
  { name: "El Pris", lat: 28.5085, lon: -16.4184, vertiente: "Norte" },
  { name: "El Sauzal (Rojas)", lat: 28.4878, lon: -16.4442, vertiente: "Norte" },
  { name: "El Socorro", lat: 28.3957, lon: -16.6025, vertiente: "Norte" },
  { name: "Garachico", lat: 28.3734, lon: -16.7653, vertiente: "Norte" },
  { name: "Icod de los Vinos", lat: 28.3789, lon: -16.7202, vertiente: "Norte" },
  { name: "Los Silos", lat: 28.3811, lon: -16.8164, vertiente: "Norte" },
  { name: "Mesa del Mar", lat: 28.5025, lon: -16.4231, vertiente: "Norte" },
  { name: "Puerto de la Cruz", lat: 28.4165, lon: -16.5469, vertiente: "Norte" },
  { name: "Punta del Hidalgo", lat: 28.5714, lon: -16.3292, vertiente: "Norte" },
  { name: "San Juan de la Rambla", lat: 28.3925, lon: -16.6475, vertiente: "Norte" },
  { name: "Santa Ursula", lat: 28.4239, lon: -16.4914, vertiente: "Norte" },
  { name: "Taganana", lat: 28.5721, lon: -16.2001, vertiente: "Norte" },
  { name: "Valle de Guerra", lat: 28.5303, lon: -16.3989, vertiente: "Norte" },
  { name: "Abades", lat: 28.1419, lon: -16.4428, vertiente: "Sur" },
  { name: "Alcala", lat: 28.2045, lon: -16.8272, vertiente: "Sur" },
  { name: "Boca Cangrejo", lat: 28.4128, lon: -16.3159, vertiente: "Sur" },
  { name: "Callao Salvaje", lat: 28.1258, lon: -16.7772, vertiente: "Sur" },
  { name: "Candelaria", lat: 28.3551, lon: -16.3703, vertiente: "Sur" },
  { name: "Costa Adeje", lat: 28.0833, lon: -16.7333, vertiente: "Sur" },
  { name: "El Medano", lat: 28.0458, lon: -16.5367, vertiente: "Sur" },
  { name: "El Poris", lat: 28.1611, lon: -16.4325, vertiente: "Sur" },
  { name: "Fonsalia", lat: 28.1883, lon: -16.8219, vertiente: "Sur" },
  { name: "Igueste de San Andres", lat: 28.5367, lon: -16.1558, vertiente: "Sur" },
  { name: "La Caleta", lat: 28.1022, lon: -16.7531, vertiente: "Sur" },
  { name: "La Jaca", lat: 28.1256, lon: -16.4603, vertiente: "Sur" },
  { name: "Las Americas", lat: 28.0583, lon: -16.7297, vertiente: "Sur" },
  { name: "Las Eras", lat: 28.1824, lon: -16.4172, vertiente: "Sur" },
  { name: "Las Galletas", lat: 28.0101, lon: -16.6579, vertiente: "Sur" },
  { name: "Las Teresitas", lat: 28.5089, lon: -16.1856, vertiente: "Sur" },
  { name: "Los Abrigos", lat: 28.0319, lon: -16.6042, vertiente: "Sur" },
  { name: "Los Cristianos", lat: 28.0526, lon: -16.7176, vertiente: "Sur" },
  { name: "Los Gigantes", lat: 28.2436, lon: -16.8406, vertiente: "Sur" },
  { name: "Palm-Mar", lat: 28.0194, lon: -16.6975, vertiente: "Sur" },
  { name: "Playa Paraiso", lat: 28.1189, lon: -16.7725, vertiente: "Sur" },
  { name: "Playa San Juan", lat: 28.1764, lon: -16.8122, vertiente: "Sur" },
  { name: "Puertito de Guimar", lat: 28.3006, lon: -16.3789, vertiente: "Sur" },
  { name: "Puerto de Santiago", lat: 28.2344, lon: -16.8389, vertiente: "Sur" },
  { name: "Punta Prieta", lat: 28.2719, lon: -16.3934, vertiente: "Sur" },
  { name: "Radazul", lat: 28.4065, lon: -16.3223, vertiente: "Sur" },
  { name: "San Miguel de Abona", lat: 28.0264, lon: -16.6178, vertiente: "Sur" },
  { name: "Tabaiba", lat: 28.4025, lon: -16.3263, vertiente: "Sur" },
  { name: "Tajao", lat: 28.1092, lon: -16.4719, vertiente: "Sur" }
];

let mapInstance = null;
let layerGroup = null;

function degToCardinal(deg) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSO", "SO", "OSO", "O", "ONO", "NO", "NNO"];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
}

function makeArrowIcon(bearingDeg, color, label, offsetX, offsetY) {
  const svg = `
    <div style="transform:translate(${offsetX}px,${offsetY}px);text-align:center;">
      <svg width="34" height="34" viewBox="0 0 36 36" style="transform:rotate(${bearingDeg}deg);filter:drop-shadow(0 1px 3px rgba(0,0,0,0.8));">
        <path d="M18 3 L26 23 L18 18 L10 23 Z" fill="${color}" stroke="#0f172a" stroke-width="1.5"/>
      </svg>
      <div style="font-size:10px;font-weight:700;color:${color};text-shadow:0 1px 3px #000;margin-top:-4px;">${label}</div>
    </div>
  `;
  return L.divIcon({ html: svg, className: "", iconSize: [34, 42], iconAnchor: [17, 21] });
}

function updateMap(spot, wavePushDeg, windPushDeg, currGoDeg) {
  if (!mapInstance) {
    mapInstance = L.map("map", { zoomControl: true }).setView([spot.lat, spot.lon], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 18
    }).addTo(mapInstance);
    layerGroup = L.layerGroup().addTo(mapInstance);
  } else {
    mapInstance.setView([spot.lat, spot.lon], 13);
    layerGroup.clearLayers();
  }

  L.circleMarker([spot.lat, spot.lon], {
    radius: 7,
    color: "#ffffff",
    weight: 2,
    fillColor: "#2563eb",
    fillOpacity: 1
  }).addTo(layerGroup).bindPopup(`<b>${spot.name}</b> (${spot.vertiente})`);

  L.marker([spot.lat, spot.lon], { icon: makeArrowIcon(wavePushDeg, "#38bdf8", "OLA", -24, -18) }).addTo(layerGroup);
  L.marker([spot.lat, spot.lon], { icon: makeArrowIcon(windPushDeg, "#f8fafc", "VIENTO", 24, -18) }).addTo(layerGroup);
  L.marker([spot.lat, spot.lon], { icon: makeArrowIcon(currGoDeg, "#10b981", "CORR", 0, 24) }).addTo(layerGroup);
  setTimeout(() => mapInstance.invalidateSize(), 150);
}

function tideSummary(times, heights) {
  if (!heights || heights.length < 4) return "--";
  const rising = heights[1] >= heights[0];
  const nextType = rising ? "pleamar" : "bajamar";
  let nextTime = "";
  for (let i = 1; i < heights.length - 1; i++) {
    if (rising && heights[i] >= heights[i - 1] && heights[i] > heights[i + 1]) {
      nextTime = String(times[i] || "").slice(11, 16);
      break;
    }
    if (!rising && heights[i] <= heights[i - 1] && heights[i] < heights[i + 1]) {
      nextTime = String(times[i] || "").slice(11, 16);
      break;
    }
  }
  const arrow = rising ? "Subiendo 📈" : "Bajando 📉";
  return nextTime ? `${arrow} · Próx. ${nextType} ~${nextTime}` : arrow;
}

async function fetchData(spot) {
  if (!spot) return;
  document.getElementById("loading").classList.remove("hidden");
  document.getElementById("results-section").classList.add("hidden");
  try {
    const mUrl = `https://marine-api.open-meteo.com/v1/marine?latitude=${spot.lat}&longitude=${spot.lon}&current=wave_height,wave_period,wave_direction,ocean_current_velocity,ocean_current_direction,sea_surface_temperature&hourly=sea_level_height_msl&forecast_hours=16&timezone=auto`;
    const wUrl = `https://api.open-meteo.com/v1/forecast?latitude=${spot.lat}&longitude=${spot.lon}&current=temperature_2m,wind_speed_10m,wind_direction_10m&timezone=auto`;
    const [mRes, wRes] = await Promise.all([fetch(mUrl).then((r) => r.json()), fetch(wUrl).then((r) => r.json())]);

    const cm = mRes.current || {};
    const cw = wRes.current || {};
    const waveH = Number(cm.wave_height || 0).toFixed(2);
    const wavePer = Number(cm.wave_period || 0).toFixed(1);
    const waveDir = Number(cm.wave_direction || 0);
    const windSpd = Number(cw.wind_speed_10m || 0).toFixed(1);
    const windDir = Number(cw.wind_direction_10m || 0);
    const currKn = (Number(cm.ocean_current_velocity || 0) * 1.94384).toFixed(2);
    const currDir = Number(cm.ocean_current_direction || 0);
    const sst = cm.sea_surface_temperature != null ? `${Number(cm.sea_surface_temperature).toFixed(1)} °C` : "-- °C";
    const airT = cw.temperature_2m != null ? `Aire: ${Number(cw.temperature_2m).toFixed(1)} °C` : "Aire: --";

    document.getElementById("selected-spot-name").textContent = spot.name;
    document.getElementById("spot-vertiente").textContent = `Vertiente ${spot.vertiente}`;
    document.getElementById("today-wave-height").textContent = `${waveH} m`;
    document.getElementById("today-wave-meta").textContent = `${degToCardinal(waveDir)} (${waveDir}°) · ${wavePer} s`;
    document.getElementById("today-wind-speed").textContent = `${windSpd} km/h`;
    document.getElementById("today-wind-dir").textContent = `${degToCardinal(windDir)} (${windDir}°)`;
    document.getElementById("today-current-speed").textContent = `${currKn} kn`;
    document.getElementById("today-current-dir").textContent = `${degToCardinal(currDir)} (${currDir}°)`;
    document.getElementById("today-water-temp").textContent = sst;
    document.getElementById("today-temp").textContent = airT;
    document.getElementById("today-tide-summary").textContent = tideSummary(mRes.hourly?.time || [], mRes.hourly?.sea_level_height_msl || []);

    document.getElementById("loading").classList.add("hidden");
    document.getElementById("results-section").classList.remove("hidden");

    // Ola y viento en meteo indican de dónde vienen -> +180° es hacia dónde empujan
    updateMap(spot, (waveDir + 180) % 360, (windDir + 180) % 360, currDir);
  } catch (err) {
    document.getElementById("loading").classList.add("hidden");
    alert("No se pudieron cargar los datos de Open-Meteo.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  diveSpots.sort((a, b) => a.name.localeCompare(b.name));
  const select = document.getElementById("dive-spot");
  diveSpots.forEach((s, idx) => {
    const opt = document.createElement("option");
    opt.value = String(idx);
    opt.textContent = `${s.name} (${s.vertiente})`;
    select.appendChild(opt);
  });

  const spotParam = new URLSearchParams(window.location.search).get("spot");
  let initialIdx = 0;
  if (spotParam) {
    const found = diveSpots.findIndex((s) => s.name.toLowerCase() === spotParam.toLowerCase());
    if (found !== -1) initialIdx = found;
  } else {
    const tabaiba = diveSpots.findIndex((s) => s.name === "Tabaiba");
    if (tabaiba !== -1) initialIdx = tabaiba;
  }
  select.value = String(initialIdx);
  fetchData(diveSpots[initialIdx]);

  select.addEventListener("change", (e) => {
    fetchData(diveSpots[Number(e.target.value) || 0]);
  });
});

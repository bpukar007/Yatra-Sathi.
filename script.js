const STORAGE_KEYS = {
  theme: "yatra_theme",
  language: "yatra_lang",
  favorites: "yatra_favorites",
};

const i18n = {
  en: {
    "landing.question": "Are you a Driver or Passenger?",
    "landing.subtext": "Choose your role to continue.",
    "landing.driver": "Driver",
    "landing.passenger": "Passenger",
    "login.driverTitle": "Driver Login",
    "login.passengerTitle": "Passenger Login",
    "login.username": "Username",
    "login.password": "Password",
    "login.loginBtn": "Login",
    "common.backHome": "Back to Home",
    "passenger.routeSearch": "Route Search",
    "passenger.searchLabel": "Origin or destination",
    "passenger.searchPlaceholder": "Search route...",
    "passenger.eta": "Estimated Arrival Time",
    "passenger.stopSelector": "Stop Selector",
    "passenger.boardingStop": "Boarding stop",
    "passenger.alightingStop": "Alighting stop",
    "passenger.saveFavorite": "Save Favorite",
    "passenger.shareRide": "Ride with Friends",
    "passenger.favorites": "Favorites",
    "passenger.map": "Map View",
    "driver.routeToFollow": "Route to Follow",
    "driver.stats": "Driver Stats",
    "driver.totalKm": "Total KM Covered",
    "driver.totalTrips": "Total Trips Done",
    "driver.nextStop": "Next Stop",
    "driver.tripControls": "Trip Controls",
    "driver.startTrip": "Start Trip",
    "driver.haltTrip": "Halt Trip",
    "driver.endTrip": "End Trip",
    "driver.sos": "SOS Emergency",
    "driver.locationAccess": "Enable Live Location",
    "driver.routeNotifications": "Route Notifications",
    "driver.map": "Map View",
  },
  ne: {
    "landing.question": "तपाईं चालक हो कि यात्रु?",
    "landing.subtext": "अगाडि बढ्न आफ्नो भूमिका छान्नुहोस्।",
    "landing.driver": "चालक",
    "landing.passenger": "यात्रु",
    "login.driverTitle": "चालक लगइन",
    "login.passengerTitle": "यात्रु लगइन",
    "login.username": "प्रयोगकर्ता नाम",
    "login.password": "पासवर्ड",
    "login.loginBtn": "लगइन",
    "common.backHome": "होममा फर्कनुहोस्",
    "passenger.routeSearch": "रुट खोजी",
    "passenger.searchLabel": "सुरु वा गन्तव्य",
    "passenger.searchPlaceholder": "रुट खोज्नुहोस्...",
    "passenger.eta": "अनुमानित आगमन समय",
    "passenger.stopSelector": "स्टप चयन",
    "passenger.boardingStop": "चढ्ने स्टप",
    "passenger.alightingStop": "ओर्लने स्टप",
    "passenger.saveFavorite": "मनपर्ने सेभ गर्नुहोस्",
    "passenger.shareRide": "साथीहरूसँग राइड शेयर",
    "passenger.favorites": "मनपर्नेहरू",
    "passenger.map": "नक्सा दृश्य",
    "driver.routeToFollow": "पछ्याउने रुट",
    "driver.stats": "चालक तथ्यांक",
    "driver.totalKm": "कुल किलोमिटर",
    "driver.totalTrips": "कुल यात्रा",
    "driver.nextStop": "अर्को स्टप",
    "driver.tripControls": "यात्रा नियन्त्रण",
    "driver.startTrip": "यात्रा सुरु",
    "driver.haltTrip": "यात्रा रोक्नुहोस्",
    "driver.endTrip": "यात्रा अन्त्य",
    "driver.sos": "SOS आपतकालीन",
    "driver.locationAccess": "लाइभ लोकेसन सक्षम",
    "driver.routeNotifications": "रुट सूचना",
    "driver.map": "नक्सा दृश्य",
  },
  hi: {
    "landing.question": "क्या आप ड्राइवर हैं या यात्री?",
    "landing.subtext": "आगे बढ़ने के लिए अपनी भूमिका चुनें।",
    "landing.driver": "ड्राइवर",
    "landing.passenger": "यात्री",
    "login.driverTitle": "ड्राइवर लॉगिन",
    "login.passengerTitle": "यात्री लॉगिन",
    "login.username": "यूज़रनेम",
    "login.password": "पासवर्ड",
    "login.loginBtn": "लॉगिन",
    "common.backHome": "होम पर वापस जाएं",
  },
  bn: {
    "landing.question": "আপনি কি ড্রাইভার নাকি যাত্রী?",
    "landing.subtext": "চালিয়ে যেতে আপনার ভূমিকা বেছে নিন।",
    "landing.driver": "ড্রাইভার",
    "landing.passenger": "যাত্রী",
    "login.driverTitle": "ড্রাইভার লগইন",
    "login.passengerTitle": "যাত্রী লগইন",
    "login.username": "ইউজারনেম",
    "login.password": "পাসওয়ার্ড",
    "login.loginBtn": "লগইন",
    "common.backHome": "হোমে ফিরুন",
  },
  ta: {
    "landing.question": "நீங்கள் ஓட்டுநரா அல்லது பயணியா?",
    "landing.subtext": "தொடர உங்கள் பங்கு தேர்வு செய்யவும்.",
    "landing.driver": "ஓட்டுநர்",
    "landing.passenger": "பயணி",
    "login.driverTitle": "ஓட்டுநர் உள்நுழைவு",
    "login.passengerTitle": "பயணி உள்நுழைவு",
    "login.username": "பயனர் பெயர்",
    "login.password": "கடவுச்சொல்",
    "login.loginBtn": "உள்நுழைவு",
    "common.backHome": "முகப்பிற்கு திரும்பவும்",
  },
  ur: {
    "landing.question": "کیا آپ ڈرائیور ہیں یا مسافر؟",
    "landing.subtext": "جاری رکھنے کے لیے اپنا کردار منتخب کریں۔",
    "landing.driver": "ڈرائیور",
    "landing.passenger": "مسافر",
    "login.driverTitle": "ڈرائیور لاگ ان",
    "login.passengerTitle": "مسافر لاگ ان",
    "login.username": "صارف نام",
    "login.password": "پاس ورڈ",
    "login.loginBtn": "لاگ ان",
    "common.backHome": "ہوم پر واپس جائیں",
  },
};

function t(key, lang) {
  return i18n[lang]?.[key] || i18n.en[key] || key;
}

function initTheme() {
  const btn = document.getElementById("theme-toggle");
  const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
  document.body.classList.toggle("dark", saved === "dark");
  if (btn) btn.textContent = saved === "dark" ? "☀️" : "🌙";
  btn?.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    localStorage.setItem(STORAGE_KEYS.theme, isDark ? "dark" : "light");
    btn.textContent = isDark ? "☀️" : "🌙";
  });
}

function applyTranslations(lang) {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n, lang);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder, lang);
  });
}

function initLanguage() {
  const select = document.getElementById("language-switcher");
  if (!select) return "en";
  const saved = localStorage.getItem(STORAGE_KEYS.language) || "ne";
  select.value = saved;
  applyTranslations(saved);
  select.addEventListener("change", (e) => {
    const lang = e.target.value;
    localStorage.setItem(STORAGE_KEYS.language, lang);
    applyTranslations(lang);
  });
  return saved;
}

function interpolateOnLine(line, progress) {
  const p = Math.max(0, Math.min(0.999, progress));
  const idx = Math.floor(p * (line.length - 1));
  const local = p * (line.length - 1) - idx;
  const a = line[idx];
  const b = line[idx + 1];
  return [a[0] + (b[0] - a[0]) * local, a[1] + (b[1] - a[1]) * local];
}

function initLanding() {
  const splash = document.getElementById("splash-screen");
  setTimeout(() => splash?.classList.add("hide"), 3500);
}

function initLoginForms() {
  const driverForm = document.getElementById("driver-login-form");
  const passengerForm = document.getElementById("passenger-login-form");
  driverForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    window.location.href = "driver-dashboard.html";
  });
  passengerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    window.location.href = "passenger-dashboard.html";
  });
}

function initPassengerDashboard(lang) {
  if (!window.L) return;
  const map = L.map("passenger-map").setView([27.7049, 85.3222], 12);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);

  const routes = MOCK_DATA.routes.map((r) => ({ ...r }));
  let selectedRoute = routes[0];
  const resultsEl = document.getElementById("route-results");
  const etaList = document.getElementById("eta-list");
  const queryInput = document.getElementById("route-search");
  const boardSelect = document.getElementById("boarding-stop");
  const alightSelect = document.getElementById("alighting-stop");
  const notifBox = document.getElementById("notif-box");
  const favoritesList = document.getElementById("favorites-list");
  const shareOutput = document.getElementById("share-output");

  let routeLine;
  let markers = [];

  function renderFavorites() {
    const favs = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]");
    favoritesList.innerHTML = "";
    favs.forEach((id) => {
      const route = routes.find((r) => r.id === id);
      if (!route) return;
      const li = document.createElement("li");
      li.innerHTML = `<span>${route.name}</span><span class="chip">${route.origin} → ${route.destination}</span>`;
      favoritesList.appendChild(li);
    });
  }

  function updateStops(route) {
    const options = route.stops
      .map((s) => `<option value="${s.name}">${s.name}</option>`)
      .join("");
    boardSelect.innerHTML = options;
    alightSelect.innerHTML = options;
  }

  function updateNotifications(route) {
    const now = new Date();
    const lines = MOCK_DATA.officesAndSchools.map((item) => {
      const target = new Date();
      target.setHours(item.targetHour, item.targetMinute, 0, 0);
      const minsLeft = Math.max(0, Math.round((target - now) / 60000));
      const leaveNow = route.etaMins >= minsLeft - 5;
      return `${item.label}: ${leaveNow ? "Leave now!" : "You have some buffer time."}`;
    });
    notifBox.textContent = lines.join(" | ");
  }

  function renderETA(route) {
    etaList.innerHTML = "";
    route.buses.forEach((bus) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${bus.id}</span><span class="chip">${route.etaMins} min</span>`;
      etaList.appendChild(li);
    });
    updateNotifications(route);
  }

  function drawMap(route) {
    markers.forEach((m) => map.removeLayer(m));
    markers = [];
    if (routeLine) map.removeLayer(routeLine);
    routeLine = L.polyline(route.polyline, { color: "#003893", weight: 5 }).addTo(map);
    map.fitBounds(routeLine.getBounds(), { padding: [20, 20] });

    route.stops.forEach((stop) => {
      const stopMarker = L.marker(stop.coord).addTo(map);
      stopMarker.bindPopup(stop.name);
      markers.push(stopMarker);
    });

    route.buses.forEach((bus) => {
      const marker = L.circleMarker(interpolateOnLine(route.polyline, bus.progress), {
        radius: 8,
        color: "#dc143c",
        fillOpacity: 0.85,
      }).addTo(map);
      marker.bindPopup(bus.id);
      bus._marker = marker;
    });
  }

  function renderRoutes(filtered) {
    resultsEl.innerHTML = "";
    filtered.forEach((route) => {
      const li = document.createElement("li");
      li.innerHTML = `<button class="btn btn-outline" style="width:100%">${route.name}</button>`;
      li.querySelector("button").addEventListener("click", () => {
        selectedRoute = route;
        updateStops(route);
        renderETA(route);
        drawMap(route);
      });
      resultsEl.appendChild(li);
    });
  }

  queryInput?.addEventListener("input", (e) => {
    const q = e.target.value.trim().toLowerCase();
    const filtered = routes.filter((r) => {
      return r.origin.toLowerCase().includes(q) || r.destination.toLowerCase().includes(q);
    });
    renderRoutes(filtered.length ? filtered : routes);
  });

  document.getElementById("save-favorite")?.addEventListener("click", () => {
    const favs = new Set(JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || "[]"));
    favs.add(selectedRoute.id);
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify([...favs]));
    renderFavorites();
  });

  document.getElementById("share-ride")?.addEventListener("click", () => {
    const token = Math.random().toString(36).slice(2, 9);
    const url = `${window.location.origin}${window.location.pathname}?route=${selectedRoute.id}&bus=${selectedRoute.buses[0].id}&token=${token}`;
    shareOutput.textContent = `Shareable Link: ${url}`;
  });

  setInterval(() => {
    routes.forEach((route) => {
      route.etaMins = Math.max(3, route.etaMins + (Math.random() > 0.5 ? 1 : -1));
      route.buses.forEach((bus) => {
        bus.progress = (bus.progress + 0.04) % 1;
        if (bus._marker) {
          bus._marker.setLatLng(interpolateOnLine(route.polyline, bus.progress));
        }
      });
    });
    renderETA(selectedRoute);
  }, 10000);

  renderRoutes(routes);
  renderFavorites();
  updateStops(selectedRoute);
  renderETA(selectedRoute);
  drawMap(selectedRoute);
  applyTranslations(lang);
}

function initDriverDashboard() {
  if (!window.L) return;
  const driver = MOCK_DATA.driver;
  const route = MOCK_DATA.routes.find((r) => r.id === driver.assignedRouteId) || MOCK_DATA.routes[0];
  const routeStops = document.getElementById("driver-route-stops");
  const routeName = document.getElementById("driver-route-name");
  const kmEl = document.getElementById("km-covered");
  const tripsEl = document.getElementById("trips-done");
  const nextStopEl = document.getElementById("next-stop");
  const routeNotif = document.getElementById("route-notifications");
  const statusEl = document.getElementById("driver-status");

  let tripState = "idle";
  let nextIdx = 0;

  routeName.textContent = `${route.name} (${driver.name})`;
  kmEl.textContent = driver.totalKm.toFixed(1);
  tripsEl.textContent = driver.totalTrips;
  nextStopEl.textContent = route.stops[0].name;
  route.stops.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s.name;
    routeStops.appendChild(li);
  });

  const map = L.map("driver-map").setView(route.polyline[0], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
  }).addTo(map);
  const routeLine = L.polyline(route.polyline, { color: "#003893", weight: 6 }).addTo(map);
  map.fitBounds(routeLine.getBounds(), { padding: [20, 20] });
  const currentMarker = L.circleMarker(route.polyline[0], {
    radius: 9,
    color: "#dc143c",
    fillOpacity: 0.9,
  }).addTo(map);

  function renderRouteNotifications() {
    routeNotif.innerHTML = "";
    route.stops.forEach((stop) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${stop.name}</span><span class="chip">↑${stop.board} ↓${stop.alight}</span>`;
      routeNotif.appendChild(li);
    });
  }

  function setStatus(msg) {
    statusEl.textContent = msg;
  }

  document.getElementById("start-trip")?.addEventListener("click", () => {
    tripState = "running";
    setStatus("Trip started successfully.");
  });

  document.getElementById("halt-trip")?.addEventListener("click", () => {
    tripState = "halted";
    setStatus("Trip halted temporarily.");
  });

  document.getElementById("end-trip")?.addEventListener("click", () => {
    if (tripState === "running" || tripState === "halted") {
      tripState = "ended";
      driver.totalTrips += 1;
      tripsEl.textContent = driver.totalTrips;
      setStatus("Trip ended. Great work!");
    }
  });

  document.getElementById("sos-btn")?.addEventListener("click", () => {
    alert("SOS sent to control room (mock). Stay calm and follow safety protocol.");
  });

  document.getElementById("loc-permission")?.addEventListener("click", () => {
    if (!navigator.geolocation) {
      setStatus("Geolocation not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const live = [pos.coords.latitude, pos.coords.longitude];
        currentMarker.setLatLng(live);
        map.panTo(live);
        setStatus("Live location enabled.");
      },
      () => setStatus("Location permission denied.")
    );
  });

  setInterval(() => {
    if (tripState === "running") {
      driver.totalKm += 0.8;
      kmEl.textContent = driver.totalKm.toFixed(1);
      nextIdx = (nextIdx + 1) % route.stops.length;
      nextStopEl.textContent = route.stops[nextIdx].name;
      currentMarker.setLatLng(interpolateOnLine(route.polyline, nextIdx / route.stops.length));
    }
  }, 10000);

  renderRouteNotifications();
  setStatus("Ready for next trip.");
}

document.addEventListener("DOMContentLoaded", () => {
  const lang = initLanguage();
  initTheme();
  initLanding();
  initLoginForms();

  const page = document.body.dataset.page;
  if (page === "passenger-dashboard") initPassengerDashboard(lang);
  if (page === "driver-dashboard") initDriverDashboard();
});

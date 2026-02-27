const API = "http://192.168.240.188:5000";

let map = L.map('map').setView([-4.2634, 15.2429], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);

let currentLat = null;
let currentLng = null;

// MENU
document.getElementById("hamburger").onclick = () => {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.left = sidebar.style.left === "0px" ? "-200px" : "0px";
};

// GEOLOCALISATION
document.getElementById("locateBtn").addEventListener("click", () => {

  if (!navigator.geolocation) {
    alert("GPS non supporté");
    return;
  }

  navigator.geolocation.getCurrentPosition(pos => {

    currentLat = pos.coords.latitude;
    currentLng = pos.coords.longitude;

    document.getElementById("location").value =
      currentLat.toFixed(6) + ", " + currentLng.toFixed(6);

    L.marker([currentLat, currentLng])
      .addTo(map)
      .bindPopup("Votre position")
      .openPopup();

    map.setView([currentLat, currentLng], 15);

  }, () => {
    alert("Active la localisation du téléphone");
  }, { enableHighAccuracy: true });

});

// ENVOI DONNÉES
document.getElementById("reportForm").addEventListener("submit", async e => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("location", location.value);
  formData.append("description", description.value);
  formData.append("wasteType", wasteType.value);
  formData.append("lat", currentLat);
  formData.append("lng", currentLng);
  formData.append("photo", photo.files[0]);

  await fetch(API + "/report", {
    method: "POST",
    body: formData
  });

  alert("Signalement envoyé !");
});

const translations = {
  fr: {
    title: "eKollect Congo",
    subtitle: "Pour une ville propre et responsable",
    locate: "📍 Utilisez ma position",
    location: "Lieu",
    description: "Description",
    report: "Signaler",
    stats: "📊 Statistiques",
    centre: "Centre",
    north: "Nord",
    south: "Sud",
    plastics: "Plastiques",
    household: "Ordures ménagères",
    electronic: "Déchets électroniques"
  },

  ln: {
    title: "eKollect Congo",
    subtitle: "Tosala mboka peto",
    locate: "📍 Salela esika nazali",
    location: "Esika",
    description: "Ndimbola",
    report: "Tinda",
    stats: "📊 Mitango",
    centre: "Katí",
    north: "Nɔrdi",
    south: "Sudi",
    plastics: "Plastiki",
    household: "Bosoto ya ndako",
    electronic: "Ba appareil ya eleketriki"
  },

  ktu: {
    title: "eKollect Congo",
    subtitle: "Tobongisa bwala na beto",
    locate: "📍 Sadila kisika kele",
    location: "Kisika",
    description: "Ndimbola",
    report: "Tinda",
    stats: "📊 Mitangu",
    centre: "Centre",
    north: "Nord",
    south: "Sud",
    plastics: "Plastiki",
    household: "Bima ya ndaku",
    electronic: "Bima ya elektroni"
  }
};

function changeLanguage() {
  const lang = document.getElementById("languageSwitcher").value;
  const t = translations[lang];

  document.getElementById("appTitle").innerText = t.title;
  document.getElementById("appSubtitle").innerText = t.subtitle;
  document.getElementById("btnLocation").innerText = t.locate;
  document.getElementById("location").placeholder = t.location;
  document.getElementById("description").placeholder = t.description;
  document.getElementById("submitBtn").innerText = t.report;
  document.getElementById("statsTitle").innerText = t.stats;

  document.getElementById("sec1").innerText = t.centre;
  document.getElementById("sec2").innerText = t.north;
  document.getElementById("sec3").innerText = t.south;

  document.getElementById("w1").innerText = t.plastics;
  document.getElementById("w2").innerText = t.household;
  document.getElementById("w3").innerText = t.electronic;
}
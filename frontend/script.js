// 🌍 Initialize Map
let map = L.map('map').setView([10, 80], 5);

// 🗺️ Map Layers
let darkLayer = L.tileLayer(
    'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
);

let lightLayer = L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
);

// Default map
darkLayer.addTo(map);

let markers = [];
let chart;

// 🎨 Theme Switch
function changeTheme() {
    let theme = document.getElementById("themeSelect").value;
    document.body.classList.remove("dark", "light", "ocean");
    document.body.classList.add(theme);
}

// 🗺️ Map Mode Switch (FIXED)
function changeMap() {
    let mode = document.getElementById("mapMode").value;

    // remove only base layers
    if (map.hasLayer(darkLayer)) map.removeLayer(darkLayer);
    if (map.hasLayer(lightLayer)) map.removeLayer(lightLayer);

    if (mode === "light") {
        lightLayer.addTo(map);
    } else {
        darkLayer.addTo(map);
    }
}

document.getElementById("alertList").innerHTML = "🚀 Loading data...";

// 🚀 FETCH DATA FROM BACKEND
function generateData() {

    // show loading
    document.getElementById("alertList").innerHTML = "Loading...";

    fetch("http://127.0.0.1:5000/data")
    .then(res => res.json())
    .then(data => {

        // Clear markers
        markers.forEach(m => map.removeLayer(m));
        markers = [];

        document.getElementById("alertList").innerHTML = "";

        let alertCount = 0;
        let highRisk = 0;

        let riskData = { low: 0, medium: 0, high: 0 };

        data.forEach(ship => {

            let color = "green";

            if (ship.risk >= 4) {
                color = "red";
                highRisk++;
                riskData.high++;
                addAlert(`🔴 ${ship.id} → HIGH RISK`);
            }
            else if (ship.risk >= 2) {
                color = "orange";
                riskData.medium++;
                addAlert(`🟡 ${ship.id} → MEDIUM RISK`);
            }
            else {
                riskData.low++;
            }

            let marker = L.circleMarker([ship.lat, ship.lon], {
                color: color,
                radius: 6,
                fill: true
            }).addTo(map);

            marker.bindPopup(`${ship.id}<br>Risk: ${ship.risk}`);

            markers.push(marker);
            alertCount++;
        });

        // Update dashboard
        document.getElementById("shipCount").innerText = data.length;
        document.getElementById("alertCount").innerText = alertCount;
        document.getElementById("riskCount").innerText = highRisk;

        updateChart(riskData);
    })
    .catch(err => {
        console.error(err);
        document.getElementById("alertList").innerHTML = "⚠️ Backend not running!";
    });
}

// 🚨 ALERT LIST
function addAlert(text) {
    let li = document.createElement("li");
    li.textContent = text;
    document.getElementById("alertList").appendChild(li);
}

// 📊 CHART
function updateChart(data) {

    if (chart) chart.destroy();

    chart = new Chart(document.getElementById("chart"), {
        type: 'doughnut',
        data: {
            labels: ["Low Risk", "Medium Risk", "High Risk"],
            datasets: [{
                data: [data.low, data.medium, data.high],
                backgroundColor: ["green", "orange", "red"]
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            }
        }
    });
}

// ⏱️ AUTO REFRESH
function autoRefresh() {
    setInterval(() => {
        generateData();
    }, 3000);
}

// 🚀 AUTO LOAD ON PAGE START
window.onload = function() {
    generateData();
};
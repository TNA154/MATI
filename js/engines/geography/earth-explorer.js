
// ==============================
// MATI EARTH EXPLORER
// ==============================

// Check map container and Leaflet availability
const mapElement = document.getElementById("earth-map");

if (mapElement && typeof L !== "undefined") {

    // Initialize map over Bangladesh
    const earthMap = L.map("earth-map").setView([23.685, 90.3563], 7);

    // OpenStreetMap base layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(earthMap);

    // Position attribution
    earthMap.attributionControl.setPosition("topright");

    // Metric scale
    L.control.scale({
        metric: true,
        imperial: false
    }).addTo(earthMap);

    // Coordinate display
    const coordinateDisplay = L.control({
        position: "bottomright"
    });

    coordinateDisplay.onAdd = function () {
        this.container = L.DomUtil.create("div", "coordinate-display");
        this.container.innerHTML = "Lat: -- | Lon: --";
        return this.container;
    };

    coordinateDisplay.addTo(earthMap);

    // Update coordinates when mouse moves
    earthMap.on("mousemove", function (event) {
        const lat = event.latlng.lat.toFixed(5);
        const lon = event.latlng.lng.toFixed(5);

        coordinateDisplay.getContainer().innerHTML =
            `Lat: ${lat} | Lon: ${lon}`;
    });

// ==============================
// AEZ 1 — CANDIDATE GEOJSON LAYER
// ==============================

fetch("../data/bangladesh/aez/candidates/aez_1_old_himalayan_piedmont_candidate.geojson")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load AEZ GeoJSON file.");
        }

        return response.json();
    })
    .then(data => {

        const aez1Layer = L.geoJSON(data, {
            style: {
                color: "#b34b32",
                weight: 2,
                fillColor: "#e8a18b",
                fillOpacity: 0.25
            }
        }).addTo(earthMap);

        console.log("AEZ 1 candidate layer loaded:", data.features.length, "features");

    })
    .catch(error => {
        console.error("AEZ 1 loading error:", error);
    });

    // Store the currently selected map marker
    let selectedMarker = null;
    // Update information panel when map is clicked
    earthMap.on("click", function (event) {
        // Remove the previous marker
        if (selectedMarker) {
            earthMap.removeLayer(selectedMarker);
        }

        // Add a marker at the newly selected location
        selectedMarker = L.marker(event.latlng).addTo(earthMap);
        const lat = event.latlng.lat.toFixed(5);
        const lon = event.latlng.lng.toFixed(5);

        const infoContent = document.querySelector(".earth-info-content");

        if (infoContent) {
            infoContent.innerHTML = `
                <h3>Selected Location</h3>
                <p><strong>Latitude:</strong> ${lat}°</p>
                <p><strong>Longitude:</strong> ${lon}°</p>
            `;
        }

    });

}

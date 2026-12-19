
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
let aez1Layer = null;

    fetch("../data/bangladesh/aez/candidates/aez_1_old_himalayan_piedmont_candidate.geojson")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load AEZ 1 GeoJSON file.");
            }

            return response.json();
        })
        .then(data => {

          aez1Layer = L.geoJSON(data, {
    style: {
        color: "#553477",
        weight: 0,
        fillColor: "#8E6BBE",
        fillOpacity: 0.40
    }
}).addTo(earthMap);

            console.log(
                "AEZ 1 candidate layer loaded:",
                data.features.length,
                "features"
            );

        })
        .catch(error => {
            console.error("AEZ 1 loading error:", error);
        });

    // ==============================
    // AEZ 2–30 — PARENT AEZ LAYER
    // ==============================

    // Keep the layer accessible to the map-click handler
    let parentAezLayer = null;

    fetch("../data/bangladesh/aez/processed/aez_2_to_30_parent_dissolved_candidate.geojson")
        .then(response => {
            if (!response.ok) {
                throw new Error("Could not load the 29-AEZ GeoJSON file.");
            }

            return response.json();
        })
        .then(data => {

            // Generate a consistent colour for each parent AEZ
            function getAEZColour(name) {
                let hash = 0;

                for (let i = 0; i < name.length; i++) {
                    hash = name.charCodeAt(i) + ((hash << 5) - hash);
                }

                const hue = Math.abs(hash) % 360;

                return `hsl(${hue}, 65%, 55%)`;
            }

            parentAezLayer = L.geoJSON(data, {

                style: function (feature) {
                    const name = feature.properties.REGNM;

                    return {
                        color: "#303030",
                        weight: 1,
                        fillColor: getAEZColour(name),
                        fillOpacity: 0.45
                    };
                }

            }).addTo(earthMap);

            // Add visibility toggle
            L.control.layers(
                null,
                {
                    "Parent AEZs (2–30)": parentAezLayer
                },
                {
                    collapsed: false
                }
            ).addTo(earthMap);

            console.log(
                "Parent AEZ layer loaded:",
                data.features.length,
                "features"
            );

        })
        .catch(error => {
            console.error("Parent AEZ loading error:", error);
        });

    // ==============================
    // LOCATION SELECTION AND AEZ IDENTIFICATION
    // ==============================

    let selectedMarker = null;

    earthMap.on("click", function (event) {

        // Remove previous marker
        if (selectedMarker) {
            earthMap.removeLayer(selectedMarker);
        }

        // Add marker at selected location
        selectedMarker = L.marker(event.latlng).addTo(earthMap);

        const lat = event.latlng.lat.toFixed(5);
        const lon = event.latlng.lng.toFixed(5);

        const infoContent = document.querySelector(".earth-info-content");

    // Find the AEZ containing the clicked point
let selectedAEZ = null;

if (typeof turf !== "undefined") {

    const point = turf.point([
        event.latlng.lng,
        event.latlng.lat
    ]);

    // Check AEZ 1 first
    if (aez1Layer) {

        aez1Layer.eachLayer(function (layer) {

            const polygon = layer.toGeoJSON();

            if (turf.booleanPointInPolygon(point, polygon)) {
                selectedAEZ = layer.feature.properties;
            }

        });

    }

    // If not found, check AEZ 2–30
    if (!selectedAEZ && parentAezLayer) {

        parentAezLayer.eachLayer(function (layer) {

            const polygon = layer.toGeoJSON();

            if (turf.booleanPointInPolygon(point, polygon)) {
                selectedAEZ = layer.feature.properties;
            }

        });

    }

}

        // Update information panel
        if (infoContent) {

            if (selectedAEZ) {

              let aezNumber;

if (selectedAEZ.REGNM === "Old Himalayan Piedmont Plain") {
    aezNumber = "1";
} else {
    const subregion = String(selectedAEZ.SUBREG || "").trim();
    const match = subregion.match(/^(\d+)/);
    aezNumber = match ? match[1] : "Unknown";
}
                
                infoContent.innerHTML = `
                    <h3>Selected Location</h3>
                    <h2>AEZ ${aezNumber}</h2>
                    <p><strong>Name:</strong> ${selectedAEZ.REGNM}</p>
                    <p><strong>Latitude:</strong> ${lat}°</p>
                    <p><strong>Longitude:</strong> ${lon}°</p>
                `;

            } else {

                infoContent.innerHTML = `
                    <h3>Selected Location</h3>
                    <p><strong>AEZ:</strong> Not identified in the available AEZ 2–30 layer.</p>
                    <p><strong>Latitude:</strong> ${lat}°</p>
                    <p><strong>Longitude:</strong> ${lon}°</p>
                `;

            }

        }

        // Report missing Turf.js if necessary
        if (typeof turf === "undefined") {
            console.error("Turf.js is not loaded. AEZ identification is unavailable.");
        }

    });

}


// =========================
// MATI SOIL pH EXPLORER
// =========================

// Get HTML elements
const phSlider = document.getElementById("ph-slider");
const phValue = document.getElementById("ph-value");
const phStatus = document.getElementById("ph-status");
const phDescription = document.getElementById("ph-description");
const phMarker = document.getElementById("ph-marker");
// Update the pH information
function updatePH() {

    // Read the slider value
    const ph = Number(phSlider.value);
    // Calculate marker position on the pH scale
const position = ((ph - 3) / 7) * 100;

// Keep the marker inside the scale
const safePosition = Math.max(1.5, Math.min(98.5, position));

// Move the marker
phMarker.style.left = safePosition + "%";

    // Display the numerical value
    phValue.textContent = ph.toFixed(1);

    // Determine soil pH classification
    if (ph < 4.5) {

        phStatus.textContent = "Very strongly acidic";
        phDescription.textContent =
            "Strong acidity may cause aluminium and manganese toxicity and reduce the availability of some nutrients.";

    } else if (ph < 5.5) {

        phStatus.textContent = "Strongly acidic";
        phDescription.textContent =
            "Strongly acidic soils may restrict the availability of phosphorus and several essential plant nutrients.";

    } else if (ph < 6.5) {

        phStatus.textContent = "Moderately acidic";
        phDescription.textContent =
            "Many crops grow well in this range, although nutrient availability and crop tolerance vary.";

    } else if (ph <= 7.3) {

        phStatus.textContent = "Near neutral";
        phDescription.textContent =
            "Many essential plant nutrients are reasonably available in this range.";

    } else if (ph <= 8.5) {

        phStatus.textContent = "Alkaline";
        phDescription.textContent =
            "High pH can reduce the availability of micronutrients such as iron, zinc and manganese.";

    } else {

        phStatus.textContent = "Strongly alkaline";
        phDescription.textContent =
            "Strong alkalinity can cause serious nutrient availability problems. Sodicity should also be investigated.";

    }

}

// Listen for slider changes
phSlider.addEventListener("input", updatePH);

// Set the initial information
updatePH();


// ===============================
// MATI CROP pH SUITABILITY EXPLORER
// ===============================

// Crop database: general optimum soil pH ranges
const cropDatabase = {

    rice: {
        name: "Rice",
        minPH: 4.0,
        maxPH: 6.0
    },

    maize: {
        name: "Maize",
        minPH: 6.0,
        maxPH: 7.5
    },

    wheat: {
        name: "Wheat",
        minPH: 6.0,
        maxPH: 7.5
    },

    mustard: {
        name: "Mustard",
        minPH: 5.5,
        maxPH: 7.0
    },

    groundnut: {
        name: "Groundnut",
        minPH: 5.3,
        maxPH: 6.5
    },

    potato: {
        name: "Potato",
        minPH: 5.0,
        maxPH: 5.5
    },

    tomato: {
        name: "Tomato",
        minPH: 5.0,
        maxPH: 6.0
    },

    jute: {
        name: "Jute",
        minPH: 5.8,
        maxPH: 6.4
    }

};

// Get crop explorer HTML elements
const cropSelect = document.getElementById("crop-select");
const cropPHRange = document.getElementById("crop-ph-range");
const cropStatus = document.getElementById("crop-status");
const cropDescription = document.getElementById("crop-description");
// Crop pH visual elements
const cropOptimumRange = document.getElementById("crop-optimum-range");
const cropPHMarker = document.getElementById("crop-ph-marker");

// Compare selected soil pH with crop requirements
function updateCropSuitability() {

    const selectedCrop = cropDatabase[cropSelect.value];
    const soilPH = Number(phSlider.value);

    // Display the crop's preferred pH range
    cropPHRange.textContent =
        selectedCrop.minPH.toFixed(1) +
        " – " +
        selectedCrop.maxPH.toFixed(1);

        // Calculate preferred pH range position
const scaleMin = 3;
const scaleMax = 10;

const rangeStart =
    ((selectedCrop.minPH - scaleMin) /
    (scaleMax - scaleMin)) * 100;

const rangeWidth =
    ((selectedCrop.maxPH - selectedCrop.minPH) /
    (scaleMax - scaleMin)) * 100;

// Position the crop's preferred range
cropOptimumRange.style.left = rangeStart + "%";
cropOptimumRange.style.width = rangeWidth + "%";

// Calculate selected soil pH position
const markerPosition =
    ((soilPH - scaleMin) /
    (scaleMax - scaleMin)) * 100;

// Keep the marker within the scale boundaries
const safeMarkerPosition =
    Math.max(1.5, Math.min(98.5, markerPosition));

// Move the marker
cropPHMarker.style.left = safeMarkerPosition + "%";

    // Compare soil pH with the crop's preferred range
    if (soilPH < selectedCrop.minPH) {

        cropStatus.textContent = "Below preferred range";

        cropDescription.textContent =
            "The selected soil pH is below the general preferred range for " +
            selectedCrop.name +
            ". Soil acidity may limit nutrient availability or cause toxicity, depending on soil conditions.";

    } else if (soilPH > selectedCrop.maxPH) {

        cropStatus.textContent = "Above preferred range";

        cropDescription.textContent =
            "The selected soil pH is above the general preferred range for " +
            selectedCrop.name +
            ". Some essential nutrients may become less available.";

    } else {

        cropStatus.textContent = "Within preferred range";

        cropDescription.textContent =
            "The selected soil pH falls within the general preferred range for " +
            selectedCrop.name +
            ". Other soil and environmental conditions must also be evaluated.";

    }

}

// Update when the crop selection changes
cropSelect.addEventListener("change", updateCropSuitability);

// Update when the soil pH slider changes
phSlider.addEventListener("input", updateCropSuitability);

// Display the initial result
updateCropSuitability();

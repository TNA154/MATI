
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


// MATI CROP DISCOVERY FILTERS

const filterButtons = document.querySelectorAll(".filter-btn");
const discoveryCards = document.querySelectorAll(".discovery-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedCategory = button.dataset.category;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show or hide crop cards
        discoveryCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// MATI CROP PROFILE INTERACTION

const cropProfile = document.getElementById("cropProfile");
const closeProfile = document.getElementById("closeProfile");

const profileName = document.getElementById("profileName");
const profileScientific = document.getElementById("profileScientific");
const profileDescription = document.getElementById("profileDescription");
const profileStatus = document.getElementById("profileStatus");


const cropProfiles = {

    "Rice": {
        scientific: "Oryza sativa L.",
        description: "A major cereal crop and staple food in Bangladesh. Its performance depends on variety, water regime, soil conditions and crop management.",
        status: "Established"
    },

    "Dragon Fruit": {
        scientific: "Selenicereus undatus",
        description: "A tropical climbing cactus cultivated for its edible fruit. Investigating soil drainage, water availability, temperature and production economics is important for successful cultivation.",
        status: "Established"
    },

    "Quinoa": {
        scientific: "Chenopodium quinoa Willd.",
        description: "A salt-tolerant pseudocereal originating in the Andean region. Its adaptation, grain production and economic feasibility under Bangladesh conditions require further investigation.",
        status: "Experimental"
    },

    "Broccoli": {
        scientific: "Brassica oleracea var. italica",
        description: "A cool-season vegetable crop. Temperature, soil fertility, irrigation and planting season strongly influence its growth and head development.",
        status: "Established"
    },
        "Blueberry": {
        scientific: "Vaccinium corymbosum",
        description: "A fruit crop that generally requires strongly acidic, well-drained soil. Its adaptation to Bangladesh conditions needs investigation, particularly regarding soil pH, temperature and water management.",
        status: "Exploratory"
    },

    "Saffron": {
        scientific: "Crocus sativus L.",
        description: "A high-value spice crop that develops from a corm. Its cultivation requires suitable temperature, seasonal conditions and well-drained soil. Its feasibility under Bangladesh conditions remains to be investigated.",
        status: "Exploratory"
    }

};


const discoverButtons = document.querySelectorAll(".discover-btn");

discoverButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".discovery-card");
        const cropName = card.querySelector("h3").textContent;
console.log("Selected crop:", cropName);
console.log("Available profile:", cropProfiles[cropName]);
        const crop = cropProfiles[cropName];

        if (!crop) {
            return;
        }

        profileName.textContent = cropName;
        profileScientific.textContent = crop.scientific;
        profileDescription.textContent = crop.description;
        profileStatus.textContent = crop.status;

        cropProfile.style.display = "flex";

    });

});

// Close using the X button

closeProfile.addEventListener("click", () => {
    cropProfile.style.display = "none";
});

// Close by clicking outside the panel

cropProfile.addEventListener("click", event => {

    if (event.target === cropProfile) {
        cropProfile.style.display = "none";
    }

});

// Close using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        cropProfile.style.display = "none";
    }

});

// MATI MOBILE NAVIGATION

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    navToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a link

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
        navToggle.textContent = "☰";
    });
});

// =========================
// MATI SOIL WATER BALANCE
// =========================

// Get input elements

const rainfallInput = document.getElementById("rainfall");
const irrigationInput = document.getElementById("irrigation");
const etInput = document.getElementById("evapotranspiration");
const runoffInput = document.getElementById("runoff");
const drainageInput = document.getElementById("drainage");

const calculateWaterBalance = document.getElementById(
    "calculate-water-balance"
);

const waterBalanceValue = document.getElementById("water-balance-value");
const waterBalanceStatus = document.getElementById("water-balance-status");

// Calculate daily water balance

calculateWaterBalance.addEventListener("click", () => {

const inputs = [
    rainfallInput,
    irrigationInput,
    etInput,
    runoffInput,
    drainageInput
];

const invalidInput = inputs.some(input =>
    input.value.trim() === "" ||
    !Number.isFinite(Number(input.value)) ||
    Number(input.value) < 0
);

if (invalidInput) {
    alert("Please enter valid non-negative numbers in all fields.");
    return;
}

    const rainfall = Number(rainfallInput.value);
    const irrigation = Number(irrigationInput.value);
    const evapotranspiration = Number(etInput.value);
    const runoff = Number(runoffInput.value);
    const drainage = Number(drainageInput.value);

    const waterBalance =
        rainfall +
        irrigation -
        evapotranspiration -
        runoff -
        drainage;

    waterBalanceValue.textContent = waterBalance.toFixed(1) + " mm";

// Calculate total water input and output

const totalWaterInput = rainfall + irrigation;

const totalWaterOutput =
    evapotranspiration + runoff + drainage;

// Update the breakdown display

document.getElementById("water-input-total").textContent =
    totalWaterInput.toFixed(1) + " mm";

document.getElementById("water-output-total").textContent =
    totalWaterOutput.toFixed(1) + " mm";

document.getElementById("water-net-total").textContent =
    waterBalance.toFixed(1) + " mm";


const waterBalanceResult = document.getElementById("water-balance-result");

// Remove previous result styling

waterBalanceResult.classList.remove(
    "positive",
    "negative",
    "neutral"
);

if (waterBalance > 0) {

    waterBalanceStatus.textContent =
        "Water surplus: soil water storage increased.";

    waterBalanceResult.classList.add("positive");

}
else if (waterBalance < 0) {

    waterBalanceStatus.textContent =
        "Water deficit: soil water storage decreased.";

    waterBalanceResult.classList.add("negative");

}
else {

    waterBalanceStatus.textContent =
        "Water balance is neutral: no net change in storage.";

    waterBalanceResult.classList.add("neutral");

}

    

});


console.log("MATI JavaScript is working!");




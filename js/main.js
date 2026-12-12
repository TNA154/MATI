
// =========================
// MATI SOIL pH EXPLORER
// =========================

// Get HTML elements
const phSlider = document.getElementById("ph-slider");
const phValue = document.getElementById("ph-value");
const phStatus = document.getElementById("ph-status");
const phDescription = document.getElementById("ph-description");

// Update the pH information
function updatePH() {

    // Read the slider value
    const ph = Number(phSlider.value);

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

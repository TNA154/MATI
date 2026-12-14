
// ==============================
// MATI SOIL pH EXPLORER
// ==============================

// Get HTML elements
const phSlider = document.getElementById("ph-slider");
const phValue = document.getElementById("ph-value");
const phStatus = document.getElementById("ph-status");
const phDescription = document.getElementById("ph-description");
const phMarker = document.getElementById("ph-marker");

// Initialize the explorer only when its elements exist
if (
    phSlider &&
    phValue &&
    phStatus &&
    phDescription &&
    phMarker
) {

    // Update soil pH information
    function updatePH() {

        const ph = Number(phSlider.value);

        // Calculate marker position
        const position = ((ph - 3) / 7) * 100;

        const safePosition = Math.max(
            1.5,
            Math.min(98.5, position)
        );

        phMarker.style.left = safePosition + "%";

        // Display numerical pH value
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

    // Display initial information
    updatePH();
}

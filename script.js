document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // --- Dark Mode Toggle Logic ---
    themeToggle.addEventListener('click', () => {
        // Add a class to trigger the rotation animation
        themeToggle.classList.add('rotating');

        body.classList.toggle('dark-mode');

        // Optional: Save theme preference to local storage
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark-mode');
        } else {
            localStorage.removeItem('theme');
        }

        // Remove the animation class after it has finished
        setTimeout(() => {
            themeToggle.classList.remove('rotating');
        }, 400);
    });

    // --- Check for saved theme preference ---
    if (localStorage.getItem('theme') === 'dark-mode') {
        body.classList.add('dark-mode');
    }

    // --- Unit Conversion Logic ---

    // 1. Get references to the DOM elements
    const fromValueInput = document.getElementById('from-value');
    const fromUnitSelect = document.getElementById('from-unit');
    const toUnitSelect = document.getElementById('to-unit');
    const toValueInput = document.getElementById('to-value');
    const swapButton = document.querySelector('.swap-icon-container');

    // Conversion factors relative to a base unit (meters)
    const conversionFactors = {
        meters: 1,
        kilometers: 1000,
        feet: 0.3048,
        miles: 1609.34,
    };

    function convertUnits() {
        const fromValue = parseFloat(fromValueInput.value);
        const fromUnit = fromUnitSelect.value;
        const toUnit = toUnitSelect.value;

        // If the input is not a valid number, clear the result and exit
        if (isNaN(fromValue)) {
            toValueInput.value = '';
            return;
        }

        // Convert the 'from' value to the base unit (meters)
        const valueInMeters = fromValue * conversionFactors[fromUnit];

        // Convert from the base unit to the 'to' unit
        const result = valueInMeters / conversionFactors[toUnit];

        // Display the result, formatted to a reasonable number of decimal places
        // Use toFixed for simple cases, or Intl.NumberFormat for more complex needs.
        toValueInput.value = parseFloat(result.toFixed(4));
    }

    // 2. Add event listeners
    fromValueInput.addEventListener('input', convertUnits);
    fromUnitSelect.addEventListener('change', convertUnits);
    toUnitSelect.addEventListener('change', convertUnits);

    swapButton.addEventListener('click', () => {
        // Swap the selected units
        [fromUnitSelect.value, toUnitSelect.value] = [toUnitSelect.value, fromUnitSelect.value];
        // Recalculate the conversion with the new units
        convertUnits();
    });
});
// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// Unit Converter Data
const unitCategories = {
    "Length": [
        { value: "nm", label: "Nanometer (nm)" },
        { value: "micrometer", label: "Micrometer (μm)" },
        { value: "mm", label: "Millimeter (mm)" },
        { value: "cm", label: "Centimeter (cm)" },
        { value: "m", label: "Meter (m)" },
        { value: "km", label: "Kilometer (km)" },
        { value: "inch", label: "Inch" },
        { value: "feet", label: "Feet" },
        { value: "yard", label: "Yard" },
        { value: "mile", label: "Mile" },
        { value: "nautical_mile", label: "Nautical Mile" }
    ],
    "Weight": [
        { value: "mg", label: "Milligram (mg)" },
        { value: "g", label: "Gram (g)" },
        { value: "kg", label: "Kilogram (kg)" },
        { value: "tonne", label: "Tonne" },
        { value: "ounce", label: "Ounce" },
        { value: "lb", label: "Pound (lb)" },
        { value: "stone", label: "Stone" }
    ],
    "Volume": [
        { value: "ml", label: "Milliliter (ml)" },
        { value: "cl", label: "Centiliter (cl)" },
        { value: "dl", label: "Deciliter (dl)" },
        { value: "liter", label: "Liter" },
        { value: "gallon_us", label: "Gallon (US)" },
        { value: "gallon_imp", label: "Gallon (Imp)" },
        { value: "quart", label: "Quart" },
        { value: "pint", label: "Pint" },
        { value: "cup", label: "Cup" },
        { value: "fluid_ounce", label: "Fluid Ounce" }
    ],
    "Area": [
        { value: "sq_mm", label: "Square Millimeter" },
        { value: "sq_cm", label: "Square Centimeter" },
        { value: "sq_m", label: "Square Meter" },
        { value: "hectare", label: "Hectare" },
        { value: "sq_km", label: "Square Kilometer" },
        { value: "sq_inch", label: "Square Inch" },
        { value: "sq_feet", label: "Square Feet" },
        { value: "sq_yard", label: "Square Yard" },
        { value: "acre", label: "Acre" },
        { value: "sq_mile", label: "Square Mile" }
    ]
};

// Conversion factors for units
const unitFactors = {
    // Length
    nm: 1e-9,
    micrometer: 1e-6,
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    inch: 0.0254,
    feet: 0.3048,
    yard: 0.9144,
    mile: 1609.34,
    nautical_mile: 1852,
    
    // Weight
    mg: 0.000001,
    g: 0.001,
    kg: 1,
    tonne: 1000,
    ounce: 0.0283495,
    lb: 0.453592,
    stone: 6.35029,
    
    // Volume
    ml: 0.001,
    cl: 0.01,
    dl: 0.1,
    liter: 1,
    gallon_us: 3.78541,
    gallon_imp: 4.54609,
    quart: 0.946353,
    pint: 0.473176,
    cup: 0.24,
    fluid_ounce: 0.0295735,
    
    // Area
    sq_mm: 0.000001,
    sq_cm: 0.0001,
    sq_m: 1,
    hectare: 10000,
    sq_km: 1000000,
    sq_inch: 0.00064516,
    sq_feet: 0.092903,
    sq_yard: 0.836127,
    acre: 4046.86,
    sq_mile: 2589988.11
};

// Currency data
const currencies = [
    { value: "USD", label: "US Dollar (USD)" },
    { value: "EUR", label: "Euro (EUR)" },
    { value: "GBP", label: "British Pound (GBP)" },
    { value: "JPY", label: "Japanese Yen (JPY)" },
    { value: "AUD", label: "Australian Dollar (AUD)" },
    { value: "CAD", label: "Canadian Dollar (CAD)" },
    { value: "CHF", label: "Swiss Franc (CHF)" },
    { value: "CNY", label: "Chinese Yuan (CNY)" },
    { value: "SEK", label: "Swedish Krona (SEK)" },
    { value: "NZD", label: "New Zealand Dollar (NZD)" },
    { value: "MXN", label: "Mexican Peso (MXN)" },
    { value: "SGD", label: "Singapore Dollar (SGD)" },
    { value: "HKD", label: "Hong Kong Dollar (HKD)" },
    { value: "NOK", label: "Norwegian Krone (NOK)" },
    { value: "KRW", label: "South Korean Won (KRW)" },
    { value: "TRY", label: "Turkish Lira (TRY)" },
    { value: "RUB", label: "Russian Ruble (RUB)" },
    { value: "INR", label: "Indian Rupee (INR)" },
    { value: "BRL", label: "Brazilian Real (BRL)" },
    { value: "ZAR", label: "South African Rand (ZAR)" },
    { value: "VND", label: "Vietnamese Dong (VND)" }
];

// Currency rates (will be updated daily)
let currencyRates = {
    USD: 1,
    EUR: 0.93,
    GBP: 0.80,
    JPY: 147.89,
    AUD: 1.55,
    CAD: 1.36,
    CHF: 0.91,
    CNY: 7.24,
    SEK: 10.74,
    NZD: 1.66,
    MXN: 17.83,
    SGD: 1.36,
    HKD: 7.83,
    NOK: 10.81,
    KRW: 1335.25,
    TRY: 28.56,
    RUB: 96.45,
    INR: 83.33,
    BRL: 5.13,
    ZAR: 18.75,
    VND: 24500
};

// DOM Elements
const unitValue = document.getElementById('unitValue');
const unitFrom = document.getElementById('unitFrom');
const unitTo = document.getElementById('unitTo');
const unitResult = document.getElementById('unitResult');
const unitSwap = document.getElementById('unitSwap');

const currencyValue = document.getElementById('currencyValue');
const currencyFrom = document.getElementById('currencyFrom');
const currencyTo = document.getElementById('currencyTo');
const currencyResult = document.getElementById('currencyResult');
const currencySwap = document.getElementById('currencySwap');
const currencyLastUpdated = document.getElementById('currencyLastUpdated');

const tempValue = document.getElementById('tempValue');
const tempFrom = document.getElementById('tempFrom');
const tempTo = document.getElementById('tempTo');
const tempResult = document.getElementById('tempResult');
const tempSwap = document.getElementById('tempSwap');

// Current active unit category
let currentUnitCategory = 'Length';

// Populate unit dropdowns for a specific category
function populateUnitDropdowns(category) {
    const units = unitCategories[category];
    
    // Clear existing options
    unitFrom.innerHTML = '';
    unitTo.innerHTML = '';
    
    // Add options for selected category
    units.forEach((unit, index) => {
        const optionFrom = document.createElement('option');
        optionFrom.value = unit.value;
        optionFrom.textContent = unit.label;
        
        const optionTo = document.createElement('option');
        optionTo.value = unit.value;
        optionTo.textContent = unit.label;
        
        // Set default selections
        if (index === 0) {
            optionFrom.selected = true;
        }
        if (index === 1) {
            optionTo.selected = true;
        }
        
        unitFrom.appendChild(optionFrom);
        unitTo.appendChild(optionTo);
    });
    
    updateUnitConverter();
}

// Populate currency dropdowns
function populateCurrencyDropdowns() {
    // Clear existing options
    currencyFrom.innerHTML = '';
    currencyTo.innerHTML = '';
    
    currencies.forEach(currency => {
        const optionFrom = document.createElement('option');
        optionFrom.value = currency.value;
        optionFrom.textContent = currency.label;
        
        const optionTo = document.createElement('option');
        optionTo.value = currency.value;
        optionTo.textContent = currency.label;
        
        // Set default selections
        if (currency.value === 'USD') {
            optionFrom.selected = true;
        } else if (currency.value === 'EUR') {
            optionTo.selected = true;
        }
        
        currencyFrom.appendChild(optionFrom);
        currencyTo.appendChild(optionTo);
    });
}

// Fetch daily currency rates
async function fetchCurrencyRates() {
    try {
        // In a real implementation, this would fetch from an API
        // For demo purposes, we'll simulate updating rates
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        // Update our currency rates
        currencyRates = data.rates;
        currencyRates.USD = 1; // Ensure USD is 1
        
        // Update last updated time
        const now = new Date();
        currencyLastUpdated.textContent = `Last updated: ${now.toLocaleString()}`;
        
        // Immediately update the currency converter display with new rates
        updateCurrencyConverter();
    } catch (error) {
        console.error('Error fetching currency rates:', error);
        // Fallback to static rates with updated timestamp
        const now = new Date();
        currencyLastUpdated.textContent = `Last updated: ${now.toLocaleString()} (using static rates)`;
    }
}

// Unit conversion function
function convertUnit(value, fromUnit, toUnit) {
    // Convert to base unit (meter/kg/liter/sq.m) first
    const baseValue = value * unitFactors[fromUnit];
    // Convert to target unit
    return baseValue / unitFactors[toUnit];
}

// Currency conversion function
function convertCurrency(value, fromCurrency, toCurrency) {
    // Convert to USD first
    const usdValue = value / currencyRates[fromCurrency];
    // Convert to target currency
    return usdValue * currencyRates[toCurrency];
}

// Temperature conversion function
function convertTemperature(value, fromUnit, toUnit) {
    // Convert to Celsius first
    let celsius;
    if (fromUnit === 'C') {
        celsius = value;
    } else if (fromUnit === 'F') {
        celsius = (value - 32) * 5/9;
    } else if (fromUnit === 'K') {
        celsius = value - 273.15;
    } else { // Rankine
        celsius = (value - 491.67) * 5/9;
    }
    
    // Convert to target unit
    if (toUnit === 'C') {
        return celsius;
    } else if (toUnit === 'F') {
        return (celsius * 9/5) + 32;
    } else if (toUnit === 'K') {
        return celsius + 273.15;
    } else { // Rankine
        return (celsius + 273.15) * 9/5;
    }
}

// Update unit converter
function updateUnitConverter() {
    const value = parseFloat(unitValue.value);
    if (isNaN(value)) {
        unitResult.textContent = "Please enter a valid number";
        unitResult.classList.remove('show');
        return;
    }
    
    const fromUnit = unitFrom.value;
    const toUnit = unitTo.value;
    const result = convertUnit(value, fromUnit, toUnit);
    
    unitResult.textContent = `${value} ${fromUnit} = ${result.toPrecision(6)} ${toUnit}`;
    unitResult.classList.add('show');
}

// Update currency converter
function updateCurrencyConverter() {
    const value = parseFloat(currencyValue.value);
    if (isNaN(value)) {
        currencyResult.textContent = "Please enter a valid number";
        currencyResult.classList.remove('show');
        return;
    }
    
    const fromCurrency = currencyFrom.value;
    const toCurrency = currencyTo.value;
    const result = convertCurrency(value, fromCurrency, toCurrency);
    
    currencyResult.textContent = `${value} ${fromCurrency} = ${result.toFixed(2)} ${toCurrency}`;
    currencyResult.classList.add('show');
}

// Update temperature converter
function updateTemperatureConverter() {
    const value = parseFloat(tempValue.value);
    if (isNaN(value)) {
        tempResult.textContent = "Please enter a valid number";
        tempResult.classList.remove('show');
        return;
    }
    
    const fromUnit = tempFrom.value;
    const toUnit = tempTo.value;
    const result = convertTemperature(value, fromUnit, toUnit);
    
    tempResult.textContent = `${value}° ${fromUnit} = ${result.toFixed(2)}° ${toUnit}`;
    tempResult.classList.add('show');
}

// Swap units
function swapUnits() {
    const temp = unitFrom.value;
    unitFrom.value = unitTo.value;
    unitTo.value = temp;
    updateUnitConverter();
}

// Swap currencies
function swapCurrencies() {
    const temp = currencyFrom.value;
    currencyFrom.value = currencyTo.value;
    currencyTo.value = temp;
    updateCurrencyConverter();
}

// Swap temperatures
function swapTemperatures() {
    const temp = tempFrom.value;
    tempFrom.value = tempTo.value;
    tempTo.value = temp;
    updateTemperatureConverter();
}

// Switch unit category
function switchUnitCategory(category) {
    currentUnitCategory = category;
    populateUnitDropdowns(category);
    
    // Update active button
    document.querySelectorAll('.unit-category-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.category === category) {
            btn.classList.add('active');
        }
    });
}

// Initialize the application
function init() {
    // Set up unit category buttons
    document.querySelectorAll('.unit-category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            switchUnitCategory(btn.dataset.category);
        });
    });
    
    // Populate initial dropdowns
    populateUnitDropdowns(currentUnitCategory);
    populateCurrencyDropdowns();
    
    // Event listeners
    unitValue.addEventListener('input', updateUnitConverter);
    unitFrom.addEventListener('change', updateUnitConverter);
    unitTo.addEventListener('change', updateUnitConverter);
    unitSwap.addEventListener('click', swapUnits);
    
    currencyValue.addEventListener('input', updateCurrencyConverter);
    currencyFrom.addEventListener('change', updateCurrencyConverter);
    currencyTo.addEventListener('change', updateCurrencyConverter);
    currencySwap.addEventListener('click', swapCurrencies);
    
    tempValue.addEventListener('input', updateTemperatureConverter);
    tempFrom.addEventListener('change', updateTemperatureConverter);
    tempTo.addEventListener('change', updateTemperatureConverter);
    tempSwap.addEventListener('click', swapTemperatures);
    
    // Initialize converters
    updateUnitConverter();
    updateCurrencyConverter();
    updateTemperatureConverter();
    
    // Fetch currency rates immediately when user opens the app
    fetchCurrencyRates();
    // Update currency rates every minute while the user is active
    setInterval(fetchCurrencyRates, 60 * 1000); // Every minute
    
    // Update unit converter every minute
    setInterval(updateUnitConverter, 60 * 1000); // Every minute
}

// Start the application when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
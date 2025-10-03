# Smart Converter

A cute and cozy HTML/CSS/JS website for converting units, currencies, and temperatures.

## Features

- **Unit Converter**: Convert between length, weight, volume, and area units with categorized tabs
- **Currency Converter**: Convert between 20+ world currencies with daily updated rates
- **Temperature Converter**: Convert between Celsius, Fahrenheit, Kelvin, and Rankine
- **Responsive Design**: Works on both desktop and mobile devices
- **Light/Dark Mode**: Toggle between cute pastel themes
- **Real-time Updates**: Results update as you type or select options

## How to Use

1. Open [index.html](file://d:\only_me\game_html\converter\index.html) in any web browser
2. Select the converter you want to use (Unit, Currency, or Temperature)
3. For Unit Converter:
   - Click on category tabs (Length, Weight, Volume, Area)
   - Enter a value in the input field
   - Select the "from" and "to" units
4. For Currency/Temperature Converters:
   - Enter a value in the input field
   - Select the "from" and "to" currencies/units
5. See the converted result instantly

## File Structure

- [index.html](file://d:\only_me\game_html\converter\index.html) - Main HTML file
- [style.css](file://d:\only_me\game_html\converter\style.css) - Stylesheet with cute pastel themes
- [script.js](file://d:\only_me\game_html\converter\script.js) - JavaScript functionality
- [README.md](file://d:\only_me\game_html\converter\README.md) - This file

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)
- Font Awesome for icons
- Google Fonts (Poppins)

## Currency Rates

The currency converter fetches real-time exchange rates from exchangerate-api.com daily. If the API is unavailable, it falls back to static rates.

## Customization

You can easily customize:
- Colors: Modify the CSS variables in `:root` and `.dark-mode` sections
- Units: Edit the [unitCategories](file://d:\only_me\game_html\converter\script.js#L16-L63) object in [script.js](file://d:\only_me\game_html\converter\script.js)
- Currencies: Modify the `currencies` array in [script.js](file://d:\only_me\game_html\converter\script.js)

## Browser Support

Works in all modern browsers (Chrome, Firefox, Safari, Edge).

## Copyright

© 2025 Cattillallnight. All rights reserved.

## License

This project is open source and available under the MIT License.
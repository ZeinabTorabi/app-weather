# Weather App

🔗 **Live Demo:** [View Weather App](https://zeinabtorabi.github.io/app-weather/)

A responsive weather application developed as part of the Karyar JavaScript course. It uses the Open-Meteo API to fetch real-time weather data and display current weather conditions and a multi-day forecast. The interface supports Persian (RTL) layout and automatically switches between day and night themes based on the local time.

## Features

- Fetch real-time weather data from the Open-Meteo API
- Search and select between Tehran, Isfahan, and Shiraz
- Display current weather conditions, including temperature, description, minimum, and maximum temperatures
- Display a multi-day weather forecast with daily minimum and maximum temperatures
- Automatic day and night theme switching based on local time
- Weather icons that adapt to the current theme
- Persian (Jalali) date display
- Persian digit formatting
- Save the selected city in `localStorage` and restore it after refreshing the page
- Loading and error states
- Retry option when a weather request fails
- Responsive layout for desktop and mobile screens
- City search overlay
- Vazirmatn variable font

## How It Works

The application uses the Fetch API to send requests to Open-Meteo and retrieve current weather conditions and daily forecast data for the selected city.

JavaScript handles API requests, processes the returned JSON data, and dynamically updates the user interface through DOM manipulation.

The selected city is stored in `localStorage`, allowing the application to restore the previous selection after the page is refreshed.

The app also checks the local time to determine whether to display the day or night theme. This check runs periodically, and weather icons are updated accordingly.

If a weather request fails, an error message is displayed along with an option to retry the request.

## Project Structure

- `index.html`: Main HTML page
- `css/style.css`: Stylesheet and responsive layout
- `css/fonts/webfonts/`: Vazirmatn variable font files
- `img/`: Background assets and weather icons
- `js/app.js`: API requests, weather data processing, DOM manipulation, theme logic, and city selection

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Open-Meteo API
- Fetch API
- DOM Manipulation
- localStorage
- Git & GitHub

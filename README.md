# Weather App

A responsive weather application built as part of the Karyar JavaScript course. It fetches real-time weather data from the Open-Meteo API and displays current weather conditions and a multi-day forecast. The interface is designed with Persian (RTL) support and automatically adapts to day and night themes.

## Features

- Real-time weather data fetched from the Open-Meteo API
- City selection and search for Tehran, Isfahan, and Shiraz
- Current weather information, including temperature, description, minimum and maximum temperatures
- Multi-day weather forecast with daily minimum and maximum temperatures
- Automatic day and night theme based on the local time
- Weather icons that adapt to the current theme
- Persian date display
- Persian digit formatting
- Selected city saved in `localStorage` and restored after refreshing the page
- Loading and error states
- Retry option when a weather request fails
- Responsive layout for desktop and mobile screens
- Search overlay for selecting a city
- Vazirmatn variable font

## How It Works

The app uses the Open-Meteo API to retrieve current weather conditions and daily forecast data for the selected city.

JavaScript handles the API requests, processes the returned JSON data, and updates the interface dynamically. The current weather and forecast sections are rendered using DOM manipulation.

The selected city is stored in `localStorage`, so it remains selected after the page is refreshed.

The app also checks the local time to determine whether the day or night theme should be displayed. This theme is updated periodically, and the weather icons change accordingly.

If a request fails, an error message and retry option are displayed so the user can try fetching the weather data again.

## Project Structure

- `index.html`: Main HTML page
- `css/style.css`: Stylesheet and responsive layout
- `css/fonts/webfonts/`: Vazirmatn variable font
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

# SkyCast — Real-Time City Weather Forecast

A clean, responsive weather forecast web application built with **React**, **Vite**, **Tailwind CSS**, **Zustand**, and **Context API**. It fetches live weather conditions for any city worldwide using the free **Open-Meteo Geocoding and Weather Forecast APIs**.

## Live Demo

- **Deployment:** [https://skycast-weather-app.vercel.app/](https://skycast-weather-app.vercel.app/)

## Features

- **Default City Forecast:** Automatically loads current weather conditions for **Cairo** on initial page load using `useEffect`.
- **Chained REST API Requests:** Resolves city names into geographic coordinates via the Open-Meteo Geocoding API, then fetches current temperature (`°C`), relative humidity (`%`), wind speed (`km/h`), and WMO weather code from the Open-Meteo Forecast API.
- **WMO Weather Code Mapping:** Displays intuitive weather icons and condition labels (`☀️`, `⛅`, `🌫️`, `🌧️`, `❄️`, `🌦️`, `⛈️`).
- **Favorites Management (Zustand):** Save favorite cities with one click (`⭐`), reload their forecast anytime, or delete them from the persistent list.
- **Dark / Light Theme (Context API):** Global theme toggle synced with `localStorage`.
- **Loading & Error Handling:** Clear feedback while fetching data or when a searched city is not found.

## Tech Stack

- **Frontend:** React 19, Vite
- **Styling:** Tailwind CSS v4
- **State Management:** Zustand (`persist` middleware) & React Context API
- **APIs:** Open-Meteo Geocoding API & Weather Forecast API (no API key required)

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Engy2003/skycast-weather-app.git](https://github.com/Engy2003/skycast-weather-app.git)
   cd skycast-weather-app
# Leeway

A time-off and season planner for travel. List the trips you want in a year and Leeway finds the date windows that stack your PTO/FTO with company holidays, scores each window by the weather at the destination, and suggests three-country trips for the PTO/FTO you have left.

- Open `index.html` in a browser, or host it with GitHub Pages.
- Weather averages come from the [Open-Meteo](https://open-meteo.com/) historical weather API.
- Recommended days per country come from travel-planning guides linked on each trip card.

## Sync across devices

Sign in with Google (top right) and your plan is saved to Firestore at `users/{uid}/leeway/plan`, so it's the same on every device. Firebase project: `leeway-74e90`.

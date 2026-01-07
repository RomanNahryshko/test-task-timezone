
## Installation

```bash
npm install
```

## Launch

```bash
npm dev
```

The application will be available at `http://localhost:5173`

## Build

```bash
npm build
```

## Functionality

### Time converter

- Select the source time zone, date, and time
- Automatically display the time in other time zones
- Visual indication of the time of day (day/night)
- Display the time difference relative to the base zone
- Add/remove time zones

### Meeting planner

- Add participants with their names and time zones
- Automatically calculate meeting times for each participant
- Visual warnings about inconvenient times
- Find 3 optimal time options for all participants
- Time convenience rating system (score, rating)

## Project structure

```
src/
├── components/
│   ├── Layout/
│   ├── TimeConverter/
│   ├── MeetingPlanner/
│   └── common/
├── hooks/
├── utils/
├── constants/
└── types/
```

## Time color coding

- **06:00-09:00** — light orange (early morning) 🌅
- **09:00-12:00** — light yellow (morning) ☀️
- **12:00-18:00** — light green (working day) ☀️
- **18:00-22:00** — light blue (evening) 🏠
- **22:00-06:00** — dark blue (night) 🌙


Translated with DeepL.com (free version)
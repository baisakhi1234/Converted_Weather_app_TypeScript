# Converted Weather App (TypeScript)

A TypeScript version of the weather application that allows users to get current weather information for any city using the OpenWeatherMap API. This project was converted from JavaScript to TypeScript with proper type definitions and modern development tooling.

## Features

- **TypeScript Implementation**: Fully typed codebase with interfaces and type safety
- **Clean and responsive user interface**
- **Real-time weather data** from OpenWeatherMap API
- **Displays temperature, weather condition, feels-like temperature, humidity, and wind speed**
- **Error handling** for invalid cities and API issues
- **Mobile-friendly design**
- **Demo mode** for testing without API key

## Project Structure

```
Converted_Weather_app/
├── src/
│   └── app.ts          # TypeScript source code with type definitions
├── dist/               # Compiled JavaScript output
│   ├── app.js          # Compiled JavaScript
│   ├── app.d.ts        # Type declarations
│   └── app.js.map      # Source map for debugging
├── index.html          # Main HTML file
├── style.css           # Styling and responsive design
├── package.json        # Project configuration and scripts
├── tsconfig.json       # TypeScript configuration
└── README.md           # This documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Get an API Key:**
   - Visit [OpenWeatherMap](https://openweathermap.org/api)
   - Sign up for a free account
   - Generate an API key

3. **Configure the App:**
   - Open `src/app.ts`
   - Replace `YOUR_API_KEY_HERE` with your actual API key:
     ```typescript
     const API_KEY: string = 'your_actual_api_key_here';
     ```

4. **Build the TypeScript code:**
   ```bash
   npm run build
   ```

5. **Run the App:**
   - Open `index.html` in your web browser
   - Enter a city name and click "Get Weather"

## Development Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm run dev` - Watch mode for development (auto-recompile on changes)

## TypeScript Features

### Type Definitions

The app includes comprehensive TypeScript interfaces:

```typescript
interface WeatherData {
  name: string;
  sys: { country: string; };
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: Array<{ description: string; }>;
  wind: { speed: number; };
}
```

### Type Safety
- All DOM elements are properly typed with specific HTML element types
- Function parameters and return types are explicitly defined
- Error handling with proper type checking
- Strict TypeScript configuration for maximum type safety

## Usage

1. Enter a city name in the search box
2. Click "Get Weather" or press Enter
3. View the current weather information including:
   - Current temperature
   - Weather condition
   - Feels-like temperature
   - Humidity percentage
   - Wind speed

## Error Handling

The app handles various error scenarios:
- Invalid city names
- Network connectivity issues
- Invalid API keys
- API rate limiting
- Type-safe error handling with proper TypeScript error types

## Browser Compatibility

This app works in all modern browsers that support:
- ES2020+ JavaScript features
- CSS Grid and Flexbox
- Fetch API
- TypeScript compiled output

## Demo Mode

If no API key is configured, the app will show a demo message and provide sample data for testing cities like London, New York, Tokyo, and Paris.

## Development

### TypeScript Configuration

The project uses a strict TypeScript configuration (`tsconfig.json`) with:
- ES2020 target and module system
- DOM type definitions
- Strict type checking
- Source maps for debugging
- Declaration file generation

### Building for Production

1. Ensure all TypeScript code compiles without errors:
   ```bash
   npm run build
   ```

2. The compiled JavaScript will be in the `dist/` directory
3. Deploy the `index.html`, `style.css`, and `dist/` folder contents

## Conversion Notes

This TypeScript version includes the following improvements over the original JavaScript:

- **Type Safety**: All variables, functions, and API responses are properly typed
- **Better IDE Support**: Enhanced autocomplete, refactoring, and error detection
- **Maintainability**: Clearer code structure with explicit interfaces
- **Build Process**: Proper compilation and development workflow
- **Error Prevention**: Compile-time error checking prevents runtime issues

## License

ISC License

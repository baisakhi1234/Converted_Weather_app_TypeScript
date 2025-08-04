interface WeatherData {
    name: string;
    sys: {
        country: string;
    };
    main: {
        temp: number;
        feels_like: number;
        humidity: number;
    };
    weather: Array<{
        description: string;
    }>;
    wind: {
        speed: number;
    };
}
interface DemoDataMap {
    [key: string]: WeatherData;
}
declare const API_KEY: string;
declare const API_URL: string;
declare const DEMO_DATA: DemoDataMap;
declare const cityInput: HTMLInputElement;
declare const searchBtn: HTMLButtonElement;
declare const weatherDisplay: HTMLElement;
declare const errorMessage: HTMLElement;
declare const cityName: HTMLElement;
declare const temperature: HTMLElement;
declare const condition: HTMLElement;
declare const feelsLike: HTMLElement;
declare const humidity: HTMLElement;
declare const windSpeed: HTMLElement;
declare function handleSearch(): Promise<void>;
declare function fetchWeatherData(city: string): Promise<WeatherData>;
declare function displayWeatherData(data: WeatherData): void;
declare function showError(message: string): void;
declare function hideError(): void;
declare function setLoadingState(isLoading: boolean): void;
declare function showDemoData(): void;

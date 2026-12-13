export type WeatherCondition =
  | "sunny"
  | "cloudy"
  | "foggy"
  | "rainy"
  | "snowy"
  | "stormy"
  | "unknown";

export type Weather = {
  temperature: number;
  precipitation: number;
  condition: WeatherCondition;
  wind: number;
};

export function weatherCodeToCondition(
  code: number,
): WeatherCondition {
  if (code === 0 || code === 1) {
    return "sunny";
  }

  if (code === 2 || code === 3) {
    return "cloudy";
  }

  if (code === 45 || code === 48) {
    return "foggy";
  }

  if (
    (code >= 51 && code <= 67) ||
    (code >= 80 && code <= 82)
  ) {
    return "rainy";
  }

  if (
    (code >= 71 && code <= 77) ||
    (code >= 85 && code <= 86)
  ) {
    return "snowy";
  }

  if (code >= 95 && code <= 99) {
    return "stormy";
  }

  return "unknown";
}

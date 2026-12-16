import { WeatherCondition } from "@/models/weather";

const weatherBackgrounds: Partial<Record<WeatherCondition, number>> = {
  sunny: require("../../assets/images/backgrounds/sunny.png"),
  rainy: require("../../assets/images/backgrounds/rainy.png"),
  snowy: require("../../assets/images/backgrounds/snowy.png"),
  cloudy: require("../../assets/images/backgrounds/cloudy.png"),
  foggy: require("../../assets/images/backgrounds/foggy.png"),
  stormy: require("../../assets/images/backgrounds/stormy.png"),
};

export function getWeatherBackground(
  condition: WeatherCondition,
): number | undefined {
  return weatherBackgrounds[condition];
}

import { useWindowDimensions } from "react-native";

export function useColumns(): number {
  const { width } = useWindowDimensions();

  if (width >= 1024) return 4;
  if (width >= 600) return 3;
  return 1;
}

import { useUniwind } from "uniwind";

export function useColorScheme() {
  const { theme } = useUniwind();
  return {
    colorScheme: theme ?? "dark",
    isDarkColorScheme: theme === "dark",
  };
}

import { extendTheme } from "@chakra-ui/react";

// Chakra v2's default gray scale stops at 900; the dark gradients use a 950 step.
export const theme = extendTheme({
  colors: {
    gray: { 950: "#0b0f19" },
  },
  styles: {
    global: {
      body: { bg: "gray.950", color: "gray.100" },
    },
  },
});

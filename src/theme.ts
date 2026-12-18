import { createTheme, type MantineThemeOverride } from "@mantine/core";
import { ButtonTheme } from "./components/Button/Button";

export const softPaperTheme: MantineThemeOverride = createTheme({
  components: {
    Button: ButtonTheme,
  },
});

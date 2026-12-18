import { Button } from "@mantine/core";
import buttonClasses from "./Button.module.scss";

export const ButtonTheme = Button.extend({
  classNames: { root: buttonClasses.root },
});

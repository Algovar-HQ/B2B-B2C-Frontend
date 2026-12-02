import type { ComponentProps } from "react";
import Button from "./button";

export { default as Badge } from "./Badge";
export { default as Card } from "./Card";
export { default as Button } from "./button";

export type { BadgeProps } from "./Badge";
export type { CardProps } from "./Card";
export type ButtonProps = ComponentProps<typeof Button>;

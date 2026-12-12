import type { ComponentPropsWithoutRef } from "react";
import { classNames } from "@/shared/lib";
import styles from "./Badge.module.css";

type BadgeVariant = "neutral" | "danger";

interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  variant?: BadgeVariant;
}

export function Badge({
  variant = "neutral",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={classNames(styles.badge, styles[variant], className)}
      {...rest}
    >
      {children}
    </span>
  );
}

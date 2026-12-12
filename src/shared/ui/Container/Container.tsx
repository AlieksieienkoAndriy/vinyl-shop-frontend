import type { ReactNode } from "react";
import styles from "./Container.module.css";
import { classNames } from "@/shared/lib";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={classNames(styles.container, className)}>{children}</div>
  );
}

import type { ReactNode } from "react";
import { Header } from "../Header";
import { Footer } from "../Footer";
import styles from "./Layout.module.css";
import { Container } from "@/shared/ui";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        <Container>{children}</Container>
      </main>

      <Footer />
    </div>
  );
}

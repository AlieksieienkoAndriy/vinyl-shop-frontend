import { Outlet } from "react-router";
import { Container } from "@/shared/ui";
import { Header } from "../Header";
import { Footer } from "../Footer";
import styles from "./Layout.module.css";

export function Layout() {
  return (
    <div className={styles.layout}>
      <Header />

      <main className={styles.main}>
        <Container>
          <Outlet />
        </Container>
      </main>

      <Footer />
    </div>
  );
}

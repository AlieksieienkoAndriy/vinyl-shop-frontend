import styles from "./Header.module.css";
import { Container } from "@/shared/ui";

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <a className={styles.logo} href="#">
          Vinyl Shop
        </a>
        <nav aria-label="Main">
          <ul className={styles.menu}>
            <li>
              <a className={styles.link} href="#">
                Catalog
              </a>
            </li>
            <li>
              <a className={styles.link} href="#">
                Cart
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

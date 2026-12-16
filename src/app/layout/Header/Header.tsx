import { Link, NavLink } from "react-router";
import { Container } from "@/shared/ui";
import { ROUTES } from "@/shared/config";
import { classNames } from "@/shared/lib";
import styles from "./Header.module.css";

function getNavLinkClassName({ isActive }: { isActive: boolean }) {
  return classNames(styles.link, isActive && styles.active);
}

export function Header() {
  return (
    <header className={styles.header}>
      <Container className={styles.inner}>
        <Link className={styles.logo} to={ROUTES.home}>
          Vinyl Shop
        </Link>

        <nav aria-label="Main">
          <ul className={styles.menu}>
            <li>
              <NavLink className={getNavLinkClassName} to={ROUTES.home} end>
                Catalog
              </NavLink>
            </li>
            <li>
              <NavLink className={getNavLinkClassName} to={ROUTES.cart}>
                Cart
              </NavLink>
            </li>
            <li>
              <NavLink className={getNavLinkClassName} to={ROUTES.login}>
                Login
              </NavLink>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

import { Link, NavLink } from "react-router";
import { useCart } from "@/features/cart";
import { ROUTES } from "@/shared/config";
import { classNames } from "@/shared/lib";
import { Badge, Container } from "@/shared/ui";
import styles from "./Header.module.css";
import { useAuth } from "@/features/auth";

function getNavLinkClassName({ isActive }: { isActive: boolean }) {
  return classNames(styles.link, isActive && styles.active);
}

function getCartLinkClassName({ isActive }: { isActive: boolean }) {
  return classNames(getNavLinkClassName({ isActive }), styles.cartLink);
}

export function Header() {
  const { user } = useAuth();
  const { totalQuantity } = useCart();
  const hasItems = totalQuantity > 0;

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
              <NavLink
                className={getCartLinkClassName}
                to={ROUTES.cart}
                aria-label={
                  hasItems
                    ? `Cart, ${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`
                    : "Cart"
                }
              >
                Cart
                {hasItems ? <Badge>{totalQuantity}</Badge> : null}
              </NavLink>
            </li>
            <li>
              {user === null ? (
                <NavLink className={getNavLinkClassName} to={ROUTES.login}>
                  Login
                </NavLink>
              ) : (
                <NavLink className={getNavLinkClassName} to={ROUTES.profile}>
                  {user.name}
                </NavLink>
              )}
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
}

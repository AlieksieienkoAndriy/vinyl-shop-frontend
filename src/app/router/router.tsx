import { createBrowserRouter } from "react-router";
import { ROUTES } from "@/shared/config";
import { CatalogPage } from "@/pages/catalog";
import { CartPage } from "@/pages/cart";
import { LoginPage } from "@/pages/login";
import { ProfilePage } from "@/pages/profile";
import { NotFoundPage } from "@/pages/not-found";
import { Layout } from "../layout/Layout";

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <Layout />,
    children: [
      { index: true, element: <CatalogPage /> },
      { path: ROUTES.cart, element: <CartPage /> },
      { path: ROUTES.profile, element: <ProfilePage /> },
      { path: ROUTES.login, element: <LoginPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

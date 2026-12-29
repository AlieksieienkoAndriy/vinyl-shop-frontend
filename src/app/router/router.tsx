import { createBrowserRouter } from "react-router";
import { ROUTES } from "@/shared/config";
import { CatalogPage } from "@/pages/catalog";
import { CartPage } from "@/pages/cart";
import { LoginPage } from "@/pages/login";
import { ProfilePage } from "@/pages/profile";
import { NotFoundPage } from "@/pages/not-found";
import { Layout } from "../layout/Layout";
import { ReleasePage } from "@/pages/release";
import { ArtistPage } from "@/pages/artist";
import { RequireAuth } from "@/features/auth";
import { CheckoutPage } from "@/pages/checkout";
import { OrderPage } from "@/pages/order";

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    element: <Layout />,
    children: [
      { index: true, element: <CatalogPage /> },
      { path: ROUTES.cart, element: <CartPage /> },
      { path: ROUTES.login, element: <LoginPage /> },
      { path: ROUTES.releasePattern, element: <ReleasePage /> },
      { path: ROUTES.artistPattern, element: <ArtistPage /> },
      {
        // A pathless route: it only adds the guard around its children
        element: <RequireAuth />,
        children: [
          { path: ROUTES.profile, element: <ProfilePage /> },
          { path: ROUTES.checkout, element: <CheckoutPage /> },
          { path: ROUTES.orderPattern, element: <OrderPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

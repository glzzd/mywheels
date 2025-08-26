// src/routes/websiteRoutes.jsx
import { lazy } from "react";
import WebsiteLayout from "@/layouts/WebsiteLayout";

// Lazy yükleme (performans için)
const Home = lazy(() => import("@/pages/Home"));
// const About = lazy(() => import("@/pages/about/About"));
// const Products = lazy(() => import("@/pages/products/Products"));
// const Contact = lazy(() => import("@/pages/contact/Contact"));
// const NotFound = lazy(() => import("@/pages/NotFound"));

export const websiteRoutes = [
  {
    element: <WebsiteLayout />,
    children: [
      { path: "/", element: <Home /> },
    //   { path: "/about", element: <About /> },
    //   { path: "/products", element: <Products /> },
    //   { path: "/contact", element: <Contact /> },
    //   { path: "*", element: <NotFound /> },
    ],
  },
];

import { lazy } from "react";
import { Navigate } from "react-router-dom";

const Electricity = lazy(() => import("./Pages/Electricty/Electricity"));
const NaturalGas = lazy(() => import("./Pages/NaturalGas/NaturalGas"));
const Coal = lazy(() => import("./Pages/Coal/Coal"));
const OilProducts = lazy(() => import("./Pages/OilProducts/OilProducts"));

const statisticsRoutes = [
  { index: true, element: <Navigate to="electricity" replace /> }, // ✅ Redirect only when no sub-route is provided
  { path: "electricity", element: <Electricity /> },
  { path: "naturalgas", element: <NaturalGas /> },
  { path: "coal", element: <Coal /> },
  { path: "oilproducts", element: <OilProducts /> },
];

export default statisticsRoutes;

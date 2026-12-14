import { lazy } from "react";
import { Navigate } from "react-router-dom";

const ProductionAndConsumption = lazy(() =>
  import("./Pages/Production&Consumption/Production&Consumption"),
);
const Prices = lazy(() => import("./Pages/Prices/Prices"));
const SDGIndicators = lazy(() => import("./Pages/SDGIndicators/SDGIndicators"));
const FlowsDiagram = lazy(() => import("./Pages/FlowsDiagram/FlowsDiagram"));
const Map = lazy(() => import("./Pages/Map/Map"));

const indicatorsRoutes = [
  { index: true, element: <Navigate to="production&consumption" replace /> }, // ✅ Redirects
  { path: "production&consumption", element: <ProductionAndConsumption /> },
  { path: "prices", element: <Prices /> },
  { path: "sdg-indicators", element: <SDGIndicators /> },
  { path: "flowsdiagram", element: <FlowsDiagram /> },
  { path: "map", element: <Map /> },
];

export default indicatorsRoutes;

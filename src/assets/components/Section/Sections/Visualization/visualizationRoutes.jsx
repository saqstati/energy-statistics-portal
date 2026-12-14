import { lazy } from "react";
import resourcesRoutes from "./Pages/Resources/resourcesRoutes";
import flowsRoutes from "./Pages/Flows/flowsRoutes";
import tableRoutes from "./Pages/Tables/tablesRoutes";
import { Navigate } from "react-router-dom";

const Resources = lazy(() => import("./Pages/Resources/Resources"));
const Flows = lazy(() => import("./Pages/Flows/Flows"));
const Indicators = lazy(() => import("./Pages/Indicators/Indicators"));
const Tables = lazy(() => import("./Pages/Tables/Tables"));
const Diagram = lazy(() => import("./Pages/Diagram/Diagram"));

const visualizationRoutes = [
  { index: true, element: <Navigate to="resources" replace /> }, // ✅ Redirects
  { path: "resources", element: <Resources />, children: resourcesRoutes },
  { path: "flows", element: <Flows />, children: flowsRoutes },
  { path: "indicators", element: <Indicators /> },
  { path: "tables", element: <Tables />, children: tableRoutes },
  { path: "diagram", element: <Diagram /> },
];

export default visualizationRoutes;

import { lazy } from "react";
import { Navigate } from "react-router-dom";

const Production = lazy(() => import("./Pages/Production/Production"));
const Imports = lazy(() => import("./Pages/Imports/Imports"));
const Exports = lazy(() => import("./Pages/Exports/Exports"));
const FinalConsumption = lazy(() =>
  import("./Pages/FinalConsumption/FinalConsumption"),
);

const flowsRoutes = [
  {
    index: true,
    element: <Navigate to="production" replace />,
  },

  {
    path: "production",
    element: <Production />,
  },
  {
    path: "imports",
    element: <Imports />,
  },
  {
    path: "exports",
    element: <Exports />,
  },
  {
    path: "finalconsumption",
    element: <FinalConsumption />,
  },
];

export default flowsRoutes;

import { lazy } from "react";
import App from "./src/App";
import { Navigate } from "react-router-dom";
import ErrorPage from "./src/assets/components/ErrorPage/ErrorPage";
import consumptionRoutes from "./src/assets/components/Section/Sections/Consumption/consumptionRoutes";
import visualizationRoutes from "./src/assets/components/Section/Sections/Visualization/visualizationRoutes";
import statisticsRoutes from "./src/assets/components/Section/Sections/Statistics/statisticsRoutes";
import indicatorsRoutes from "./src/assets/components/Section/Sections/Indicators/indicatorsRoutes";

const HomePage = lazy(() => import("./src/assets/components/HomePage/HomePage"));
const Visualization = lazy(() =>
  import(
    "./src/assets/components/Section/Sections/Visualization/Visualization"
  ),
);
const Statistics = lazy(() =>
  import("./src/assets/components/Section/Sections/Statistics/Statistics"),
);
const Consumption = lazy(() =>
  import("./src/assets/components/Section/Sections/Consumption/Consumption"),
);
const Indicators = lazy(() =>
  import("./src/assets/components/Section/Sections/Indicators/Indicators"),
);

const routes = [
  { path: "/", element: <Navigate to="/ge" replace /> }, // Redirect to /ge
  {
    path: "/:language",
    element: <App />,
    children: [
      { index: true, element: <HomePage /> }, // ✅ Redirects
      {
        path: "balance",
        element: <Visualization />,
        children: visualizationRoutes,
      },
      {
        path: "statistics",
        element: <Statistics />,
        children: statisticsRoutes,
      },
      {
        path: "consumption",
        element: <Consumption />,
        children: consumptionRoutes, // Use the defined consumption routes
      },
      {
        path: "indicators",
        element: <Indicators />,
        children: indicatorsRoutes, // Use the defined consumption routes
      },
    ],
  },
  { path: "*", element: <ErrorPage /> }, // Catch-all for errors
];

export default routes;

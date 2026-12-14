import { lazy } from "react";
import { Navigate } from "react-router-dom";

const Heating = lazy(() => import("./Heating/Heating"));
const Conditioning = lazy(() => import("./Conditioning/Conditioning"));
const HotWater = lazy(() => import("./HotWater/HotWater"));
const Cooking = lazy(() => import("./Cooking/Cooking"));
const EnergyConsumption = lazy(() =>
  import("./EnergyConsumption/EnergyConsumption"),
);

const consumptionRoutes = [
  { index: true, element: <Navigate to="heating" replace /> }, // ✅ Redirect only when no sub-route is provided
  { path: "heating", element: <Heating /> },
  { path: "air-conditioning", element: <Conditioning /> },
  { path: "water-heating", element: <HotWater /> },
  { path: "cooking", element: <Cooking /> },
  { path: "energy-consumption", element: <EnergyConsumption /> },
];

export default consumptionRoutes;

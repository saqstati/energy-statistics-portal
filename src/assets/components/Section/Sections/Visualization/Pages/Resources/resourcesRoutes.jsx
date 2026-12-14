import { lazy } from "react";
import { Navigate } from "react-router-dom";

const ElectricityAndThermalEnergy = lazy(() =>
  import("./Pages/ElectricityAndThermalEnergy/ElectricityAndThermalEnergy"),
);
const NaturalGas = lazy(() => import("./Pages/NaturalGas/NaturalGas"));
const Coal = lazy(() => import("./Pages/Coal/Coal"));
const OilAndPetroleumProducts = lazy(() =>
  import("./Pages/OilAndPetroleumProducts/OilAndPetroleumProducts"),
);
const BiofuelsAndWaste = lazy(() =>
  import("./Pages/BiofuelsAndWaste/BiofuelsAndWaste"),
);

const resourcesRoutes = [
  {
    index: true,
    element: <Navigate to="electricityandthermalenergy" replace />,
  },
  {
    path: "electricityandthermalenergy",
    element: <ElectricityAndThermalEnergy />,
  },
  { path: "naturalgas", element: <NaturalGas /> },
  { path: "coal", element: <Coal /> },
  { path: "oilandpetroleumproducts", element: <OilAndPetroleumProducts /> },
  { path: "biofuelandwaste", element: <BiofuelsAndWaste /> },
];

export default resourcesRoutes;

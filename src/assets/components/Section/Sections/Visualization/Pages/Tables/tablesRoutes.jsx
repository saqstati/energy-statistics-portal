import { lazy } from "react";
import { Navigate } from "react-router-dom";

const ElectricityAndThermalEnergy = lazy(() =>
  import("./Pages/ElectricityAndThermalEnergy"),
);
const NaturalGas = lazy(() => import("./Pages/NaturalGas"));
const Coal = lazy(() => import("./Pages/Coal"));
const OilAndPetroleumProducts = lazy(() => import("./Pages/OilAndOilProducts"));
const BiofuelsAndWaste = lazy(() => import("./Pages/BiofuelsAndWaste"));

const tableRoutes = [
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
  { path: "oilandoilproducts", element: <OilAndPetroleumProducts /> },
  { path: "biofuelandwaste", element: <BiofuelsAndWaste /> },
];

export default tableRoutes;

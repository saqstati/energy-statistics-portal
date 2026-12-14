// Eagerly load shared & page SCSS in the original cascade order so React.lazy()
// route code-splitting never omits or reorders global chart/layout rules (.main-chart,
// .header-container, .charts-container, .electricity, .child-container, etc.).
import "../assets/components/Section/Sections/Indicators/Indicators.scss";
import "../assets/components/HomePage/Homepage.scss";
import "../assets/components/HomePage/Slider/Slider.scss";
import "../assets/components/Download/Download.scss";
import "../assets/components/YearDropdown/YearDropdown.scss";
import "../assets/components/Section/Sections/Consumption/Conditioning/Chart.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Resources/Resources.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Indicators/Indicators.scss";
import "../assets/components/Charts/Filter/Filter.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/Tables.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Diagram/Diagram.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Resources/Pages/ElectricityAndThermalEnergy/ElectricityAndThermalEnergy.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Resources/Pages/OilAndPetroleumProducts/OilAndPetroleumProducts.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Resources/Pages/BiofuelsAndWaste/BiofuelsAndWaste.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Flows/Pages/FinalConsumption/FinalConsumption.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/TablesContainer/TablesContainer.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/TablesContainer/TablesFilter/TablesFilter.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/TablesContainer/TablesFilter/TablesYearDropdown/TablesYearDropdown.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/TablesContainer/TablesFilter/TablesNameDropdown/TablesNameDropdown.scss";
import "../assets/components/Section/Sections/Visualization/Pages/Tables/TablesContainer/TableDownloadBtn/TableDownloadBtn.scss";
import "../assets/components/Section/Sections/Statistics/Pages/Electricty/Electricity.scss";
import "../assets/components/Section/Sections/Indicators/Pages/Production&Consumption/Production&Consumption.scss";
import "../assets/components/Charts/TreeMap.scss";
import "../assets/components/Charts/PieChart.scss";
import "../assets/components/Section/Sections/Indicators/Pages/Prices/Prices.scss";
import "../assets/components/Section/Sections/Indicators/Pages/SDGIndicators/SDGIndicators.scss";
import "../assets/components/Charts/SingleAreaChart.scss";
import "../assets/components/Section/Sections/Indicators/Pages/Map/Map.scss";

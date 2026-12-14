import { useEffect, useState, useMemo } from "react";
import Chart from "./Chart";
import firstChartIcon from "/src/assets/images/sections/consumption/1-chart-icon.svg";
import fetchData from "../../../../../fetchFunctions/fetchData";

const EnergyConsumption = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  const chartConfig = useMemo(
    () => ({
      householdID: 106,
      title_ge:
        "შინამეურნეობების მიერ საყოფაცხოვრებო საჭიროებისათვის მოხმარებული ენერგორესურსები",
      title_en: "Energy commodities consumed for household needs",
      icon: firstChartIcon,
      color: ["#3498DB", "#6CD68C", "#ED4C5C"],
      measurement_ge: "ათასი ტონა ნავთობის ეკვივალენტი",
      measurement_en: "Thousand Tonnes of Oil Equivalent",
      unit_ge: "ათასი ტონა ნავთობის ეკვივალენტი",
      unit_en: "Thousand Tonnes of Oil Equivalent",
    }),
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      setLoading(true);
      try {
        const respData = await fetchData(chartConfig.householdID, {
          signal: controller.signal,
        });
        const filteredData = Array.isArray(respData)
          ? respData.filter((el) => el.name_ge !== "სულ")
          : null;
        if (!controller.signal.aborted) {
          setChartData(filteredData);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getData();
    return () => controller.abort();
  }, [chartConfig]);

  return (
    <div className="container-ss">
      <div className="heating-container">
        {loading ? (
          <div className="loading-container">
            <p style={{ fontSize: "20px" }}>Loading...</p>
          </div>
        ) : (
          chartData && (
            <Chart
              key={chartConfig.householdID}
              data={{ ...chartConfig, data: chartData }}
            />
          )
        )}
      </div>
    </div>
  );
};

export default EnergyConsumption;

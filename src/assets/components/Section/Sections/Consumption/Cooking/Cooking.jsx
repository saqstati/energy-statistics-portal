import { useEffect, useState, useMemo } from "react";
import Chart from "./Chart";
import firstChartIcon from "/src/assets/images/sections/consumption/1-chart-icon.svg";
import secondChartIcon from "/src/assets/images/sections/consumption/2-chart-icon.svg";
import fetchData from "../../../../../fetchFunctions/fetchData";

const Cooking = () => {
  const [chartData, setChartData] = useState([null, null]);
  const [loading, setLoading] = useState(true); // New loading state

  const chartsConfig = useMemo(
    () => [
      {
        householdID: 104,
        title_ge:
          "შინამეურნეობების საცხოვრისის განაწილება ქურებში გამოყენებული ენერგორესურსების მიხედვით",
        title_en:
          "Distribution of households by energy commodities used for cooking",
        icon: firstChartIcon,
        color: ["#3498DB", "#6CD68C", "#ED4C5C"],
      },
      {
        householdID: 105,
        title_ge:
          "შინამეურნეობების საცხოვრისის განაწილება ღუმელებში გამოყენებული ენერგორესურსების მიხედვით",
        title_en:
          "Distribution of households by energy commodities used for cooking in the oven",
        icon: secondChartIcon,
        color: ["#556EB0", "#6FAEA9", "#FF9F0A"],
      },
    ],
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    const getData = async () => {
      setLoading(true);
      try {
        const dataPromises = chartsConfig.map(async (chart) => {
          const respData = await fetchData(chart.householdID, {
            signal: controller.signal,
          });
          return Array.isArray(respData)
            ? respData.filter((el) => el.name_ge !== "სულ")
            : null;
        });
        const results = await Promise.all(dataPromises);
        if (!controller.signal.aborted) {
          setChartData(results);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    getData();
    return () => controller.abort();
  }, [chartsConfig]);

  return (
    <div className="container-ss">
      <div className="heating-container">
        {loading ? ( // Render loading container if loading is true
          <div className="loading-container">
            <p style={{ fontSize: "20px" }}>Loading...</p>{" "}
            {/* You can customize this loading message or add a spinner */}
          </div>
        ) : (
          chartData.map(
            (data, index) =>
              data && (
                <Chart
                  key={chartsConfig[index].householdID}
                  data={{ ...chartsConfig[index], data }}
                />
              )
          )
        )}
      </div>
    </div>
  );
};

export default Cooking;

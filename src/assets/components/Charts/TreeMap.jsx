/* eslint-disable react/prop-types */
import { Tooltip, ResponsiveContainer, Treemap } from "recharts";
import Download from "../Download/Download";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import YearDropdown from "../YearDropdown/YearDropdown";
import "./TreeMap.scss";
import fetchMainDataIndicators from "../../fetchFunctions/fetchMainIndicators";

const TreeMap = ({ info }) => {
  const { language } = useParams();
  const [data, setData] = useState([]);
  const [year, setYear] = useState(null);
  const [availableYears, setAvailableYears] = useState([]);

  const [rawIndicators, setRawIndicators] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const rawData = await fetchMainDataIndicators(info.chartID, {
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;

        if (!Array.isArray(rawData) || rawData.length === 0) {
          setRawIndicators([]);
          setAvailableYears([]);
          setData([]);
          return;
        }

        const yearKeys = Object.keys(rawData[0]).filter((key) =>
          key.startsWith("y_")
        );
        const extractedYears = yearKeys
          .map((key) => parseInt(key.replace("y_", "")))
          .filter((yr) => !isNaN(yr))
          .sort((a, b) => a - b);

        setRawIndicators(rawData);
        setAvailableYears(extractedYears);
        setYear((prev) =>
          prev && extractedYears.includes(prev)
            ? prev
            : extractedYears[extractedYears.length - 1] ?? null
        );
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("Fetch error:", error);
          setRawIndicators([]);
          setAvailableYears([]);
          setData([]);
        }
      }
    };
    fetchData();
    return () => controller.abort();
  }, [info.chartID]);

  useEffect(() => {
    if (!year || rawIndicators.length === 0 || availableYears.length === 0) {
      setData([]);
      return;
    }

    const yearKey = `y_${year}`;
    const children = info.names
      .map(({ code, name_en, name_ge }, index) => {
        const matchingRawData = rawIndicators.find(
          (entry) => entry.legend_code === code
        );
        const nameKey = language === "en" ? name_en : name_ge;
        return {
          name: nameKey,
          value: matchingRawData?.[yearKey] || 0,
          color: info.colors[index] || "#8884d8",
        };
      })
      .filter((entry) => entry.value > 0);

    setData([{ children }]);
  }, [rawIndicators, availableYears, year, language, info.names, info.colors]);

  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;

    return (
      <div
        className="custom-tooltip"
        style={{
          backgroundColor: "#fff",
          padding: "10px",
          borderRadius: "5px",
        }}>
        <div className="tooltip-container">
          {payload.map(({ payload }, index) => {
            const { name, value, color } = payload; // Extract color from the payload
            return (
              <p key={`item-${index}`} className="text" style={{ color }}>
                <span
                  style={{ color, fontWeight: "bold" }}
                  className="before-span"></span>
                {name} :
                <span style={{ fontWeight: 900, marginLeft: "5px" }}>
                  {value.toFixed(1)} %
                </span>
              </p>
            );
          })}
        </div>
      </div>
    );
  };

  const CustomTreeMapCell = ({ x, y, width, height, name, color }) => {
    const padding = 0; // Adjust this for spacing

    return (
      <g>
        <rect
          x={x + padding}
          y={y + padding}
          width={width - 2 * padding}
          height={height - 2 * padding}
          fill={color}
          stroke="#fff"
        />
        {/* Hide text if the cell is too small */}
        {width > 50 && height > 20 && (
          <text
            x={x + width / 2}
            y={y + height / 2}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="11"
            fontFamily="FiraGOLight"
            fontWeight="300"
            fill="white">
            {name}
          </text>
        )}
      </g>
    );
  };

  return (
    <>
      {data.length > 0 && availableYears.length > 0 && year && (
        <div className="main-chart tree-map-chart">
          <div className="header-container" style={{ padding: 0 }}>
            {info.svg}
            <div className="info-wrapper">
              <div className="text-wrapper">
                <h2>{info[`title_${language}`]}</h2>
              </div>
            </div>
            <div className="year-wrapper">
              <YearDropdown
                years={availableYears}
                year={year}
                setYear={setYear}
              />
              <Download
                data={data}
                filename={info[`title_${language}`]}
                isTreeMap={true}
                year={year}
              />
            </div>
          </div>
          <ResponsiveContainer height={420}>
            <Treemap
              data={data}
              dataKey="value"
              nameKey="name"
              ratio={4 / 3}
              stroke="#fff"
              animationDuration={0} // Disable animations
              content={<CustomTreeMapCell />}>
              <Tooltip content={<CustomTooltip />} />
            </Treemap>
          </ResponsiveContainer>
        </div>
      )}
    </>
  );
};

export default TreeMap;

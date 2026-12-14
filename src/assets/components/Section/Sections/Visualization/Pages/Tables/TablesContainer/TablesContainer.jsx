/* eslint-disable react/prop-types */
import { useParams } from "react-router-dom";
import "./TablesContainer.scss";
import TablesFilter from "./TablesFilter/TablesFilter";
import TableDownloadBtn from "./TableDownloadBtn/TableDownloadBtn";
import { useEffect, useState, useMemo, useRef } from "react";
import fetchTableData from "../../../../../../../fetchFunctions/fetchTableData";

const TablesContainer = ({ info }) => {
  const { language } = useParams();
  const [rawTableData, setRawTableData] = useState(null);
  const [year, setYear] = useState(info.initialYear ?? 2024); // Track the selected year
  const [unit, setUnit] = useState(0); // Track the selected unit
  const [name, setName] = useState(null); // Track the selected name

  const data = useMemo(() => {
    if (!rawTableData) return null;
    const targetTable = info.sourceTables[unit];
    return rawTableData.filter((row) => row.source_table === targetTable);
  }, [rawTableData, info.sourceTables, unit]);

  const [tableData, setTableData] = useState({
    rows: [],
    columns: [],
    values: {},
  });

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current && headerRef.current) {
        const scrollAmount = containerRef.current.scrollLeft;
        headerRef.current.style.transform = `translateX(${scrollAmount}px)`;
      }
    };

    const container = containerRef.current;
    if (!container) return;
    container.addEventListener("scroll", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const unitsArray = [
    {
      name_en: "Electricity",
      name_ge: "ელექტროენერგია",
      unit_en: "GWh",
      unit_ge: "გვტ.სთ",
    },
    {
      name_en: "Natural Gas",
      name_ge: "ბუნებრივი გაზი",
      unit_en: "mil. m³",
      unit_ge: "მლნ. მ³",
    },
    {
      name_en: "Fuel Wood",
      name_ge: "შეშა",
      unit_en: "1000 m³",
      unit_ge: "1000 მ³",
    },
    {
      name_en: "Coal",
      name_ge: "ქვანახშირი",
      unit_en: "1000 tonnes",
      unit_ge: "1000 ტონა",
    },
    {
      name_en: "Oil and Petroleum Products",
      name_ge: "ნავთობი და ნავთობპროდუქტები",
      unit_en: "1000 tonnes",
      unit_ge: "1000 ტონა",
    },
    {
      name_en: "Other vegetal materials and residuals",
      name_ge: "სხვა მცენარეული მასალები და ნარჩენები",
      unit_en: "1000 tonnes",
      unit_ge: "1000 ტონა",
    },
    {
      name_en: "Other",
      name_ge: "სხვა",
      unit_en: "1000 tonnes",
      unit_ge: "1000 ტონა",
    },
  ];

  const unitHeader = {
    ge: {
      header: "ფიზიკური ერთეული",
    },

    en: {
      header: "Physical unit",
    },
  };

  const containerRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchData = async () => {
      try {
        const rawData = await fetchTableData(info.name, year, {
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setRawTableData(rawData);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("Fetch error:", error);
        }
      }
    };
    fetchData();
    return () => controller.abort();
  }, [year, info.name]);

  useEffect(() => {
    if (data) {
      // Deduplicate rows by sub_code + name
      const rowsMap = new Map();
      data.forEach((item) => {
        const key = `${item.sub_code}_${item[`object_name_${language}`]}`;
        if (!rowsMap.has(key)) {
          rowsMap.set(key, {
            sub_code: item.sub_code,
            name: item[`object_name_${language}`],
          });
        }
      });
      let rows = Array.from(rowsMap.values());

      // --- NEW LOGIC: place _c rows below their _b parent ---
      function placeChildrenBelowParents(rows) {
        const childrenByPrefix = {};
        rows.forEach((row) => {
          if (!row.sub_code) return;
          const [prefix, suffix] = row.sub_code.split("_");
          if (suffix === "c") {
            if (!childrenByPrefix[prefix]) childrenByPrefix[prefix] = [];
            childrenByPrefix[prefix].push(row);
          }
        });

        const ordered = [];
        const seen = new Set();

        rows.forEach((row) => {
          const rowKey = `${row.sub_code}_${row.name}`;
          if (seen.has(rowKey)) return;

          ordered.push(row);
          seen.add(rowKey);

          if (row.sub_code) {
            const [prefix, suffix] = row.sub_code.split("_");
            if (suffix === "b" && childrenByPrefix[prefix]) {
              childrenByPrefix[prefix].forEach((child) => {
                const childKey = `${child.sub_code}_${child.name}`;
                if (!seen.has(childKey)) {
                  ordered.push(child);
                  seen.add(childKey);
                }
              });
            }
          }
        });

        return ordered;
      }

      rows = placeChildrenBelowParents(rows);

      // Columns
      let columns = [
        ...new Set(data.map((item) => item[`item_name_${language}`])),
      ];
      const placement = info.columnOrderAfter?.[language];
      if (
        placement &&
        columns.includes(placement.target) &&
        columns.includes(placement.after)
      ) {
        columns = columns.filter((col) => col !== placement.target);
        const afterIndex = columns.indexOf(placement.after);
        columns.splice(afterIndex + 1, 0, placement.target);
      }
      const totalColumnName = language === "ge" ? "სულ" : "Total";
      if (columns.includes(totalColumnName)) {
        columns = columns
          .filter((col) => col !== "Total" && col !== "სულ")
          .concat(totalColumnName);
      }

      // Values (O(N) lookup map instead of O(rows * cols * N) linear scans)
      const valueLookup = new Map();
      data.forEach((item) => {
        const cellKey = `${item.sub_code}_${item[`object_name_${language}`]}_${item[`item_name_${language}`]}`;
        if (!valueLookup.has(cellKey)) {
          valueLookup.set(cellKey, item.number);
        }
      });

      const values = {};
      rows.forEach((row) => {
        const rowKey = `${row.sub_code}_${row.name}`;
        values[rowKey] = {};
        columns.forEach((column) => {
          values[rowKey][column] = valueLookup.get(`${rowKey}_${column}`) || 0;
        });
      });

      setTableData({ rows, columns, values });
    }
  }, [data, language, info.columnOrderAfter]);

  const filteredRows = name
    ? tableData.rows.filter((row) => row.name === name)
    : tableData.rows;

  return (
    <>
      <div className="tables-container" ref={containerRef}>
        <div className="header" ref={headerRef}>
          <h1 style={{ textTransform: "initial" }}>
            {info.text[`${language}`].header}
          </h1>
          <div className="wrapper">
            <TablesFilter
              year={year}
              setYear={setYear}
              maxYear={info.initialYear ?? 2024}
              unit={unit}
              setUnit={setUnit}
              name={name}
              names={tableData.rows}
              setName={setName}
            />
            <TableDownloadBtn
              data={tableData}
              title={info.text[`${language}`].header}
            />
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th></th>
              {tableData.columns.map((column, index) => (
                <th key={index}>{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row) => {
              const rowKey = `${row.sub_code}_${row.name}`;
              const isBoldRow = row.sub_code?.endsWith("b");

              return (
                <tr key={rowKey}>
                  <td
                    style={{
                      fontWeight: isBoldRow ? "bold" : "normal",
                      padding: isBoldRow ? "10px" : "10px 10px 10px 20px",
                    }}
                  >
                    {row.name}
                  </td>
                  {tableData.columns.map((column, colIndex) => (
                    <td
                      key={colIndex}
                      style={{
                        fontWeight: isBoldRow ? "bold" : "normal",
                      }}
                    >
                      {tableData.values[rowKey]?.[column] ?? 0}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="units">
        <h3>{(unitHeader[language] || unitHeader.en).header}</h3>
        {unitsArray.map((unitItem, index) => (
          <p key={index}>
            <span>{unitItem[`name_${language}`]} </span>
            <span>{unitItem[`unit_${language}`]}</span>
          </p>
        ))}
      </div>
    </>
  );
};

export default TablesContainer;

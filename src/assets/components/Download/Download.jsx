/* eslint-disable react/prop-types */
import "./Download.scss";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import Dots from "./Svgs/Dots";
import Excel from "./Svgs/Excel";
import PDF from "./Svgs/PDF";
import JPG from "./Svgs/JPG";
import PNG from "./Svgs/PNG";

const Download = ({
  isTreeMap,
  data,
  filename,
  unit,
  year,
  isMonth,
  resource,
  isFilter,
  isSankey,
  isConditioning,
  isFiltered,
  twoFixed,
}) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { language } = useParams();

  const handleToggle = () => {
    setOpen((prev) => !prev);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.closest(".svg-container")) return;
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Helper: Run image download after closing dropdown
  const handleImageDownload = async (event, loader) => {
    const chartElement = event.currentTarget?.closest(".main-chart");
    setOpen(false);
    if (!chartElement) return;
    const { default: downloadFn } = await loader();
    await downloadFn(chartElement);
  };

  const selected = open ? "selected" : "";

  return (
    <div className="download-container">
      <div
        className={`svg-container ${selected}`}
        onClick={(event) => {
          event.stopPropagation();
          handleToggle();
        }}>
        <Dots />
      </div>

      {open && (
        <div className="dropdown-content" ref={dropdownRef}>
          <div className="upper">
            {/* Excel */}
            <div
              className="wrapper"
              onClick={async () => {
                setOpen(false);
                const { default: downloadExcel } = await import(
                  "./downloadExcel"
                );
                downloadExcel(
                  data,
                  filename,
                  language,
                  unit,
                  year,
                  isMonth,
                  resource,
                  isFilter,
                  isTreeMap,
                  isSankey,
                  isConditioning,
                  isFiltered,
                  twoFixed,
                );
              }}>
              <Excel />
              <p>Excel</p>
            </div>

            {/* PDF */}
            <div
              className="wrapper"
              onClick={async () => {
                setOpen(false);
                const { default: downloadPDF } = await import("./downloadPDF");
                downloadPDF(
                  data,
                  filename,
                  language,
                  unit,
                  year,
                  isMonth,
                  resource,
                  isFilter,
                  isTreeMap,
                  isSankey,
                  isConditioning,
                  isFiltered,
                  twoFixed,
                );
              }}>
              <PDF />
              <p>PDF</p>
            </div>
          </div>

          <div className="divider" />

          <div className="lower">
            {/* JPG */}
            <div
              className="wrapper"
              onClick={(event) =>
                handleImageDownload(event, () => import("./downloadJPG"))
              }>
              <JPG />
              <p>JPG</p>
            </div>

            {/* PNG */}
            <div
              className="wrapper"
              onClick={(event) =>
                handleImageDownload(event, () => import("./downloadPNG"))
              }>
              <PNG />
              <p>PNG</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Download;

const downloadImage = async (target, format) => {
  const isEvent = target && !(target instanceof Element);
  const sourceEl = isEvent ? target.currentTarget || target.target : target;
  const chartElement =
    sourceEl instanceof Element ? sourceEl.closest(".main-chart") : null;
  if (!chartElement) return;

  const dropdownContent =
    sourceEl instanceof Element
      ? sourceEl.closest(".download-container")?.querySelector(".dropdown-content")
      : null;

  if (dropdownContent) {
    dropdownContent.style.display = "none";
  }

  try {
    const { default: html2canvas } = await import("html2canvas");
    const canvas = await html2canvas(chartElement);
    const link = document.createElement("a");
    link.href = canvas.toDataURL(
      format === "jpg" ? "image/jpeg" : "image/png",
      format === "jpg" ? 1.0 : undefined,
    );
    link.download = format === "jpg" ? "chart.jpg" : "chart.png";
    link.click();
  } catch (error) {
    console.error(`Failed to export ${format.toUpperCase()}:`, error);
  } finally {
    if (dropdownContent) {
      dropdownContent.style.display = "block";
    }
  }
};

export default downloadImage;

import backEndUrl from "./backEndUrl";

const fetchSankeyData = async (year, options = {}) => {
  try {
    const response = await fetch(
      `${backEndUrl}/api/sankey/year/${encodeURIComponent(year)}`,
      options,
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const rawData = await response.json();

    return rawData;
  } catch (error) {
    if (error.name !== "AbortError") {
      console.log("Fetch error:", error);
    }
    return [];
  }
};

export default fetchSankeyData;

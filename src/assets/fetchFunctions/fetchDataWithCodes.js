import backEndUrl from "./backEndUrl";

const fetchDataWithCodes = async (id, options = {}) => {
  try {
    const response = await fetch(
      `${backEndUrl}/api/resourceswithcodes/${encodeURIComponent(id)}`,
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

export default fetchDataWithCodes;

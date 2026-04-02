import backEndUrl from "./backEndUrl";

const fetchLatestYear = async () => {
  try {
    const response = await fetch(`${backEndUrl}/api/monthes/latest-year`);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();
    return Number(data.year);
  } catch (error) {
    console.log("Fetch error:", error);
    return null;
  }
};

export default fetchLatestYear;

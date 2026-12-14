import backEndUrl from "./backEndUrl";

let cachedLatestYearPromise = null;

const fetchLatestYear = async () => {
  if (!cachedLatestYearPromise) {
    cachedLatestYearPromise = (async () => {
      try {
        const response = await fetch(`${backEndUrl}/api/monthes/latest-year`);

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();
        const year = Number(data?.year);
        return Number.isFinite(year) ? year : null;
      } catch (error) {
        console.log("Fetch error:", error);
        cachedLatestYearPromise = null;
        return null;
      }
    })();
  }

  return cachedLatestYearPromise;
};

export default fetchLatestYear;

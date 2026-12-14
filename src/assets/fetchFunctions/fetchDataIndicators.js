import backEndUrl from "./backEndUrl";

const fetchDataIndicators = async (name, options = {}) => {
  try {
    const response = await fetch(
      `${backEndUrl}/api/indicators/${encodeURIComponent(name)}`,
      options,
    );

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const result = await response.json();
    return result;
  } catch (error) {
    if (error.name !== "AbortError") {
      console.log(error);
    }
    return null;
  }
};

export default fetchDataIndicators;

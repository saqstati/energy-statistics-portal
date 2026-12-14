import backEndUrl from "./backEndUrl";

const fetchMainDataIndicators = async (id, options = {}) => {
  try {
    const response = await fetch(
      `${backEndUrl}/api/mainNrgIndicators/${encodeURIComponent(id)}`,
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

export default fetchMainDataIndicators;

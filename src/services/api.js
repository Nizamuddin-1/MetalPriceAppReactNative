export const fetchMetalPrices = async () => {
  try {
    const response = await fetch('https://api.metals.live/v1/spot');
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};
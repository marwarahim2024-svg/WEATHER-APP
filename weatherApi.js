const BASE = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline";
const API_KEY = "EJ6UBL2JEQGYB3AA4ENASN62J"; 


export default async function getWeather(city, unitGroup = "metric") {
  try {
    const url = `${BASE}/${encodeURIComponent(city)}?unitGroup=${unitGroup}&key=${API_KEY}&contentType=json`;
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("City not found");
    }
    const data = await res.json();

    return data;
  } catch (err) {
 
    return { error: true, message: err.message || "Fetch error" };
  }
}

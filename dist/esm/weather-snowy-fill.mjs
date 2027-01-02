export const name="weather-snowy-fill";
export const id="dl_cfbc556a4a4fde7b8cf7";
export const url=new URL("../icons/nature/weather/weather-snowy/weather-snowy-fill.svg?v=8c472b9ae079d7f0a9711103b6aecffdd1e8ba6f51198916da0a2c25b8b3e6c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="weather-mix";
export const id="dl_04ca4ce99381d98e052c";
export const url=new URL("../icons/nature/weather/weather-mix/weather-mix.svg?v=4e07b4e6fe5c4ad48bdaefe08126d8fdae97c64ff8105b309743609f5de70773",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

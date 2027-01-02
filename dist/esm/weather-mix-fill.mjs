export const name="weather-mix-fill";
export const id="dl_36d37d7dbf2fb2267d99";
export const url=new URL("../icons/nature/weather/weather-mix/weather-mix-fill.svg?v=5193efdc62171407d5f962d70e6d64010a6edfbd77b06bae09f458ac272be712",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

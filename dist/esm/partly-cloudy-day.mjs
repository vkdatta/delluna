export const name="partly-cloudy-day";
export const id="dl_60518236118417b5135a";
export const url=new URL("../icons/nature/weather/partly-cloudy-day/partly-cloudy-day.svg?v=9b6e8d0576fd31dce0377a3d31fe45acb637bf51a565cee96987f3e176135253",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

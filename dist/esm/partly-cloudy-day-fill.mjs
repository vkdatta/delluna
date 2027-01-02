export const name="partly-cloudy-day-fill";
export const id="dl_4688519ce0c0cf277272";
export const url=new URL("../icons/nature/weather/partly-cloudy-day/partly-cloudy-day-fill.svg?v=c6b48b0df9434fe219b06c8f4b04026c9f58bade346022fc137867b8eff140e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

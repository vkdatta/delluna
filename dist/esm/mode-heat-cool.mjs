export const name="mode-heat-cool";
export const id="dl_f7924473f3bddecdccb3";
export const url=new URL("../icons/smart-home/climate-hvac/mode-heat-cool/mode-heat-cool.svg?v=f4262e0154a87ad5f55683fe3bb131f939beb9a205574a2279074309ed4b3af3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

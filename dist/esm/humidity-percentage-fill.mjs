export const name="humidity-percentage-fill";
export const id="dl_4e88e3f2b308b7bb2a20";
export const url=new URL("../icons/smart-home/climate-hvac/humidity-percentage/humidity-percentage-fill.svg?v=f82c7366b9f12b5a32b6988c3ecc961913d34d0ebe5c0a6fc324931e7f685e7a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

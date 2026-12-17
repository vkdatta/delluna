export const name="lifebuoy-fill";
export const id="dl_411630075ce54c878df6";
export const url=new URL("../icons/leisure/sports/lifebuoy/lifebuoy-fill.svg?v=f40a18283b196c3bb5a6187f071b5d15d0db25ba541dee7e3994ffb46eacabb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

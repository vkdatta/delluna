export const name="mosque-bold";
export const id="dl_38f28b2c0b644db8b1f5";
export const url=new URL("../icons/maps-places/buildings/mosque/mosque-bold.svg?v=c47abde41b11a0884d5137706bb0dabd462d3020289f5ad93ab4ee55a276ba0a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

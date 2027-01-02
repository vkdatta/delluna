export const name="heat-pump-balance-fill";
export const id="dl_13fa0377ab75335aeec9";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump-balance/heat-pump-balance-fill.svg?v=aaa7e6af93fcf6268a78446c028b485572f0a9c572c75553213b0cf6d28cd98d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

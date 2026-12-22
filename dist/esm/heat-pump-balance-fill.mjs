export const name="heat-pump-balance-fill";
export const id="dl_13fa0377ab75335aeec9";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump-balance/heat-pump-balance-fill.svg?v=38cc5086e9fa01ef80c019332dad3244aec2984741ed36db310380d8a7320f58",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

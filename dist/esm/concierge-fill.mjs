export const name="concierge-fill";
export const id="dl_8726d72cb77151462bab";
export const url=new URL("../icons/leisure/travel-hospitality/concierge/concierge-fill.svg?v=21eec331fc2046d6ffe9e382a31a2c903105d20806aef00595586b46e84ead28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

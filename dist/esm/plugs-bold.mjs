export const name="plugs-bold";
export const id="dl_0481c12390e744e693a0";
export const url=new URL("../icons/tools-energy/power-electricity/plugs/plugs-bold.svg?v=8104468bf94317d2d156aa43d0f1638880b814167e5ff926463cec9f9436e758",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

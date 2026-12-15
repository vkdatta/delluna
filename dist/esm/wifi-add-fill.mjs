export const name="wifi-add-fill";
export const id="dl_1d6653bd87e146fd80f9";
export const url=new URL("../icons/wifi-icons/wifi-add/wifi-add-fill.svg?v=16cf47c41fc9cc0f28026b736e83a084def5c68d44e29fce3d4ecd2ded1b0084",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

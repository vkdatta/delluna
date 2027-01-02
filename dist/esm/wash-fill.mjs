export const name="wash-fill";
export const id="dl_232d4faf1491ec538756";
export const url=new URL("../icons/transport/cars-road/wash/wash-fill.svg?v=6c68fe7d8e96f2dcdf8814d9813d887d77b5b01d1fcf490d1a59bc7001c735a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

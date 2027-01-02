export const name="360";
export const id="dl_8f247e08b21494a9bcfe";
export const url=new URL("../icons/math/numbers/360/360.svg?v=38a900713a24856cb801bd082b2ecaa238790c8b3bc854ba65b3679abf33058b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

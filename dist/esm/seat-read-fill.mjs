export const name="seat-read-fill";
export const id="dl_e2eddb980b09e5056835";
export const url=new URL("../icons/transport/cars-road/seat-read/seat-read-fill.svg?v=2089652582214a669f3c364ba5a5eb54578aa181089bf24c2f34b74370c3215e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="seat-read-fill";
export const id="dl_e2eddb980b09e5056835";
export const url=new URL("../icons/transport/cars-road/seat-read/seat-read-fill.svg?v=9ef9b597a8f913d922a397d6f29844a0a04df728b025a6e3495ebf98ee273064",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

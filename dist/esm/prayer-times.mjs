export const name="prayer-times";
export const id="dl_644a66faace892b9f1f5";
export const url=new URL("../icons/math/operators/prayer-times/prayer-times.svg?v=0066eace93c1888017f7a21158760e72f793455c05a1823b0c05e7f3507df042",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

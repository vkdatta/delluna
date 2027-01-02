export const name="water-full-fill";
export const id="dl_994843a0ee5af48a07aa";
export const url=new URL("../icons/nature/weather/water-full/water-full-fill.svg?v=60c29d8a4e4e8a7db5c99bea7e2986d14401f1392f822e122b79e0bf59332030",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

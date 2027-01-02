export const name="trolley-cable-car-fill";
export const id="dl_81c1bdda087e27cc5eb3";
export const url=new URL("../icons/transport/public-transit/trolley-cable-car/trolley-cable-car-fill.svg?v=22d3b1aef79779ee8f40e7207adf46781d4316e8d96dfe9bb979d035d5907041",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

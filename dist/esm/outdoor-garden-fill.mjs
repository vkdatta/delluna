export const name="outdoor-garden-fill";
export const id="dl_443015c0c21bf4aaa423";
export const url=new URL("../icons/nature/plants-trees/outdoor-garden/outdoor-garden-fill.svg?v=d3734882ca08709230fb4aed1cb176bb7184722bc30ca61921cb9eb2d224bf92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="hdr-weak-fill";
export const id="dl_c1b3d6fbd6b21ebf49d3";
export const url=new URL("../icons/media/image-editing/hdr-weak/hdr-weak-fill.svg?v=8ebd822d2997150e7bea095ecaa09fcb181ece496d1e0473dc3e21d3266cfc9b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

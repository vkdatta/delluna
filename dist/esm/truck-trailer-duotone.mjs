export const name="truck-trailer-duotone";
export const id="dl_4a774c9f53c203f40ffa";
export const url=new URL("../icons/transport/cars-road/truck-trailer/truck-trailer-duotone.svg?v=5c308e1563c49ac284612a8fd96e6567fa06f1bb439d117c00d82e2307b07288",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

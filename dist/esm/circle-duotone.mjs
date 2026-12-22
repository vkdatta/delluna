export const name="circle-duotone";
export const id="dl_16d60ac860324b5bad3d";
export const url=new URL("../icons/shapes/basic-shapes/circle/circle-duotone.svg?v=c78bff5d21eaa8b6979e7d9b5449a30bed5a1fa31daa1087c354b4c0e8b2f335",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

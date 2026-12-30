export const name="chevrons-right-light";
export const id="dl_805ecc3d38af4c589063";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right-light.svg?v=e48c7dd8576a0275849a7dde697f2ca1abf2a269670565d18c72fea10173a01c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

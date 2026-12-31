export const name="chevrons-right-light";
export const id="dl_805ecc3d38af4c589063";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right-light.svg?v=f7a4f0513cadbf3bd6770039ee5923ee8b3507038a6457f4e49d52d97e327f3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="shades-fill";
export const id="dl_9019f4b425d1e51c85a1";
export const url=new URL("../icons/smart-home/doors-windows-furniture/shades/shades-fill.svg?v=e38843a77d0be28e824f0209bfb9089761cfeaee3b66cb45790bd73d5e6ecdd4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

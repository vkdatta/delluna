export const name="dot-chevron";
export const id="dl_2303184041d24c3aae14";
export const url=new URL("../icons/delluna-chevrons-6-weights/dot-chevron/dot-chevron.svg?v=fc9ee08c98b65813734cfa15c37cf583a83bfd0307aefa31297da4579b10e99d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

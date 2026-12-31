export const name="high-heel-duotone";
export const id="dl_c00d04f2ab0f4630893e";
export const url=new URL("../icons/leisure/fashion/high-heel/high-heel-duotone.svg?v=dba714679f8b08b6f0050e6a6ac1ebdd2b775850352acdd067de6d4d823a76a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

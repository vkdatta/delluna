export const name="chevron-up-light";
export const id="dl_be5271ded5b349208e06";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-up/chevron-up-light.svg?v=af0cf986c4e2ad01da36368153838cb7ac818cec0e05c954879219aa5b40df4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

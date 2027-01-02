export const name="chevrons-left-right-ellipsis-duotone";
export const id="dl_e9185c34d234475fa899";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left-right-ellipsis/chevrons-left-right-ellipsis-duotone.svg?v=95042439805f785c96f0adda5675d767ddaea3a21078ba7470412e57f6e0ad55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

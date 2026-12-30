export const name="chevrons-down-up-fill";
export const id="dl_3974d0bfcb0d4332a884";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down-up/chevrons-down-up-fill.svg?v=0edd3c8089812f67cfe4db34614c9495e921be06d7114174f2d106df2a359db4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

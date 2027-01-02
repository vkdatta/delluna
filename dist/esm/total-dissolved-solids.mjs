export const name="total-dissolved-solids";
export const id="dl_9a25f974f846852fd686";
export const url=new URL("../icons/health-medical/science-lab/total-dissolved-solids/total-dissolved-solids.svg?v=64305a945fda3dae43bb339db17835ba6975167be00d7312168caae38b4a9aaf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

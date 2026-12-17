export const name="seal-warning-fill";
export const id="dl_c8a0f4a2d958d05c2189";
export const url=new URL("../icons/security/shields-protection/seal-warning/seal-warning-fill.svg?v=fb579013c31c105690551ed259f06bc35dc200481cf153089766b9d6ec55ecea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="shield-checkered-light";
export const id="dl_c30f0dac6896d8b9f5c5";
export const url=new URL("../icons/security/shields-protection/shield-checkered/shield-checkered-light.svg?v=454595559e04501960d750433fc08a01e690d48e19fc755949c7725ec49d763e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

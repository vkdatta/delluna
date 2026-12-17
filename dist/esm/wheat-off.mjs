export const name="wheat-off";
export const id="dl_d76ff4ed5f584cbf86cf";
export const url=new URL("../icons/nature/plants-trees/wheat-off/wheat-off.svg?v=ab7fbc9a812f343a83c87d8f4d540b0369fa017fac7462ab0753e0b9ad102d6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

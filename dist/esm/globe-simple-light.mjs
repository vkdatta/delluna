export const name="globe-simple-light";
export const id="dl_24ce6152a5a24ee7b313";
export const url=new URL("../icons/maps-places/globes-world/globe-simple/globe-simple-light.svg?v=6542ad11b49f36769cf7f7567743485750c2d0a1423164c82a336cf67f917dba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

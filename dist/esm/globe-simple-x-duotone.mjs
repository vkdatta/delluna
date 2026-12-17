export const name="globe-simple-x-duotone";
export const id="dl_7126440fb22e471cade1";
export const url=new URL("../icons/maps-places/globes-world/globe-simple-x/globe-simple-x-duotone.svg?v=c656f32b878b2b2aee1946edbada649e36493d82765c526f19dcf3076a21a040",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

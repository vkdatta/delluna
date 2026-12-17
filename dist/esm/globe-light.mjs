export const name="globe-light";
export const id="dl_417744cf073e4d89a239";
export const url=new URL("../icons/maps-places/globes-world/globe/globe-light.svg?v=e3dcd7e7b26e07e1f0b1f878681d826da58aeb54aaf7e256f031e8fc21efc67a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

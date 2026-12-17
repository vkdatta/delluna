export const name="globe-simple-fill";
export const id="dl_2c069e10cf024bda87fb";
export const url=new URL("../icons/maps-places/globes-world/globe-simple/globe-simple-fill.svg?v=f4e09f0235a4d005ddd1c7ae1861a2a0e77ad52cd9d3b6cd3a4e176926a75113",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

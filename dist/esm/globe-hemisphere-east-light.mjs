export const name="globe-hemisphere-east-light";
export const id="dl_53752567b3fc480f828e";
export const url=new URL("../icons/maps-places/globes-world/globe-hemisphere-east/globe-hemisphere-east-light.svg?v=37305965b4142e68e2c1437702742dd164d29165cc97f26eb2bbbe02a70942b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

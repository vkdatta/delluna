export const name="circle-small";
export const id="dl_8f7b0e1dd3784e47bbf1";
export const url=new URL("../icons/shapes/basic-shapes/circle-small/circle-small.svg?v=66635f7a45d1768542e838ec27c0469682ff2d3588b5ae7a315387b2c5878f6d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

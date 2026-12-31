export const name="polygon-duotone";
export const id="dl_e358a68dd13b4334ac2a";
export const url=new URL("../icons/shapes/basic-shapes/polygon/polygon-duotone.svg?v=fa3bfb94164b0f5167e385d7e69467b3282244b1fadf87c1aa1cbf4206aa03e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

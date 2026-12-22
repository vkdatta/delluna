export const name="lamp-duotone";
export const id="dl_7f8b32369348462ca101";
export const url=new URL("../icons/smart-home/lighting/lamp/lamp-duotone.svg?v=f694f52f2fcf3f3f7e3e7d4c8097604a9ca90efa84094ff5e996257c7e60b96f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

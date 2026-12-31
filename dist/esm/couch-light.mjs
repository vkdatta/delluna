export const name="couch-light";
export const id="dl_b07c00b4b315423897eb";
export const url=new URL("../icons/smart-home/doors-windows-furniture/couch/couch-light.svg?v=0b96f98c4d02ef11bd411fd38d4c8050d1f39605c68102e3fc6f29d179f7f4c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

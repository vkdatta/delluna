export const name="rounded-corner-fill";
export const id="dl_2b725f3b1ef6a8eeb46e";
export const url=new URL("../icons/shapes/basic-shapes/rounded-corner/rounded-corner-fill.svg?v=c395f84c8ae3a85f6152460ebe8ac29746b73553a321c70331a848ec90cfce1b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

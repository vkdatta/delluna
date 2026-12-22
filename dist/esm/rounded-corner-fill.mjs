export const name="rounded-corner-fill";
export const id="dl_2b725f3b1ef6a8eeb46e";
export const url=new URL("../icons/shapes/basic-shapes/rounded-corner/rounded-corner-fill.svg?v=3b1c3e5d8f796950875b636a31672e8a3cae57edf5dc0b30a3717f2f75cef950",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

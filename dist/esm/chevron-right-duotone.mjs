export const name="chevron-right-duotone";
export const id="dl_3ed0bc27c05f4a89bcf6";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right-duotone.svg?v=a2a88c73d44641c502f9b01d14fc752308ea1a3ce04b86e15a5666fe79bd2eb6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

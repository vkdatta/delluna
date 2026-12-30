export const name="chevron-down-light";
export const id="dl_946d2fd6e7e84fa69607";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-down/chevron-down-light.svg?v=82e315776c784a209b6d44c383ac5186d7c0914b9889d6858eaec8c0f662f2fc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

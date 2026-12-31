export const name="zodiac-western-pisces-duotone";
export const id="dl_4393d4268cff4505bd09";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces-duotone.svg?v=a6a0e08dc346104254b86f3b8f05c20720542bb0b1e6049ad2345406cd172dbd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

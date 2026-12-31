export const name="chevron-line-up-duotone";
export const id="dl_f2684f8b8c494c2db7a7";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up-duotone.svg?v=9018d12643f353e73477f44818882b9553593c355995db0574509139be1e267c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

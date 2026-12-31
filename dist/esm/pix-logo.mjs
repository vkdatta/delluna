export const name="pix-logo";
export const id="dl_67ee8d6e187a4e928d9d";
export const url=new URL("../icons/brands/logos/pix-logo/pix-logo.svg?v=edee1e28b66aa4576fee1929b32a5907c55ced01a592c51d0ef6ac57708c50a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

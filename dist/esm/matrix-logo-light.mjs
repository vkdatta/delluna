export const name="matrix-logo-light";
export const id="dl_2467d8da66f04af49209";
export const url=new URL("../icons/brands/logos/matrix-logo/matrix-logo-light.svg?v=5df357252a3ce53016d2204167498114068010667adc7716535ab4efc66a64e6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

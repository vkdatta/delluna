export const name="accessible-menu-fill";
export const id="dl_174ae32e88a0c79461f9";
export const url=new URL("../icons/people/accessibility/accessible-menu/accessible-menu-fill.svg?v=38c3148873b4e42f2530c076541fb833740fcecffc07e01703cc863cb8eeaf57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

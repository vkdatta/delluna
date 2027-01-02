export const name="mobile-menu-fill";
export const id="dl_271f4a2c0bae62c9ef6d";
export const url=new URL("../icons/mobile/phone/mobile-menu/mobile-menu-fill.svg?v=d7861340a4e3474dfc60e12540e228e04847bf3a6bf813918653932f57e9d16e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

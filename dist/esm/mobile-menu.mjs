export const name="mobile-menu";
export const id="dl_7623fad4edf9bedf5a27";
export const url=new URL("../icons/mobile/phone/mobile-menu/mobile-menu.svg?v=951e35447769b9b355ec600e0bdf49f8ed1f99603828894c34b2fa46c9fe07bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

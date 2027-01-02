export const name="mobile-landscape-fill";
export const id="dl_ec1e16c54e126bc7f1b4";
export const url=new URL("../icons/mobile/phone/mobile-landscape/mobile-landscape-fill.svg?v=170e1810af665adddc4c5757e6a8c1e7c07891e7cab123aea56052ddf6f13c74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

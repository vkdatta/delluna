export const name="mobile-alert";
export const id="dl_154d958a4e63f8ea13f2";
export const url=new URL("../icons/mobile/phone/mobile-alert/mobile-alert.svg?v=fc055ae64caae6409d5db0e4a241f49bec27dd735b1aaba25fcb8829a87c73a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="mobile-vibrate-fill";
export const id="dl_81bab0556844dfc5ea20";
export const url=new URL("../icons/mobile/phone/mobile-vibrate/mobile-vibrate-fill.svg?v=dd658962d524dc602e4c1f101818850e9bb4fa6defd68711e63793ae9fbea8b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

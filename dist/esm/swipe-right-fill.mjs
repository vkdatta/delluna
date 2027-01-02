export const name="swipe-right-fill";
export const id="dl_0762ccd58f5f59430615";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-right/swipe-right-fill.svg?v=3aeb93042bed32e43097f70ad8334a4d00c287e8f806ccb775227a0a71e01df1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

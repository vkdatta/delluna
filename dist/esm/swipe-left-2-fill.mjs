export const name="swipe-left-2-fill";
export const id="dl_c581341e827833113439";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-left-2/swipe-left-2-fill.svg?v=d98ef8bdb0fa8497d9e1e625743b585d6f96a2f4c690993b26805a74119ece8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="shift_lock_off";
export const id="dl_87e617f214709c35d8d7";
export const url=new URL("../icons/security/locks/shift_lock_off/shift_lock_off.svg?v=92467edf19d00d794305579131dd6fe4920e26165412e36ced9abfc9b7b25342",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

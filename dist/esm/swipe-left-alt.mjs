export const name="swipe-left-alt";
export const id="dl_1e5963756c6b9b228e7c";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-left-alt/swipe-left-alt.svg?v=3eb55be5d02411a816de63c4395a65ef2f36c29972cb9ded0e59a701b900dc2b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

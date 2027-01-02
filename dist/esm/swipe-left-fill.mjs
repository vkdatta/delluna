export const name="swipe-left-fill";
export const id="dl_1f95b777e3f45f9ea95c";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-left/swipe-left-fill.svg?v=6896f6a513ff777950ed3509ab84b1ef0743d9e9391302143004be4b7a14846a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

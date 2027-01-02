export const name="swipe-vertical";
export const id="dl_f31e63b147d0f366752b";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-vertical/swipe-vertical.svg?v=7b81e7407817b7cb41ebd42b10890149bfe9dfa0b6d524ecfcf896cf42df7360",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

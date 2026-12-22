export const name="swipe-vertical";
export const id="dl_f31e63b147d0f366752b";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-vertical/swipe-vertical.svg?v=7535043a3fac0658a1ebcd342a9b2a21098086ab59bc4cb9fc2ef180c4baa2ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

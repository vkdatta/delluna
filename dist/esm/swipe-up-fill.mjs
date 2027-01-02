export const name="swipe-up-fill";
export const id="dl_ff83b21a03cc7595e9da";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-up/swipe-up-fill.svg?v=41c48583f3d44bc7156df0ebd90aa1d8f1409a211b3a1c21bfce07bff1ece44e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

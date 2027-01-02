export const name="swipe-left";
export const id="dl_37cad758e70beb2f6ebc";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-left/swipe-left.svg?v=85023f4377109367651853cc754807fcdb96e426bf1362789da558174e9917a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

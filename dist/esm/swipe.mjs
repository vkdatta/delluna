export const name="swipe";
export const id="dl_aea2507483e4dced9609";
export const url=new URL("../icons/mobile/gestures-sensors/swipe/swipe.svg?v=83ac9f15100852e6d26f7a759c70908edfba1acdcd814c81ea082717d5430740",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

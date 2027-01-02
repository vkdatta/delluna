export const name="swipe-vertical-fill";
export const id="dl_ea93b669dcd4c567c260";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-vertical/swipe-vertical-fill.svg?v=205f63d1358004c2f22c4684e7145e10d3bf55255e018090d32ae98fee220635",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

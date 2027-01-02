export const name="pinch-zoom-in-fill";
export const id="dl_ff21c988f92e23b44756";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-in/pinch-zoom-in-fill.svg?v=27d26b5aa67f8442c36d0d1b79b3932c0ae9dd3759b2c817c7ebe884bf641213",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

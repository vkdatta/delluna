export const name="pinch-zoom-out-fill";
export const id="dl_3e9fa06d999b4800bde2";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-out/pinch-zoom-out-fill.svg?v=ae08118f125bf95702eaca4221e92400118fc3c53aded04a6e3333eb14b91e5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

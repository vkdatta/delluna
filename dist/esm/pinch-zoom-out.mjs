export const name="pinch-zoom-out";
export const id="dl_81536ca4ce0f4fa6870f";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-out/pinch-zoom-out.svg?v=06896daadfee38e9dcfe9f9f0283bf2745cf0bceb1da89c7d1870a538ddf54a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

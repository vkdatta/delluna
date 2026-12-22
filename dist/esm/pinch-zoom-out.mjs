export const name="pinch-zoom-out";
export const id="dl_81536ca4ce0f4fa6870f";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-out/pinch-zoom-out.svg?v=447ed76af604052171079734de3049b2e1e5709d52c56cb5e85c524276e527eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

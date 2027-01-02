export const name="pinch";
export const id="dl_827d99fbcb02503a4a89";
export const url=new URL("../icons/mobile/gestures-sensors/pinch/pinch.svg?v=b77b560ecf3a20754ac53f31f556f8d98ddf3bacfdf5a3a10d52f778959f1810",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

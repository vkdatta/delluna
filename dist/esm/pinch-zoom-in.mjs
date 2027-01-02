export const name="pinch-zoom-in";
export const id="dl_11b79e4d140a26227b7f";
export const url=new URL("../icons/mobile/gestures-sensors/pinch-zoom-in/pinch-zoom-in.svg?v=b2c3feb485599e3a503febb1d37e38537577892f36e08883b46db2776019ed28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

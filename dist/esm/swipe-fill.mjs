export const name="swipe-fill";
export const id="dl_ccb5ecbb341ef18c83dc";
export const url=new URL("../icons/mobile/gestures-sensors/swipe/swipe-fill.svg?v=e49eb5317b57d74919aabb80331f8452653925a7988761d5e8fa966994769695",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

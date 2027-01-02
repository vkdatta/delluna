export const name="swipe-right";
export const id="dl_99bec5bb0166ce0b7206";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-right/swipe-right.svg?v=bff8dc9dbfd883c074a662decfae1517df8862bd4f19eb49cc085404daf5dc28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

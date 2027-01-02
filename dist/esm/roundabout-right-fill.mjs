export const name="roundabout-right-fill";
export const id="dl_70c22765238780010252";
export const url=new URL("../icons/arrows/straight/roundabout-right/roundabout-right-fill.svg?v=0507be1e908ab221b988ac7eca7ef9da355989291fa04f56150ae0036063f4bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

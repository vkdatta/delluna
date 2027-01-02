export const name="waving-hand-fill";
export const id="dl_8747afdb5701998cac94";
export const url=new URL("../icons/people/hands-gestures/waving-hand/waving-hand-fill.svg?v=fdf62439df158f5e3516e5b55a1be3b0e16b742c71c06be36aeed72257fa830b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

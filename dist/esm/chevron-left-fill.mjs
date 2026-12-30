export const name="chevron-left-fill";
export const id="dl_dfa6080fa7f8450197a8";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left-fill.svg?v=1d5395db08471ec4b5f5eb212ccb137d10ca7e405c69caee00b796fe284b69de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

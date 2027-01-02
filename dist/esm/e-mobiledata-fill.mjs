export const name="e-mobiledata-fill";
export const id="dl_249b1aa2b6facc8b344c";
export const url=new URL("../icons/mobile/cellular-signal/e-mobiledata/e-mobiledata-fill.svg?v=f75e037c623e77deaa5c09001d87a90f36e317c51ba13c24cee76d25befdbb53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

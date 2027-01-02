export const name="child-care-fill";
export const id="dl_e2f294ca3b11c8931563";
export const url=new URL("../icons/people/body-demographics/child-care/child-care-fill.svg?v=26118b807e855cdeed74a354a05254634b084964ff54bef216c2337ea9a75953",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

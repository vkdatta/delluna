export const name="align-top-simple";
export const id="dl_cb7fcad52f20438ca78a";
export const url=new URL("../icons/ui/alignment-distribution/align-top-simple/align-top-simple.svg?v=ad6e188415afdf02ba8dd251b41ea59bd7595c5efc0d807e7eb1af4dd6a8a1c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="humerus-fill";
export const id="dl_4e8e3668641e425a07e2";
export const url=new URL("../icons/health-medical/anatomy-specialties/humerus/humerus-fill.svg?v=3de0868b31eddeba16f7cf039cc96b176f0050ad23b4d827091d42f6868cd656",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

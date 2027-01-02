export const name="work-fill";
export const id="dl_023f7986c0b1a5bf7673";
export const url=new URL("../icons/education-work/business-office/work/work-fill.svg?v=9feeceb205229d0f19c672cfed6004ee145a07d02e959cdafba373bb397f0b83",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

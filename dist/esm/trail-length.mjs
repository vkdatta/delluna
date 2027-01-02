export const name="trail-length";
export const id="dl_f24a7dd0320bdfed5479";
export const url=new URL("../icons/health-medical/fitness-wellness/trail-length/trail-length.svg?v=af83fff2f51ff844f574c186e2658940a8f14212b313b2f481cccb30a288248b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

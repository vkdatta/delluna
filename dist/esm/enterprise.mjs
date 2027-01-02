export const name="enterprise";
export const id="dl_61a4116da5c6c8b25783";
export const url=new URL("../icons/education-work/business-office/enterprise/enterprise.svg?v=faee0f880136bb374ef5138910608f54e1d3596f3b2468aa9cff5978db46e8a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

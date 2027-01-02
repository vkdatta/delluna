export const name="foot-bones";
export const id="dl_4edfbacc5f5906c5a83b";
export const url=new URL("../icons/health-medical/anatomy-specialties/foot-bones/foot-bones.svg?v=91607ddc30eb3e4ea8c3065b7e5ed8461f98730d6cf49c399e8c504a83587aa1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

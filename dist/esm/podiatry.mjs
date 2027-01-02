export const name="podiatry";
export const id="dl_d66b6d04ad8120b735a9";
export const url=new URL("../icons/health-medical/anatomy-specialties/podiatry/podiatry.svg?v=f880606f185488fbc07ebf62e58ca74647d1098e393d48a4fa3fedf878968eed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

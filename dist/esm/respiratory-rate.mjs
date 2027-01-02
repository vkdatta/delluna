export const name="respiratory-rate";
export const id="dl_591480680c02604a1995";
export const url=new URL("../icons/health-medical/medical-care/respiratory-rate/respiratory-rate.svg?v=13dd6d2960c13f66eb91421b03b5877b1845e0cb153d44cb8c8d9f41f191c4c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

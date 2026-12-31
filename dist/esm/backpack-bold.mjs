export const name="backpack-bold";
export const id="dl_4f4d422d433743b6a126";
export const url=new URL("../icons/education-work/school-learning/backpack/backpack-bold.svg?v=50db28b922a707891bcf2d77ae53e98955de6b01057e9048c95231c3cd1aa29d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

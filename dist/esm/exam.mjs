export const name="exam";
export const id="dl_c508a0ed4f464588bd15";
export const url=new URL("../icons/education-work/school-learning/exam/exam.svg?v=c17697cda01cc140691a860ce92cc5f2379a241c71ce7d691e335188e434a2da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

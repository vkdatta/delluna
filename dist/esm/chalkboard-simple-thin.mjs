export const name="chalkboard-simple-thin";
export const id="dl_e29f1a5156e3418ca650";
export const url=new URL("../icons/education-work/school-learning/chalkboard-simple/chalkboard-simple-thin.svg?v=d333bcc6ec6bf7126286bcce9906eb2cd57ab96ea608d07105aa175cc4a90a72",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

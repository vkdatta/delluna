export const name="chalkboard-duotone";
export const id="dl_ee36ceda7f324ac2ab26";
export const url=new URL("../icons/education-work/school-learning/chalkboard/chalkboard-duotone.svg?v=f9cdfc9337fd951478c3b637a1eef44719ae1acc171c316109df42b9c5745a51",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

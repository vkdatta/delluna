export const name="briefcase_meal";
export const id="dl_7a89195c45565e6ebcf6";
export const url=new URL("../icons/education-work/business-office/briefcase_meal/briefcase_meal.svg?v=c9e1e3a10ecfeff20998be36fbb2306158025983b724c9a5464f512d5969bfbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

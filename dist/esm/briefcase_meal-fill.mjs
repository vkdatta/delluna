export const name="briefcase_meal-fill";
export const id="dl_e3ff9f60ecf8e6e8ea8c";
export const url=new URL("../icons/education-work/business-office/briefcase_meal/briefcase_meal-fill.svg?v=bce93c1d17c3ac3c58f8da1aa0623c0d8b56a0d6ca16a3c3a9130e711ec67071",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

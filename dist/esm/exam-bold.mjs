export const name="exam-bold";
export const id="dl_6e7aebbf96164b97bd4c";
export const url=new URL("../icons/education-work/school-learning/exam/exam-bold.svg?v=46932fa5833a1822280e749a41057d3089d7c118d9eb2ebfb01fef64b5e66e2d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

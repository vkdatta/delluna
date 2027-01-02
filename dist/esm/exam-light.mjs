export const name="exam-light";
export const id="dl_a0acbb0ef70049e99028";
export const url=new URL("../icons/education-work/school-learning/exam/exam-light.svg?v=514147b3a6791bc22d403d59a571930c9e3fe852afc1973a62de1cf91ca561ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

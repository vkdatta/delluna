export const name="chalkboard";
export const id="dl_30acef9aed3248139e71";
export const url=new URL("../icons/education-work/school-learning/chalkboard/chalkboard.svg?v=1e0de707e3761e344abda378b285bd8d601c2b0861318ef1074918635b6ba144",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

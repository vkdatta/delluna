export const name="lectern-fill";
export const id="dl_ed6c6192e5904c6abf2a";
export const url=new URL("../icons/education-work/school-learning/lectern/lectern-fill.svg?v=99d9591c831c0f4e196bf217fdb64621ca053ad98e380716a0c2261482f3d593",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

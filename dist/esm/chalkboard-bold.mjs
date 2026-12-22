export const name="chalkboard-bold";
export const id="dl_fa23dc4e5cd74333b5a0";
export const url=new URL("../icons/education-work/school-learning/chalkboard/chalkboard-bold.svg?v=2b33a9ce17f9c6db017cc43e31e74d27d7ab93b1e993bd08810fa47dc1040c3d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

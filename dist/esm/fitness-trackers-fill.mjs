export const name="fitness-trackers-fill";
export const id="dl_6c810afe2b3bd7e9fc9a";
export const url=new URL("../icons/health-medical/fitness-wellness/fitness-trackers/fitness-trackers-fill.svg?v=b21b33bfdf838b96bd0f61e543e70342cca3b2af3417a67301e2b579131768b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

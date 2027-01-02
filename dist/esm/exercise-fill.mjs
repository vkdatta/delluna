export const name="exercise-fill";
export const id="dl_a705449ffd661506aa31";
export const url=new URL("../icons/health-medical/fitness-wellness/exercise/exercise-fill.svg?v=2689a34d7ee9089a4e4741961f47cf754e69004cdda7b3a1857c03f2794c82b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

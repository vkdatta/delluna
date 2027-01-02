export const name="self-care-fill";
export const id="dl_eb17f690f48ccc52f14b";
export const url=new URL("../icons/health-medical/fitness-wellness/self-care/self-care-fill.svg?v=6629efa0d8d05bdbe354b1865aea449e3e1b12567e2352bcfc96ffd651bd20b1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

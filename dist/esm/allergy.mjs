export const name="allergy";
export const id="dl_88b3f357412246fca35c";
export const url=new URL("../icons/health-medical/medical-care/allergy/allergy.svg?v=02fdd820e4dc9e3d8e67855f23264006e819feb345b3c2af8918e4004b6e2577",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

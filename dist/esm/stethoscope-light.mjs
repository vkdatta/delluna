export const name="stethoscope-light";
export const id="dl_75388f1fd209873ec089";
export const url=new URL("../icons/health-medical/medical-care/stethoscope/stethoscope-light.svg?v=6e8de5f0f61fea6a55057d98586866f7532087b887d026782aaeda5e88ae112f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

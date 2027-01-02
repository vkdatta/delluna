export const name="metabolism-fill";
export const id="dl_babcb9f0df14c72d51ae";
export const url=new URL("../icons/health-medical/fitness-wellness/metabolism/metabolism-fill.svg?v=2acde375d7f5de8b20c862ccdd14809fb07a817a0e3d810a6e7e0f17f5071c5f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

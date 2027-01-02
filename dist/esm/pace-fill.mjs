export const name="pace-fill";
export const id="dl_966c57c6f4b68634222b";
export const url=new URL("../icons/health-medical/fitness-wellness/pace/pace-fill.svg?v=5288af801cd5bb5b9f816d72bf37fa4621323b9655e4066b746867b4579938c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

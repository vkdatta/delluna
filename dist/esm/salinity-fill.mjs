export const name="salinity-fill";
export const id="dl_ea6f80ff82509d985580";
export const url=new URL("../icons/health-medical/science-lab/salinity/salinity-fill.svg?v=8dd1724c6b607a9b4c0e1777440d13a4bac77b164cd39bba72ecf9766118e821",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

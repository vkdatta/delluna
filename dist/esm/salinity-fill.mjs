export const name="salinity-fill";
export const id="dl_ea6f80ff82509d985580";
export const url=new URL("../icons/health-medical/science-lab/salinity/salinity-fill.svg?v=2534d0101825fe9425b352f8d5ba043289a4a0a49df91020ced7c4f07ee0c4ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

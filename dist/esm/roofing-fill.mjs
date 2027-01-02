export const name="roofing-fill";
export const id="dl_664851db067c0a0faa8d";
export const url=new URL("../icons/tools-energy/hand-tools/roofing/roofing-fill.svg?v=5c2d7f89ff60a73838474a6a95f35564bf206cc12a6cb02a14980bd78a2f4611",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

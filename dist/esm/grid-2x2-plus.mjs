export const name="grid-2x2-plus";
export const id="dl_ec04de237e7943eeae07";
export const url=new URL("../icons/text-editing/tables/grid-2x2-plus/grid-2x2-plus.svg?v=86313c1943cd3c0749efe89ed4177e1425470716ec4854f99675601c375ce23c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

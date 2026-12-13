export const name="chart-scatter-duotone";
export const id="dl_f97314cb284042008727";
export const url=new URL("../icons/data-charts/charts/chart-scatter/chart-scatter-duotone.svg?v=9935067ec20b17f70675fe2259f90008822b2c7b1d6a0e909b9a53c58041f66f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

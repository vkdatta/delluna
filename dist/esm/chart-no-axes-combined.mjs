export const name="chart-no-axes-combined";
export const id="dl_6c04f02de0f643abb892";
export const url=new URL("../icons/data-charts/charts/chart-no-axes-combined/chart-no-axes-combined.svg?v=006d1a2dc3414999db2191bfda84e6247caa1010a0f39860d46c83a6eaf78efc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

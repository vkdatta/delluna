export const name="chart-column-stacked";
export const id="dl_fa15fcdb8d964a7d9ef3";
export const url=new URL("../icons/data-charts/charts/chart-column-stacked/chart-column-stacked.svg?v=49a2c2aad45a9dc99ec003f196800c46a64cdec5482a1365796cb78291eed353",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

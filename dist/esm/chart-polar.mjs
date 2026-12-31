export const name="chart-polar";
export const id="dl_6eb8e245a3ae46b19c1a";
export const url=new URL("../icons/data-charts/charts/chart-polar/chart-polar.svg?v=f13c8f9fa2e54ea6c71931570c3039e0e107237f58d92e9247a7afa36146a7a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

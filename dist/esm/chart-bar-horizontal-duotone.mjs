export const name="chart-bar-horizontal-duotone";
export const id="dl_2b09c2ec1ba34fd7abf1";
export const url=new URL("../icons/data-charts/charts/chart-bar-horizontal/chart-bar-horizontal-duotone.svg?v=dd8dcaf60025df883e81ba61fe936cf959ec60a0198f6d378e4b10005019d825",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

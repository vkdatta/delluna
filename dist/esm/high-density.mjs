export const name="high-density";
export const id="dl_ba7d880b907d71f4b047";
export const url=new URL("../icons/data-charts/gauges-metrics/high-density/high-density.svg?v=907b55de45b98ecb74cd6652e691b0936eabbc2185b2e548fb09854eb3e7db7d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

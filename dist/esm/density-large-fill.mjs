export const name="density-large-fill";
export const id="dl_364c7f8215f993ea24e2";
export const url=new URL("../icons/data-charts/gauges-metrics/density-large/density-large-fill.svg?v=a39c3123fea12517dab5b09bec7714eb392f120dda1a68d2eac014bbc430f5ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

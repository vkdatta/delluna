export const name="chart-bar-horizontal-light";
export const id="dl_dc1b17a5d8914c839e6f";
export const url=new URL("../icons/data-charts/charts/chart-bar-horizontal/chart-bar-horizontal-light.svg?v=543b8dda6f2358f96b3bc2836a35c7485a76c0188c06c5b774a02fa048987f4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

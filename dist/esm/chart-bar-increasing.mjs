export const name="chart-bar-increasing";
export const id="dl_3b9d417614cb4a1ba189";
export const url=new URL("../icons/data-charts/charts/chart-bar-increasing/chart-bar-increasing.svg?v=38aaedba3936cdb72d9c4b17ff043fd8a9fbfb5aa20a35936e2c9356141a9a71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

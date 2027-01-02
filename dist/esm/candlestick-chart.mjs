export const name="candlestick-chart";
export const id="dl_c348b55c01f796753e25";
export const url=new URL("../icons/data-charts/charts/candlestick-chart/candlestick-chart.svg?v=3b22f650139df9930f50fd942dde6936a0e56f4e029ff8427f8e4e95fab20848",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

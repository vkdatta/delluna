export const name="candlestick-chart-fill";
export const id="dl_d6e015be8df1897a9b6c";
export const url=new URL("../icons/data-charts/charts/candlestick-chart/candlestick-chart-fill.svg?v=5767773286969037c0a4eb24abf098c720d62818c398ca20a2c0d9c8c525349a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

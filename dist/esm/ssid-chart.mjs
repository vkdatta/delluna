export const name="ssid-chart";
export const id="dl_bf1770572e3454bf04fb";
export const url=new URL("../icons/data-charts/charts/ssid-chart/ssid-chart.svg?v=0c8213844e0bf670d3be61053966d694e9d2f13757f33ff40ad7ed5233c42eec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

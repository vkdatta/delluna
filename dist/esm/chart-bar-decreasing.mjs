export const name="chart-bar-decreasing";
export const id="dl_08335b2edbd24e0bb7c0";
export const url=new URL("../icons/data-charts/charts/chart-bar-decreasing/chart-bar-decreasing.svg?v=45e701db631ebeeccc215fbeb0e548912566c6beb93b6dbfe9fea5f4effcac3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

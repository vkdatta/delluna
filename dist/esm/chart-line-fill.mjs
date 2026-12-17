export const name="chart-line-fill";
export const id="dl_12686aa0334d466097cd";
export const url=new URL("../icons/data-charts/charts/chart-line/chart-line-fill.svg?v=9528e485b685eca0c75dee314feb5f8cff3a0728325cfe811034e20af6aa9934",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

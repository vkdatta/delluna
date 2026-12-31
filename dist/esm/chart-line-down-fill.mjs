export const name="chart-line-down-fill";
export const id="dl_2afe4490ee6f4a99aa4b";
export const url=new URL("../icons/data-charts/charts/chart-line-down/chart-line-down-fill.svg?v=dc0bf4e82f7dce457f96c0b6c457eec3978067cdf85070383758e0105149f08f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

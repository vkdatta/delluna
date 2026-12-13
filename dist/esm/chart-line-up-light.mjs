export const name="chart-line-up-light";
export const id="dl_2b47cd6d465a4834b8e4";
export const url=new URL("../icons/data-charts/charts/chart-line-up/chart-line-up-light.svg?v=3ac3308dc7b58845986d2dcd5f3cb3f273469975e5abaf87e0e86bd38f90d09e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="chart-line-up";
export const id="dl_b6ce2a5080b04ebd975f";
export const url=new URL("../icons/data-charts/charts/chart-line-up/chart-line-up.svg?v=1bcf22abc6fe9cfb6195f0781d3056509aade1a35d4279ed46de7f282cca8937",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

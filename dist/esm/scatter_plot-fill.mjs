export const name="scatter_plot-fill";
export const id="dl_ff2b3a59f17b5770ae26";
export const url=new URL("../icons/data-charts/charts/scatter_plot/scatter_plot-fill.svg?v=07b170f50a604757eec5e495d07d4aec2e6e8b8989a72189d91320b25718274b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

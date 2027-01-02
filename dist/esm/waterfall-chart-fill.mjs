export const name="waterfall-chart-fill";
export const id="dl_16d06cb75e3ab031cf5b";
export const url=new URL("../icons/data-charts/charts/waterfall-chart/waterfall-chart-fill.svg?v=6e31e42fee89eb5fac8e353f12bbc1fe4ba9e989ab572fb5b8bfe63be024687a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

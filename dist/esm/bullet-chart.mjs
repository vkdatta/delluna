export const name="bullet-chart";
export const id="dl_9f90e598a1e8bf543837";
export const url=new URL("../icons/data-charts/charts/bullet-chart/bullet-chart.svg?v=e9c6dc2e0aabca136c3311329897eb789e317fe3fcee53a89ac0bdbe3fdce7d7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

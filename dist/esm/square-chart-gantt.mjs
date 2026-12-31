export const name="square-chart-gantt";
export const id="dl_705560aa35f44078a9de";
export const url=new URL("../icons/data-charts/charts/square-chart-gantt/square-chart-gantt.svg?v=acd894ac6eb7955eebb2e0afff8eac54736a2762b2cd53947a77886599d590b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

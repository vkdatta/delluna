export const name="query_stats-fill";
export const id="dl_002b0a3b21ea96fbd774";
export const url=new URL("../icons/data-charts/charts/query_stats/query_stats-fill.svg?v=94757ed0d2cb4c40f7abaf0cbfe6fe99c8e5c02fde6fd3c22bcbaaa779bb7dbe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

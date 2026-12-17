export const name="table_chart-fill";
export const id="dl_f3379624d29bf3f784fe";
export const url=new URL("../icons/text-editing/tables/table_chart/table_chart-fill.svg?v=8f7dff3b59bdbe6c630ca4dfbc3616ff707b96e28ca0bd17ee114d2d0d6abbc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

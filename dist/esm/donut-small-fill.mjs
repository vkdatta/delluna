export const name="donut-small-fill";
export const id="dl_2c8dc5261658ddb74779";
export const url=new URL("../icons/data-charts/charts/donut-small/donut-small-fill.svg?v=566d52dffc1cbcc21988dd646174679ac62d24d80522d3380d36b6ebf96a4db0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

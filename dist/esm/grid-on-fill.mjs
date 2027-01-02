export const name="grid-on-fill";
export const id="dl_6a57129e6fe996e10127";
export const url=new URL("../icons/text-editing/tables/grid-on/grid-on-fill.svg?v=89fb506858773b8d8dab673d3902eeec9be902ef771cc7bbec86a4d890764097",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="data-table-fill";
export const id="dl_c0ff8e161e1a024b446e";
export const url=new URL("../icons/development/code/data-table/data-table-fill.svg?v=35dbf42798365a95eabdd966801c8c75b0782baf225512f818a7433327cec4c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

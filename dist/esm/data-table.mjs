export const name="data-table";
export const id="dl_098997acffd69f446d44";
export const url=new URL("../icons/development/code/data-table/data-table.svg?v=d8f5b81aae534de01cf84a37632fad7aee155f2b01a9ebace63b52ecdc731d8f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

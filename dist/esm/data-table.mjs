export const name="data-table";
export const id="dl_098997acffd69f446d44";
export const url=new URL("../icons/development/code/data-table/data-table.svg?v=1b7372cec142adeaa6d4c16cf758e4e7486299e0363803861f37eda565f04b7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

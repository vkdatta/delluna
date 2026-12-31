export const name="picnic-table-bold";
export const id="dl_08c9f2460a074b688630";
export const url=new URL("../icons/text-editing/tables/picnic-table/picnic-table-bold.svg?v=525932eff035b8469b13509cb15818d01119af7bd20b5701eefc1c4fd5c84b11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

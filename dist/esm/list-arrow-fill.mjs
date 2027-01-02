export const name="list-arrow-fill";
export const id="dl_1eed867d9f4c6bf04156";
export const url=new URL("../icons/text-editing/lists/list-arrow/list-arrow-fill.svg?v=2209f434e3c96fde549681bbe38b02c2d8d4ff1312e87506048001c83562f2cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

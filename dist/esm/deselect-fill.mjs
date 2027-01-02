export const name="deselect-fill";
export const id="dl_261a0ad936d0327fb700";
export const url=new URL("../icons/ui/selection-controls/deselect/deselect-fill.svg?v=89bd6e42a5dc943ab8ab9e38917401be2633905a4f334a2b65fa55bc56384b7b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

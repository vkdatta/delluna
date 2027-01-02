export const name="table-bar-fill";
export const id="dl_188a8e3c5ad0c2e48e4a";
export const url=new URL("../icons/smart-home/doors-windows-furniture/table-bar/table-bar-fill.svg?v=606698ffeb724e9a2a0a3c4e54ea8d3672668c0bdec5943b457835e91422ea9a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

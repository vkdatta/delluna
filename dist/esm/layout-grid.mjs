export const name="layout-grid";
export const id="dl_d7ae374064f14e4584dc";
export const url=new URL("../icons/ui/layout-panels/layout-grid/layout-grid.svg?v=42e1bc64919b8421f545fd10f25b857c4af3cac3c8e20324f398767c1432ae29",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

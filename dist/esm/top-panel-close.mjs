export const name="top-panel-close";
export const id="dl_bfc677e48314b1fc9bb0";
export const url=new URL("../icons/ui/layout-panels/top-panel-close/top-panel-close.svg?v=414f4e9d03d8937c97f8703f496e3832d374432b0d1a3a64441525fb2bbc4134",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

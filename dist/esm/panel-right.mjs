export const name="panel-right";
export const id="dl_ed19e1b7dcd245858b0a";
export const url=new URL("../icons/ui/layout-panels/panel-right/panel-right.svg?v=893b7b5016901c31a8918d97376c78adab3763843eb36b00a72739a7b5b6d986",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

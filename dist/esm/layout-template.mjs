export const name="layout-template";
export const id="dl_a402c8cd3fc84707a916";
export const url=new URL("../icons/ui/layout-panels/layout-template/layout-template.svg?v=a9355237e802a8e67edaa9a975645ce68068fbfc16cb2aee72fc8f66719afcba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

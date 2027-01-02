export const name="pageless-fill";
export const id="dl_29b3eb2dc590b7677db8";
export const url=new URL("../icons/ui/layout-panels/pageless/pageless-fill.svg?v=efb38943b2b90c497c2c67c8e51561ff34c9cbdbf6b104ac15ab7cbb707241d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

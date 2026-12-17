export const name="nest_farsight_dual";
export const id="dl_9048ae0e0dacf47f8d09";
export const url=new URL("../icons/smart-home/nest-devices/nest_farsight_dual/nest_farsight_dual.svg?v=0670610e7f67c67d499a1e9bb01a1de6cf11cfb14c58b630e2d4e81c440eba8b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

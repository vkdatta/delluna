export const name="compare-fill";
export const id="dl_cf35a24f9ac25da2749c";
export const url=new URL("../icons/ui/layout-panels/compare/compare-fill.svg?v=09ef64207c1e5522e508ee1f4a640df5a5551f0046b18600f5f4abc3db3dab48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

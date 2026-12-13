export const name="rocket-thin";
export const id="dl_17154c1f6aae4af68b10";
export const url=new URL("../icons/nature/space-landscape-fire/rocket/rocket-thin.svg?v=851230ee3f3d2636a431fda6de1fb559a069ae811887c03a5c56444fd4b6c296",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

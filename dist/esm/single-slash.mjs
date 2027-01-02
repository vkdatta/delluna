export const name="single-slash";
export const id="dl_62989c8e70736560dba3";
export const url=new URL("../icons/shapes/basic-shapes/single-slash/single-slash.svg?v=579f955efd1924a244bfe24649298f891f24bfed952868b54410e63173cbdb28",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

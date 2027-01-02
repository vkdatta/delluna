export const name="villa";
export const id="dl_0d08d4490a471fe6fdde";
export const url=new URL("../icons/maps-places/buildings/villa/villa.svg?v=8750690393451ca82fbd6a367557f00ed99f4d1e96b24a83888be68f460afc01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="temple-buddhist-fill";
export const id="dl_80fe4b4276aa922baaa2";
export const url=new URL("../icons/maps-places/buildings/temple-buddhist/temple-buddhist-fill.svg?v=21270ae3d24e9cdad8720f756287d8251651c5fdd50ad1936e269d5fd9b1c0ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="my-location";
export const id="dl_8ff0be31fb9fc23be623";
export const url=new URL("../icons/maps-places/locations-pins/my-location/my-location.svg?v=1ee3cf3c8da389558a9ff2a4f663d93466bd6071a534d37297c5fbfad640ed1f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

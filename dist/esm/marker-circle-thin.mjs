export const name="marker-circle-thin";
export const id="dl_abc30b4a152d4de18ad0";
export const url=new URL("../icons/maps-places/locations-pins/marker-circle/marker-circle-thin.svg?v=c1f0f293092475c7bd14c6b58e322914b3124c145af641fcfed7da967d83da6a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

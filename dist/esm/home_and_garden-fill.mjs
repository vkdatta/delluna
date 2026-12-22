export const name="home_and_garden-fill";
export const id="dl_51bcfe4b89064b8e4f8c";
export const url=new URL("../icons/maps-places/homes-houses/home_and_garden/home_and_garden-fill.svg?v=a2af46be2d1a3e5e1cabf022820e06a90ba1b3cbae0ce0e60751bb36d2fd71bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="my-location";
export const id="dl_8ff0be31fb9fc23be623";
export const url=new URL("../icons/maps-places/locations-pins/my-location/my-location.svg?v=6b3dd3fb0bbcbe27703547a8420521092cae245f0b6664811a5cdc270bc0f70c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="gps-slash-light";
export const id="dl_6ad74584de094860958d";
export const url=new URL("../icons/maps-places/locations-pins/gps-slash/gps-slash-light.svg?v=6a83eef00863a111fd5b20114152165a02e017e967c780cc0b095364cfe64204",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

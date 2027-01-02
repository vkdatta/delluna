export const name="map-fill";
export const id="dl_2736a54a2ae927a29e1c";
export const url=new URL("../icons/maps-places/locations-pins/map/map-fill.svg?v=84b9206ffe71daa9d3cd2bfdf12661751bc02b6bded5c569c9b3950384373c17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

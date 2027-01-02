export const name="location-city-fill";
export const id="dl_49b9b0eb129a1a37db6b";
export const url=new URL("../icons/maps-places/buildings/location-city/location-city-fill.svg?v=db19b82f2bf1869a6544dcc067cc34f8b2ae8c2a0aa6e86ecba1685e48327801",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

export const name="trip";
export const id="dl_e58211df6ff02c2a0c94";
export const url=new URL("../icons/maps-places/locations-pins/trip/trip.svg?v=70429d211a6fd09ca2bb91dc12d9a78b359637800f918155b5511bf7c1919879",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

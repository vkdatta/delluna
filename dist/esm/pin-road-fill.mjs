export const name="pin-road-fill";
export const id="dl_151cdb4ac0c9c636de6d";
export const url=new URL("../icons/maps-places/locations-pins/pin-road/pin-road-fill.svg?v=d7a90ae7574bd92c9e94ab860115fbb74210d7eb5e8f38158a789523d5914590",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

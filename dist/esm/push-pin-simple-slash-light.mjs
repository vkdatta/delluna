export const name="push-pin-simple-slash-light";
export const id="dl_abd9b31e2808422ba845";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple-slash/push-pin-simple-slash-light.svg?v=22ba58b7250d20cf19bbe33918b1dbe2d34067eb049f6f299bea033aa4ffc508",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

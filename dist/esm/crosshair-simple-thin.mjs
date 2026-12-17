export const name="crosshair-simple-thin";
export const id="dl_1c300da458134976a669";
export const url=new URL("../icons/maps-places/locations-pins/crosshair-simple/crosshair-simple-thin.svg?v=0daa109f68d3df9e8b3f2545ff308c7ba579fd84937b8fb544ed67eaca4afe71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

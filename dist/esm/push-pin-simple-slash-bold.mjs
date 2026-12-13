export const name="push-pin-simple-slash-bold";
export const id="dl_fac980b7434f4368918f";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple-slash/push-pin-simple-slash-bold.svg?v=5fd2d736a4997a0fe86ef5effe7b64b14fe87d3f685f85d6df70b5f60ffba7fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

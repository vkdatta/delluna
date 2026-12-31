export const name="house-siding-fill";
export const id="dl_90a8e3a691ef280fa416";
export const url=new URL("../icons/maps-places/homes-houses/house-siding/house-siding-fill.svg?v=365acdaee8598f4189795e3a030628ee0fd69f31265fe3ef1f9a80614a75769f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

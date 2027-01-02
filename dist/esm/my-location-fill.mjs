export const name="my-location-fill";
export const id="dl_f2ff10b13550e87b011c";
export const url=new URL("../icons/maps-places/locations-pins/my-location/my-location-fill.svg?v=a67aee7292c5cce80aa464a94addcbfc506f4ca637f5d5668d9ce8e8545d14bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

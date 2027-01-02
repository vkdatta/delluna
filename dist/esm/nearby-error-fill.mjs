export const name="nearby-error-fill";
export const id="dl_a6b53d0e807f536b0c39";
export const url=new URL("../icons/maps-places/locations-pins/nearby-error/nearby-error-fill.svg?v=9835eab81d4c8245bf55f76a7ef1442afe3918390bac32da112cb3d1ab530c7c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

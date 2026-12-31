export const name="locate-fixed";
export const id="dl_e7a6afbc6e4f4918a3a2";
export const url=new URL("../icons/maps-places/locations-pins/locate-fixed/locate-fixed.svg?v=3e826ff1c56cd9393112201092c4fa3c8d71b0f6a0ddf0c5214a9f3195cffa45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

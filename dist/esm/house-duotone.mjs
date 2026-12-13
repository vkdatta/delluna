export const name="house-duotone";
export const id="dl_26a0ab370547400cbb9a";
export const url=new URL("../icons/maps-places/homes-houses/house/house-duotone.svg?v=bd9f3502ab7d63c3cc8a3cf91657e5974188ede3bd1ac7249333d9ce5d0d932f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

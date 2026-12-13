export const name="house-heart";
export const id="dl_a2a2a09a08704402a314";
export const url=new URL("../icons/maps-places/homes-houses/house-heart/house-heart.svg?v=949d765d21ab59734e9ee31c54eb97de25309552f3c216fe317f4cd1863c4392",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

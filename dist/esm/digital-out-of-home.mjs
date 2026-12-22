export const name="digital-out-of-home";
export const id="dl_c709458e2d4b981d6547";
export const url=new URL("../icons/maps-places/homes-houses/digital-out-of-home/digital-out-of-home.svg?v=ce66cdab58483b860582d03f610bfab2ea7678cfa69b0164c8121ad79590232a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

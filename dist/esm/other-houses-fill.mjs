export const name="other-houses-fill";
export const id="dl_884e6d361d371c7abce5";
export const url=new URL("../icons/maps-places/homes-houses/other-houses/other-houses-fill.svg?v=734dc3996f580920b928227c19723dc36763a5b7f7b79ef095f6a074c2d2f79e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

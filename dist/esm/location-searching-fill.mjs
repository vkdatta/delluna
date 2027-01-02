export const name="location-searching-fill";
export const id="dl_69e9a9c92c038faf7ac1";
export const url=new URL("../icons/maps-places/locations-pins/location-searching/location-searching-fill.svg?v=b875495273fe11255b20b1bce4ef4a4a6f3a1e0a562a6ec4bfcfeca695f57a19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

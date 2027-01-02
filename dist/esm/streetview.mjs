export const name="streetview";
export const id="dl_c3357e4fb2b89f24947c";
export const url=new URL("../icons/maps-places/locations-pins/streetview/streetview.svg?v=498f10c056db89049dbc7a57fb7595b28110136d35acc1b202c767c50d5d80a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

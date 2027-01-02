export const name="broadcast-on-home";
export const id="dl_d0eb1fca677f87fadc7d";
export const url=new URL("../icons/maps-places/homes-houses/broadcast-on-home/broadcast-on-home.svg?v=f3ec5a57f7ff8f0c6a53f7fae0986a75b98cf4369cd5cccf52a6cda9d218449f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

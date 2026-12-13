export const name="push-pin-simple-slash-thin";
export const id="dl_ba2c1ffd261b4d408c52";
export const url=new URL("../icons/maps-places/locations-pins/push-pin-simple-slash/push-pin-simple-slash-thin.svg?v=1aa5f4fe9c64872a9ca3e4563fc7f87ad9b077bdfa5e4867f9f1236b6e1f6d47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

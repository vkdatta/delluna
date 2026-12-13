export const name="fingerprint-simple-thin";
export const id="dl_29fbb7ebc29d4e0f88f5";
export const url=new URL("../icons/mobile/gestures-sensors/fingerprint-simple/fingerprint-simple-thin.svg?v=bab67c26392ac66d94f115d47e47e0900cfdda5613e566744da616287566f486",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;

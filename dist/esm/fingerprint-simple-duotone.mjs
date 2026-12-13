export const name="fingerprint-simple-duotone";
export const id="dl_55e44b9b50fb4ec99b3d";
export const url=new URL("../icons/mobile/gestures-sensors/fingerprint-simple/fingerprint-simple-duotone.svg?v=01918a9eabeeb0e5ef665ec357f84bd234b268721d06d8d77a8bbf4f64a8eeb0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
